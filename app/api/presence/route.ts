import { NextResponse } from "next/server";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { ping } from "@/lib/presence";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Reader heartbeat: tells the admin dashboard this student is reading right now. Admins are never counted. */
export async function POST(request: Request) {
  if (request.headers.get("x-score-mantra-reader") !== "1") return NextResponse.json({ ok: false }, { status: 400 });
  const body = (await request.json().catch(() => ({}))) as { slug?: unknown };
  const slug = typeof body.slug === "string" ? body.slug.slice(0, 120) : "";
  const user = await getCurrentUser();
  if (!user || !slug) return NextResponse.json({ ok: false }, { status: 401 });
  if (await isAdmin()) return NextResponse.json({ ok: true, counted: false });

  const supabase = await createClient();
  const { data: owned } = await supabase.from("purchases").select("book_slug").eq("user_id", user.id).eq("book_slug", slug).maybeSingle();
  if (!owned) return NextResponse.json({ ok: false }, { status: 403 });
  ping(user.id, slug);
  return NextResponse.json({ ok: true, counted: true });
}
