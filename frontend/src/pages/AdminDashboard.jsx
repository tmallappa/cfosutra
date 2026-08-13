import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { LogOut, RefreshCw, Inbox } from "lucide-react";
import { api, authHeader, formatApiError } from "../lib/api";
import { LogoMark } from "../components/Nav";

const STATUS_STYLES = {
  new: "bg-amber/15 text-amber",
  contacted: "bg-green-lt text-green",
  closed: "bg-ink/5 text-ink-soft",
};

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState(null);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const { data } = await api.get("/enquiries", { headers: authHeader() });
      setEnquiries(data);
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem("cfs_token");
        navigate("/admin/login");
      } else {
        toast.error(formatApiError(err));
        setEnquiries([]);
      }
    }
  };

  useEffect(() => { load(); }, []);

  const setStatus = async (id, status) => {
    try {
      await api.patch(`/enquiries/${id}`, { status }, { headers: authHeader() });
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      toast.success(`Marked as ${status}`);
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  const logout = () => {
    localStorage.removeItem("cfs_token");
    navigate("/admin/login");
  };

  return (
    <main className="min-h-screen bg-paper" data-testid="admin-dashboard">
      <header className="bg-white border-b border-rule">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <LogoMark />
          <div className="flex items-center gap-3">
            <button onClick={load} data-testid="admin-refresh-btn" className="inline-flex items-center gap-2 border border-rule text-ink-mid text-xs font-medium px-4 py-2.5 rounded-sm hover:bg-green-lt transition-colors duration-200">
              <RefreshCw size={13} /> Refresh
            </button>
            <button onClick={logout} data-testid="admin-logout-btn" className="inline-flex items-center gap-2 border border-rule text-ink-mid text-xs font-medium px-4 py-2.5 rounded-sm hover:bg-green-lt transition-colors duration-200">
              <LogOut size={13} /> Sign out
            </button>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink-mid mb-3">Admin</p>
            <h1 className="font-serif text-4xl text-ink">Enquiries</h1>
          </div>
          <p className="font-mono text-xs text-ink-soft" data-testid="enquiry-count">{enquiries ? `${enquiries.length} total` : "Loading…"}</p>
        </div>

        {enquiries === null ? (
          <div className="bg-white border border-rule rounded-sm p-16 text-center text-ink-soft text-sm">Loading enquiries…</div>
        ) : enquiries.length === 0 ? (
          <div className="bg-white border border-rule rounded-sm p-16 text-center" data-testid="enquiries-empty">
            <Inbox className="mx-auto mb-4 text-ink-soft" size={32} />
            <p className="font-serif text-xl text-ink mb-2">No enquiries yet.</p>
            <p className="text-sm text-ink-mid">New form submissions from the website will appear here. <Link to="/#contact" className="text-green hover:underline">Test the form</Link>.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((e) => (
              <div key={e.id} className="bg-white border border-rule rounded-sm p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6" data-testid={`enquiry-row-${e.id.slice(0, 8)}`}>
                <div className="lg:col-span-3">
                  <p className="font-medium text-ink">{e.name}</p>
                  <p className="text-xs text-ink-mid mt-1">{e.email}</p>
                  {e.phone && <p className="text-xs text-ink-mid">{e.phone}</p>}
                  {e.company && <p className="text-xs text-ink-soft mt-1">{e.company}</p>}
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm text-ink-mid leading-relaxed">{e.need || "—"}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-soft mt-3">
                    Source: {e.source} · {new Date(e.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                  </p>
                </div>
                <div className="lg:col-span-4 flex lg:flex-col items-start lg:items-end gap-3">
                  <span className={`font-mono text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full ${STATUS_STYLES[e.status] || STATUS_STYLES.new}`} data-testid={`enquiry-status-${e.id.slice(0, 8)}`}>
                    {e.status}
                  </span>
                  <div className="flex gap-2">
                    {["new", "contacted", "closed"].filter((s) => s !== e.status).map((s) => (
                      <button key={s} onClick={() => setStatus(e.id, s)} data-testid={`enquiry-mark-${s}-${e.id.slice(0, 8)}`} className="font-mono text-[10px] uppercase tracking-wider border border-rule px-3 py-1.5 rounded-sm text-ink-mid hover:bg-green-lt hover:text-green transition-colors duration-200">
                        Mark {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
