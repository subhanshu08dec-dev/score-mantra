"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { contact } from "@/components/brand";
import { createClient } from "@/lib/supabase/client";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

const friendly = (msg: string) => {
  const m = msg.toLowerCase();
  if (m.includes("invalid login")) return "Wrong email or password. Please try again.";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "This email already has an account. Please log in instead.";
  if (m.includes("password") && m.includes("6")) return "Password must be at least 6 characters.";
  if (m.includes("rate limit")) return "Too many tries. Please wait a minute and try again.";
  if (m.includes("email not confirmed")) return "Please confirm your email first, then log in.";
  return msg;
};

export function LoginForm({ next, initialError }: { next: string; initialError?: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState<"google" | "email" | null>(null);
  const [error, setError] = useState(initialError ?? "");
  const [info, setInfo] = useState("");

  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
  const notReady = "Login is being set up. Please try again in a little while.";

  async function google() {
    if (!configured) return setError(notReady);
    const supabase = createClient();
    setError("");
    setBusy("google");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    if (error) {
      setError(friendly(error.message));
      setBusy(null);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!configured) return setError(notReady);
    const supabase = createClient();
    setError("");
    setInfo("");
    setBusy("email");
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          },
        });
        if (error) throw error;
        if (!data.session) {
          setInfo("Account created! Please check your email to confirm, then log in.");
          setBusy(null);
          return;
        }
      }
      router.replace(next);
      router.refresh();
    } catch (err) {
      setError(friendly(err instanceof Error ? err.message : "Something went wrong. Please try again."));
      setBusy(null);
    }
  }

  const input =
    "h-12 w-full rounded-xl border border-line bg-white/[0.03] px-4 text-base text-text placeholder:text-faint transition focus:border-brand/60 focus:bg-white/[0.05] focus:outline-none";

  return (
    <div className="rounded-3xl border border-line bg-surface/80 p-6 shadow-2xl shadow-black/50 backdrop-blur sm:p-8">
      {/* Tabs */}
      <div className="grid grid-cols-2 rounded-xl border border-line bg-white/[0.02] p-1 text-sm font-semibold">
        {(["login", "signup"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError("");
              setInfo("");
            }}
            className={`h-10 cursor-pointer rounded-lg transition ${
              mode === m ? "bg-white text-ink shadow" : "text-muted hover:text-text"
            }`}
          >
            {m === "login" ? "Login" : "Sign up"}
          </button>
        ))}
      </div>

      {/* Google */}
      <button
        type="button"
        onClick={google}
        disabled={busy !== null}
        className="mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-black bg-white font-semibold text-ink shadow-[0_3px_0_0_#000] transition hover:bg-zinc-100 active:translate-y-[2px] active:shadow-[0_1px_0_0_#000] disabled:cursor-wait disabled:opacity-70"
      >
        <GoogleLogo />
        {busy === "google" ? "Opening Google…" : "Continue with Google"}
      </button>
      <p className="mt-2 text-center text-xs text-faint">Fastest way: no password needed</p>

      <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-faint">
        <span className="h-px flex-1 bg-line" />
        or with email
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={submit} className="space-y-3">
        {mode === "signup" && (
          <input
            className={input}
            placeholder="Your full name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={80}
          />
        )}
        <input
          className={input}
          type="email"
          inputMode="email"
          placeholder="Email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <div className="relative">
          <input
            className={`${input} pr-20`}
            type={showPw ? "text" : "password"}
            placeholder={mode === "signup" ? "Create a password (6+ characters)" : "Password"}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-muted hover:text-text"
          >
            {showPw ? "Hide" : "Show"}
          </button>
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </p>
        )}
        {info && (
          <p className="rounded-lg border border-green-500/30 bg-green-500/10 px-3 py-2 text-sm text-green-200">
            {info}
          </p>
        )}

        <button
          type="submit"
          disabled={busy !== null}
          className="h-12 w-full cursor-pointer rounded-xl bg-brand font-bold text-ink transition hover:bg-brand-strong disabled:cursor-wait disabled:opacity-70"
        >
          {busy === "email" ? "Please wait…" : mode === "login" ? "Login" : "Create account"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        {mode === "login" ? (
          <>
            Forgot password?{" "}
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
              Message us on WhatsApp
            </a>
          </>
        ) : (
          <>
            By signing up you agree to our{" "}
            <Link href="/terms" className="text-text underline-offset-2 hover:underline">Terms</Link> and{" "}
            <Link href="/privacy" className="text-text underline-offset-2 hover:underline">Privacy Policy</Link>.
          </>
        )}
      </p>
    </div>
  );
}
