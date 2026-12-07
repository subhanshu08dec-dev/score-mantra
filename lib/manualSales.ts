import type { SupabaseClient } from "@supabase/supabase-js";

/** Sales you add by hand in Admin (for example cash sales). Stored as JSON in the private settings table. */
export type ManualSale = { id: string; amount: number; note: string; date: string };
export const MANUAL_KEY = "manual_sales";

export async function getManualSales(admin: SupabaseClient): Promise<ManualSale[]> {
  const { data } = await admin.from("settings").select("value").eq("key", MANUAL_KEY).maybeSingle();
  try {
    const list = JSON.parse((data?.value as string) || "[]");
    return Array.isArray(list)
      ? list.filter((x): x is ManualSale => x && typeof x.amount === "number" && typeof x.id === "string")
      : [];
  } catch {
    return [];
  }
}

export async function saveManualSales(admin: SupabaseClient, list: ManualSale[]) {
  return admin
    .from("settings")
    .upsert({ key: MANUAL_KEY, value: JSON.stringify(list), updated_at: new Date().toISOString() }, { onConflict: "key" });
}
