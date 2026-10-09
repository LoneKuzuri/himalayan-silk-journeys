import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Staff sign in — Himavat Journeys" },
      { name: "description", content: "Internal staff sign-in for Himavat Journeys." },
      { property: "og:title", content: "Staff sign in — Himavat Journeys" },
      { property: "og:description", content: "Internal staff sign-in for Himavat Journeys." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "forgot" | "reset";
const input = "mt-1 w-full rounded border bg-background px-3 py-2";

function PasswordField({ value, onChange, label, autoComplete }: { value: string; onChange: (v: string) => void; label: string; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <label className="block text-sm">
      {label}
      <div className="relative">
        <input type={show ? "text" : "password"} required minLength={autoComplete === "new-password" ? 8 : undefined} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} className={`${input} pr-10`} />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} className="absolute inset-y-0 right-0 mt-1 flex w-10 items-center justify-center text-muted-foreground hover:text-foreground">
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </label>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (window.location.hash.includes("type=recovery")) setMode("reset");
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setMode("reset");
    });
    return () => data.subscription.unsubscribe();
  }, []);

  function go(m: Mode) { setMode(m); setError(null); setNotice(null); }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setNotice(null); setBusy(true);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setError(error.message);
      return navigate({ to: "/admin" });
    }
    if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/auth` });
      setBusy(false);
      if (error) return setError(error.message);
      return setNotice("If that email belongs to a staff account, a reset link is on its way. Check your inbox.");
    }
    if (password !== confirm) { setBusy(false); return setError("Passwords don't match."); }
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(error.message);
    window.history.replaceState(null, "", "/auth");
    setNotice("Password updated. Taking you to the dashboard…");
    setTimeout(() => navigate({ to: "/admin" }), 1200);
  }

  const title = mode === "signin" ? "Staff sign in" : mode === "forgot" ? "Reset your password" : "Set a new password";
  const cta = mode === "signin" ? (busy ? "Signing in…" : "Sign in") : mode === "forgot" ? (busy ? "Sending…" : "Send reset link") : (busy ? "Saving…" : "Save new password");

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-lg border bg-card p-6">
        <h1 className="text-xl font-semibold">{title}</h1>
        {mode !== "reset" && (
          <label className="block text-sm">
            Email
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
          </label>
        )}
        {mode === "signin" && <PasswordField label="Password" value={password} onChange={setPassword} autoComplete="current-password" />}
        {mode === "reset" && (
          <>
            <PasswordField label="New password (min 8 characters)" value={password} onChange={setPassword} autoComplete="new-password" />
            <PasswordField label="Confirm new password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          </>
        )}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="text-sm text-muted-foreground">{notice}</p>}
        <button disabled={busy} className="w-full rounded bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50">{cta}</button>
        {mode === "signin" && <button type="button" onClick={() => go("forgot")} className="text-sm underline">Forgot password?</button>}
        {mode === "forgot" && <button type="button" onClick={() => go("signin")} className="text-sm underline">Back to sign in</button>}
      </form>
    </main>
  );
}
