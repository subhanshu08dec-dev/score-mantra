"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { LogIn } from "./icons";

type Student = { name: string; email: string; avatar?: string } | null;

/** Watches the login state in the browser (display only — the server checks access itself). */
function useStudent() {
  const [student, setStudent] = useState<Student>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Never break the page if login isn't configured or Supabase is unreachable.
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
      setReady(true);
      return;
    }
    let supabase: ReturnType<typeof createClient>;
    try {
      supabase = createClient();
    } catch (err) {
      console.error("[auth] could not start", err);
      setReady(true);
      return;
    }
    const toStudent = (u: { email?: string; user_metadata?: Record<string, unknown> } | null | undefined): Student =>
      u
        ? {
            name: String(u.user_metadata?.full_name || u.user_metadata?.name || u.email?.split("@")[0] || "Student"),
            email: u.email ?? "",
            avatar: (u.user_metadata?.avatar_url as string) || undefined,
          }
        : null;

    supabase.auth
      .getSession()
      .then(({ data }) => setStudent(toStudent(data.session?.user)))
      .catch(() => setStudent(null))
      .finally(() => setReady(true));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setStudent(toStudent(session?.user));
      setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  return { student, ready };
}

/** Header: "Login / Sign up" button, or the student's initial when logged in. */
export function HeaderAuthButton() {
  const { student } = useStudent();

  if (student) {
    const first = student.name.split(" ")[0];
    return (
      <Link
        href="/my-purchases"
        title={`${student.name} · My Purchases`}
        aria-label={`${student.name} · My Purchases`}
        className="inline-flex h-9 shrink-0 items-center gap-2 rounded-xl border border-brand/40 bg-brand/10 p-1 text-xs font-semibold text-brand transition hover:bg-brand/20 sm:h-10 sm:pr-2.5 sm:text-sm"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-sm font-extrabold text-ink sm:h-8 sm:w-8">
          {first.charAt(0).toUpperCase()}
        </span>
        <span className="hidden max-w-[7rem] truncate sm:inline">Hi, {first}</span>
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white px-2.5 text-xs font-semibold text-ink shadow-[0_6px_20px_-8px_rgb(255_255_255/0.5)] transition hover:bg-zinc-200 sm:h-10 sm:gap-2 sm:px-4 sm:text-sm"
    >
      <LogIn className="h-4 w-4" />
      <span className="sm:hidden">Login</span>
      <span className="hidden sm:inline">Login / Sign up</span>
    </Link>
  );
}

/** ☰ menu: Logout (only when logged in). */
export function MenuLogout() {
  const { student } = useStudent();
  const router = useRouter();
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    if (!student) return setAdmin(false);
    createClient()
      .rpc("is_admin")
      .then(({ data }) => setAdmin(data === true), () => setAdmin(false));
  }, [student]);

  if (!student) return null;

  async function logout() {
    try {
      await createClient().auth.signOut();
    } catch (err) {
      console.error("[auth] logout failed", err);
    }
    router.push("/");
    router.refresh();
  }

  return (
    <>
      {admin && (
        <Link
          href="/admin"
          className="flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-semibold text-text transition hover:bg-white/[0.05]"
        >
          ⚙️ Admin Dashboard
        </Link>
      )}
      <p className="truncate px-4 pb-1 pt-2 text-xs text-faint">{student.email}</p>
      <button
        type="button"
        onClick={logout}
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-4 py-3 text-left text-sm font-medium text-red-300 transition hover:bg-red-500/10"
      >
        <LogIn className="h-4 w-4 rotate-180" />
        Logout
      </button>
    </>
  );
}
