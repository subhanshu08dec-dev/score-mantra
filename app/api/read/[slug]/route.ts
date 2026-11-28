import { NextResponse } from "next/server";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * Gives a logged-in student a 60-second link to the private PDF of a book they own.
 * The link is only handed to our reader (POST + custom header), never shown on screen.
 */
export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (request.headers.get("x-score-mantra-reader") !== "1") {
    return NextResponse.json({ error: "Not allowed" }, { status: 400 });
  }
  const { slug } = await params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please log in again." }, { status: 401 });

  const supabase = await createClient();
  const { data: owned } = await supabase
    .from("purchases")
    .select("book_slug")
    .eq("user_id", user.id)
    .eq("book_slug", slug)
    .maybeSingle();
  if (!owned && !(await isAdmin())) {
    return NextResponse.json({ error: "You haven't bought this book yet." }, { status: 403 });
  }

  const admin = createAdminClient();
  const { data: book } = await admin.from("books").select("pdf_path").eq("slug", slug).maybeSingle();
  if (!book?.pdf_path) {
    return NextResponse.json({ error: "This book is being prepared. Please check back soon." }, { status: 404 });
  }

  const { data: signed, error } = await admin.storage.from("books").createSignedUrl(book.pdf_path as string, 60);
  if (error || !signed?.signedUrl) {
    return NextResponse.json({ error: "Could not open the book. Please try again." }, { status: 500 });
  }
  return NextResponse.json(
    { url: signed.signedUrl },
    { headers: { "Cache-Control": "private, no-store, max-age=0" } },
  );
}
