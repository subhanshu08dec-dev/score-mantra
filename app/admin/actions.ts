"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { hashPasscode } from "@/lib/team";
import { getManualSales, saveManualSales } from "@/lib/manualSales";

async function guard() {
  if (!(await isAdmin())) throw new Error("Not allowed");
  return createAdminClient();
}

const refresh = () => revalidatePath("/", "layout");

export type BookInput = {
  id?: string;
  slug: string;
  title: string;
  subject: string;
  klass: "class-10" | "class-12";
  streams: string[];
  kind: "notes" | "sample-paper";
  price: number;
  mrp: number;
  description: string;
  chapters: string[];
  cover_path: string | null;
  preview_path: string | null;
  pdf_path: string | null;
  tone: string;
  published: boolean;
  sort: number;
};

export async function saveBook(input: BookInput): Promise<{ ok: boolean; error?: string; id?: string }> {
  try {
    const admin = await guard();
    const slug = input.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
    if (!slug || !input.title.trim() || !input.subject.trim()) return { ok: false, error: "Title, subject and slug are required." };
    if (!Number.isInteger(input.price) || input.price < 0) return { ok: false, error: "Price must be a whole number of rupees." };
    const row = {
      slug,
      title: input.title.trim(),
      subject: input.subject.trim(),
      klass: input.klass,
      streams: input.klass === "class-12" ? input.streams.filter((s) => ["pcb", "pcm", "commerce", "arts"].includes(s)) : [],
      kind: input.kind,
      price: input.price,
      mrp: Math.max(input.mrp || 0, 0),
      description: input.description.trim(),
      chapters: input.chapters.map((c) => c.trim()).filter(Boolean),
      cover_path: input.cover_path,
      preview_path: input.preview_path,
      pdf_path: input.pdf_path,
      tone: input.tone,
      published: input.published,
      sort: Number.isFinite(input.sort) ? input.sort : 100,
      updated_at: new Date().toISOString(),
    };
    const q = input.id
      ? admin.from("books").update(row).eq("id", input.id).select("id").single()
      : admin.from("books").insert(row).select("id").single();
    const { data, error } = await q;
    if (error) return { ok: false, error: error.message.includes("duplicate") ? "That slug is already used." : error.message };
    refresh();
    return { ok: true, id: data.id as string };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not save." };
  }
}

export async function deleteBook(id: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const { error } = await admin.from("books").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    refresh();
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not delete." };
  }
}

export type ComboInput = { id?: string; slug: string; title: string; klass: string; book_slugs: string[]; price: number; published: boolean };

export async function saveCombo(input: ComboInput): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const slug = input.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    if (!slug || !input.title.trim() || input.book_slugs.length < 2) {
      return { ok: false, error: "A combo needs a name, a slug and at least 2 books." };
    }
    const row = {
      slug,
      title: input.title.trim(),
      klass: input.klass,
      book_slugs: input.book_slugs,
      price: Math.max(0, Math.round(input.price)),
      published: input.published,
    };
    const { error } = input.id
      ? await admin.from("bundles").update(row).eq("id", input.id)
      : await admin.from("bundles").insert(row);
    if (error) return { ok: false, error: error.message };
    refresh();
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not save." };
  }
}

export async function deleteCombo(id: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const { error } = await admin.from("bundles").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    refresh();
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not delete." };
  }
}

export async function saveRazorpaySettings(input: {
  keyId: string;
  keySecret: string;
  webhookSecret: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const keyId = input.keyId.trim();
    if (keyId && !/^rzp_(test|live)_[A-Za-z0-9]+$/.test(keyId)) {
      return { ok: false, error: "Key ID should look like rzp_test_… or rzp_live_…" };
    }
    const rows = [
      { key: "razorpay_key_id", value: keyId },
      { key: "razorpay_key_secret", value: input.keySecret.trim() },
      { key: "razorpay_webhook_secret", value: input.webhookSecret.trim() },
    ]
      .filter((r) => r.value) // blank = keep existing value
      .map((r) => ({ ...r, updated_at: new Date().toISOString() }));
    if (rows.length === 0) return { ok: false, error: "Nothing to save." };
    const { error } = await admin.from("settings").upsert(rows, { onConflict: "key" });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not save." };
  }
}

/** Sets (or clears) the team passcode that unlocks books from the cart. Only a hash is stored. */
export async function saveTeamPasscode(passcode: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const code = passcode.trim();
    if (!code) {
      const { error } = await admin.from("settings").delete().eq("key", "team_passcode_hash");
      return error ? { ok: false, error: error.message } : { ok: true };
    }
    if (code.length < 10) return { ok: false, error: "Use at least 10 characters so it can't be guessed." };
    const { error } = await admin
      .from("settings")
      .upsert({ key: "team_passcode_hash", value: hashPasscode(code), updated_at: new Date().toISOString() }, { onConflict: "key" });
    return error ? { ok: false, error: error.message } : { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not save." };
  }
}

/** Remove every order and purchase of one student (their account stays). Sales totals update automatically. */
export async function clearStudentOrders(userId: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const p = await admin.from("purchases").delete().eq("user_id", userId);
    if (p.error) return { ok: false, error: p.error.message };
    const o = await admin.from("orders").delete().eq("user_id", userId);
    if (o.error) return { ok: false, error: o.error.message };
    refresh();
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not clear orders." };
  }
}

/** Delete a student completely: account, orders and purchases. Admin accounts can never be deleted this way. */
export async function deleteStudentAccount(userId: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const me = await getCurrentUser();
    if (me && me.id === userId) return { ok: false, error: "You cannot delete the account you are logged in with. Use “Clear orders”." };
    const { data: isAdminRow } = await admin.from("admins").select("user_id").eq("user_id", userId).maybeSingle();
    if (isAdminRow) return { ok: false, error: "This is an admin account. Use “Clear orders” instead." };
    await admin.from("purchases").delete().eq("user_id", userId);
    await admin.from("orders").delete().eq("user_id", userId);
    const { error } = await admin.auth.admin.deleteUser(userId);
    if (error) return { ok: false, error: error.message };
    refresh();
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not delete the student." };
  }
}

/** Add an amount you earned outside the website (for example a cash sale) to Total sales. */
export async function addManualSale(input: { amount: number; note: string; date: string }): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const amount = Math.round(Number(input.amount));
    if (!Number.isFinite(amount) || amount <= 0 || amount > 10_000_000) return { ok: false, error: "Enter a valid amount." };
    const d = new Date(input.date);
    const date = Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
    const list = await getManualSales(admin);
    list.push({ id: crypto.randomUUID(), amount, note: (input.note || "").trim().slice(0, 100), date });
    const { error } = await saveManualSales(admin, list);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not save." };
  }
}

export async function removeManualSale(id: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await guard();
    const list = (await getManualSales(admin)).filter((x) => x.id !== id);
    const { error } = await saveManualSales(admin, list);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not remove." };
  }
}
