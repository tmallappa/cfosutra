# CFOSutra — Website Rebuild (PRD)

## Original problem statement
"Build a website for CFO Sutra - A part-time CFO & Accounting Services firm for growing businesses. Everything you need is in the .md file attached." (CFOSutra-Website-Content.md: full brand, copy, page list, pricing, blogs, tools, Google Ads LPs.)

## User choices
- Goal: Marketing site + enquiry form + admin to view enquiries
- Style: Clean light corporate (per brand palette/typography in .md)
- Integrations: WhatsApp (click-to-chat) + Calendly (booking link)

## User personas
- Founder/operator of a growing business (₹2Cr–₹200Cr) evaluating outsourced finance
- Funded startup founder seeking part-time CFO
- CFOSutra admin (Ranjini / Madhurya) reviewing inbound enquiries

## Architecture
- Frontend: React 19 + react-router-dom 7, Tailwind (brand tokens), framer-motion reveals, lenis smooth scroll, react-fast-marquee ticker, sonner toasts
- Backend: FastAPI + Motor (MongoDB), JWT auth (bcrypt + PyJWT), /api prefix
- Admin: token in localStorage (Bearer), dashboard lists enquiries with status workflow

## Implemented (2026-08-13)
- Homepage: kinetic hero (masked line reveal, parallax image), 3-row services marquee ticker, 4 service cards, tabbed outcome dashboard mockups (D2C / Manufacturing / Software), About with founders + differentiators, 9-article Insights grid, 3 resource cards, contact section with enquiry form, forest footer with big CTA
- Pricing page: 3 tiers, 4-question tier-finder quiz with recommendation badge, complexity notes, FAQ accordion
- 4 service detail pages (/services/:slug) with enquiry forms
- 9 blog article pages (/insights/:slug) with full editorial bodies + CTA + read-next
- 3 interactive tools: ESOP calculator (value, ownership, vesting schedule), 13-week cash flow mockup + AR aging with amber crunch flags, 10-question finance health check with scoring and per-gap fixes
- 3 Google Ads landing pages (/lp/accounting, /lp/cfo, /lp/restaurant) with enquiry forms
- Backend: POST /api/enquiries (public), GET /api/enquiries + PATCH status (JWT), POST /api/auth/login, GET /api/auth/me, admin seeded on startup
- Admin dashboard (/admin/login, /admin): list enquiries, mark new/contacted/closed
- WhatsApp floating button + footer link (wa.me click-to-chat), Calendly links everywhere

## Credentials (test)
- Admin: admin@cfosutra.com / CFOsutra#2025

## Pending / notes
- WhatsApp number set to 7829237137 (917829237137) per client; email is ranjini@sutraadvisors.com
- Favicon, Google Ads tag (AW-18341378942), llms.txt, FAQ schema not yet added
- Blog bodies are editorial paraphrases (content doc had titles/excerpts only)

## Changelog (2026-08-13, rev 17)
- Hero: abstract panel removed; user-supplied boardroom illustration is now the full-bleed hero background at 70% opacity with a paper readability gradient; hero is now a single left-aligned column
- Service detail banners reverted to realistic painterly illustrations (ledger desk, boardroom, contract table, co-working studio) — no human faces, brand palette. AbstractScene component retained for possible reuse.

## Changelog (2026-08-13, rev 16)
- All realistic imagery removed: hero and service banners are now pure abstract SVG compositions (AbstractScene.jsx) — layered area charts, bars, Venn circles, node networks in brand palette; founders portrait is the only human imagery on the site
- Ticker restored as a single-line CSS marquee (all 18 services, one drifting line, pause on hover)

## Changelog (2026-08-13, rev 15)
- Service cards grid is 2-column on mobile (compact cards: number, title, Explore link; description and pills show from sm up)

## Changelog (2026-08-13, rev 14)
- Hero tagline restyled to small mono uppercase letterspaced (matching "Powered by AI" badge style); service card illustrations removed from Home (kept on service detail pages)

## Changelog (2026-08-13, rev 13)
- Ticker removed: replaced with a calm static services index (all 18 services as a dot-separated line under the hero)
- 4 generated service illustrations (same editorial style) added to service cards on Home and as banners on service detail pages

## Changelog (2026-08-13, rev 12)
- Hero photo replaced with generated editorial illustration (/public/images/hero-illustration.png) matching the founders-portrait art style; hero headline reduced one size step; tagline switched to sans (CTA-style); ticker switched to lean light sans

## Changelog (2026-08-13, rev 11)
- Ticker redesigned: background band removed, now large serif-italic words drifting on the paper background; hero eyebrow removed; added tagline "Aiding financial clarity to make better decisions" under hero headline

## Changelog (2026-08-13, rev 10)
- BACKEND REMOVED: FastAPI/MongoDB deleted; project is now a pure React frontend (Netlify-ready). Enquiry form uses Netlify Forms (hidden static form in index.html + JS POST to "/"). Admin dashboard/auth removed. netlify.toml at repo root (base=frontend, yarn build, SPA redirect). No env vars required. Email alerts now = Netlify form notifications (manual dashboard setup).

## Changelog (2026-08-13, rev 9)
- Added madhurya@sutraadvisors.com: enquiry email alerts now go to both founders (OWNER_EMAILS env); both emails shown in contact section and footer

## Changelog (2026-08-13, rev 8)
- Author bylines: each article credited to Ranjini Karthik or Madhurya Shankar on the card meta row and on the article page

## Changelog (2026-08-13, rev 7)
- ArticleArt redesigned per user reference (HBR-style): title-led tinted thumbnail (sage/green-lt/cream) with faint geometric line-art motif unique per article (cubes, rings, arcs, bars, grid, waves, stairs, hex, circles); card body now shows tag + read time + excerpt + Read link; blog cover uses motif-only variant

## Changelog (2026-08-13, rev 6)
- About section compacted into a single rounded rectangle block (text + smaller portrait + 3 differentiators row); also fixed RevealLine to observe its wrapper so scroll-triggered headings always reveal

## Changelog (2026-08-13, rev 5)
- Founders portrait: generated editorial illustration from the two real photos (Gemini Nano Banana via EMERGENT_LLM_KEY) — Ranjini seated, Madhurya standing beside, brand palette; saved to /public/images/founders-portrait.png and used in About

## Changelog (2026-08-13, rev 4)
- Section eyebrows enlarged to text-lg across all pages
- SEO/ads: Google Ads gtag (AW-18341378942) live in index.html, FAQ JSON-LD schema on /pricing, llms.txt + favicon.svg (ledger mark) in /public, title & meta description set
- ArticleArt redesigned to ultra-minimal: quiet tinted band with mono index number + faint ledger mark; title carries the card
- WhatsApp admin alerts: backend wired to Meta WhatsApp Cloud API (send_whatsapp_alert), env-gated — activates when WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID (and optionally WHATSAPP_TEMPLATE) are provided; NOT YET ACTIVE, awaiting user credentials

## Changelog (2026-08-13, rev 3)
- Article thumbnails are now generated minimalist art (ArticleArt.jsx): per-article theme (letterforms, equity pie, growth bars, cash waves) in brand palette with ledger-line motif; same art used as cover on blog pages
- Lead email alerts live: every enquiry triggers a branded notification to ranjini@sutraadvisors.com via Emergent managed Resend (reply-to set to enquirer). Verified in logs.

## Changelog (2026-08-13, rev 2)
- Deleted hero "Books closed by the 5th" card and "Outsourced Finance Team" tagline
- Tighter section spacing, larger section eyebrows (text-sm)
- Fluid design pass: rounded-2xl soft cards, removed hard bordered grids across home, pricing, services, tools
- 9 article thumbnails (topic-matched Unsplash images) added to Insights cards

## Backlog
- P0: Real WhatsApp number from client
- P1: Google Ads conversion tag + FAQ schema JSON-LD + llms.txt + favicon
- P1: Email notification on new enquiry (Resend)
- P2: Editable article CMS, CSV export of enquiries, Google Ads campaign pages polish
