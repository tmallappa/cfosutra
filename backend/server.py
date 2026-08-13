from dotenv import load_dotenv
load_dotenv()

import os
import re
import ipaddress
import asyncio
import logging
import uuid
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse
from datetime import datetime, timezone, timedelta
from typing import List, Optional

import bcrypt
import httpx
import jwt
from bson import ObjectId
from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")
security = HTTPBearer()

JWT_ALGORITHM = "HS256"
JWT_SECRET = os.environ["JWT_SECRET"]

EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL")
OWNER_EMAILS = [e.strip() for e in os.environ.get("OWNER_EMAILS", "").split(",") if e.strip()] or ([OWNER_EMAIL] if OWNER_EMAIL else [])

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan(); scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: Optional[str] = None) -> Optional[str]:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to or EMAIL_REPLY_TO:
        payload["contact_email"] = reply_to or EMAIL_REPLY_TO
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(
            f"{EMAIL_BASE_URL}/api/v1/email/send",
            headers={"X-Email-Key": EMAIL_KEY},
            json=payload,
        )
    resp.raise_for_status()
    return resp.json().get("id")


async def send_whatsapp_alert(e) -> None:
    token = os.environ.get("WHATSAPP_TOKEN")
    phone_id = os.environ.get("WHATSAPP_PHONE_NUMBER_ID")
    to = os.environ.get("WHATSAPP_TO", "917829237137")
    template = os.environ.get("WHATSAPP_TEMPLATE", "hello_world")
    if not token or not phone_id:
        return
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.post(
                f"https://graph.facebook.com/v21.0/{phone_id}/messages",
                headers={"Authorization": f"Bearer {token}"},
                json={
                    "messaging_product": "whatsapp",
                    "to": to,
                    "type": "template",
                    "template": {"name": template, "language": {"code": "en_US"}},
                },
            )
            resp.raise_for_status()
        logger.info("WhatsApp alert sent for enquiry from %s", e.email)
    except Exception as exc:
        logger.error("WhatsApp alert failed: %s", exc)


async def notify_enquiry(e) -> None:
    if not OWNER_EMAILS:
        return
    try:
        subject = f"New enquiry — {e.name} ({e.source or 'website'})"
        row = lambda k, v: (f'<tr><td style="padding:6px 16px 6px 0;color:#8a8a84;font-size:13px;'
                            f'font-family:Arial,sans-serif;vertical-align:top">{k}</td>'
                            f'<td style="padding:6px 0;font-size:13px;color:#1a1a18;font-family:Arial,sans-serif">{v}</td></tr>')
        html = (
            '<table role="presentation" width="100%" style="background:#f7f6f2;padding:24px 0"><tr><td align="center">'
            '<table role="presentation" width="560" style="background:#ffffff;border-radius:12px;padding:32px">'
            '<tr><td><p style="margin:0 0 4px;font-family:Georgia,serif;font-size:22px;color:#0d2b1f">New enquiry received</p>'
            f'<p style="margin:0 0 20px;font-family:Arial,sans-serif;font-size:12px;color:#8a8a84">via {escape(e.source or "website")} · {escape(e.created_at[:16].replace("T", " "))} UTC</p>'
            '<table role="presentation">'
            + row("Name", escape(e.name))
            + row("Email", f'<a href="mailto:{escape(e.email)}" style="color:#1a5c3a">{escape(e.email)}</a>')
            + (row("Phone", escape(e.phone)) if e.phone else "")
            + (row("Company", escape(e.company)) if e.company else "")
            + (row("Need", escape(e.need)) if e.need else "")
            + '</table>'
            f'<p style="margin:24px 0 0;font-family:Arial,sans-serif;font-size:12px;color:#8a8a84">Sent by {escape(EMAIL_FROM_NAME)}. Reply directly to reach the enquirer.</p>'
            '</td></tr></table></td></tr></table>'
        )
        for recipient in OWNER_EMAILS:
            await send_email(to=recipient, subject=subject, html=html, reply_to=e.email)
        logger.info("Enquiry notification sent for %s", e.email)
    except Exception as exc:
        logger.error("Enquiry notification failed: %s", exc)
    await send_whatsapp_alert(e)



def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def create_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
        "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_admin(creds: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    user = await db.users.find_one({"_id": ObjectId(payload["sub"])}, {"password_hash": 0})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    user["id"] = str(user.pop("_id"))
    return user


class LoginInput(BaseModel):
    email: str
    password: str


class EnquiryInput(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    email: str = Field(min_length=3, max_length=200)
    phone: Optional[str] = ""
    company: Optional[str] = ""
    need: Optional[str] = ""
    source: Optional[str] = "website"


class Enquiry(EnquiryInput):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    status: str = "new"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


@api_router.get("/")
async def root():
    return {"message": "CFOSutra API"}


@api_router.get("/health")
async def health():
    return {"ok": True}


@api_router.post("/auth/login")
async def login(input: LoginInput):
    email = input.email.strip().lower()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(input.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_token(str(user["_id"]), email)
    return {"token": token, "user": {"email": email, "name": user.get("name", "Admin"), "role": user.get("role", "admin")}}


@api_router.get("/auth/me")
async def me(admin=Depends(get_current_admin)):
    return admin


@api_router.post("/enquiries", response_model=Enquiry)
async def create_enquiry(input: EnquiryInput):
    enquiry = Enquiry(**input.model_dump())
    doc = enquiry.model_dump()
    doc["_id"] = enquiry.id
    await db.enquiries.insert_one(doc)
    asyncio.create_task(notify_enquiry(enquiry))
    return enquiry


@api_router.get("/enquiries", response_model=List[Enquiry])
async def list_enquiries(admin=Depends(get_current_admin)):
    docs = await db.enquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return docs


@api_router.patch("/enquiries/{enquiry_id}")
async def update_enquiry(enquiry_id: str, body: dict, admin=Depends(get_current_admin)):
    status = body.get("status")
    if status not in ("new", "contacted", "closed"):
        raise HTTPException(status_code=400, detail="Invalid status")
    result = await db.enquiries.update_one({"id": enquiry_id}, {"$set": {"status": status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    return {"ok": True}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.enquiries.create_index("created_at")
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@cfosutra.com").lower()
    admin_password = os.environ.get("ADMIN_PASSWORD", "admin123")
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hash_password(admin_password),
            "name": "CFOSutra Admin",
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        logger.info("Admin user seeded: %s", admin_email)
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one({"email": admin_email}, {"$set": {"password_hash": hash_password(admin_password)}})
        logger.info("Admin password updated: %s", admin_email)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
