import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { liveNow } from "@/lib/presence";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const { count, perBook } = liveNow();
  let books: { title: string; n: number }[] = perBook.map((b) => ({ title: b.slug, n: b.n }));
  if (perBook.length) {
    const { data } = await createAdminClient().from("books").select("slug, title").in("slug", perBook.map((b) => b.slug));
    const t = new Map((data ?? []).map((r) => [r.slug as string, r.title as string]));
    books = perBook.map((b) => ({ title: t.get(b.slug) ?? b.slug, n: b.n }));
  }
  return NextResponse.json({ count, books }, { headers: { "Cache-Control": "no-store" } });
}
