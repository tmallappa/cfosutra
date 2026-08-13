import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";
import { api, formatApiError } from "../lib/api";
import { LogoMark } from "../components/Nav";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("cfs_token", data.token);
      navigate("/admin");
    } catch (err) {
      toast.error(formatApiError(err, "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-white border border-rule rounded-sm px-4 py-3.5 text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-green/40 focus:border-green transition-colors duration-200";

  return (
    <main className="min-h-screen bg-paper flex items-center justify-center px-6" data-testid="admin-login-page">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-10"><LogoMark /></div>
        <div className="bg-white border border-rule rounded-sm p-10">
          <div className="flex items-center gap-3 mb-8">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-green-lt text-green"><Lock size={15} /></span>
            <div>
              <h1 className="font-serif text-2xl text-ink">Admin sign in</h1>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">Enquiries dashboard</p>
            </div>
          </div>
          <form onSubmit={submit} className="space-y-4" data-testid="admin-login-form">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={inputCls} data-testid="admin-email-input" />
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={inputCls} data-testid="admin-password-input" />
            <button type="submit" disabled={loading} data-testid="admin-login-submit-btn" className="w-full inline-flex items-center justify-center gap-2 bg-green text-white text-sm font-medium px-6 py-3.5 rounded-sm hover:bg-green-mid transition-colors duration-200 disabled:opacity-60">
              {loading && <Loader2 size={15} className="animate-spin" />}
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
        <p className="text-center mt-6">
          <Link to="/" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft hover:text-green transition-colors duration-200" data-testid="back-to-site-link">← Back to site</Link>
        </p>
      </div>
    </main>
  );
}
