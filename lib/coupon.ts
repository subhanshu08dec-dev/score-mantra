/** Instant cart coupon shown with a 10-minute timer. Change the numbers here. */
export const CART_COUPON = { code: "SMART50", off: 50, seconds: 600 };

/** Discount for a code on a total. Always leaves at least ₹1 to pay. */
export function couponDiscount(total: number, code?: string | null, hasCombo = false): number {
  if (!hasCombo) return 0; // combos only
  if (!code || code.trim().toUpperCase() !== CART_COUPON.code) return 0;
  return Math.max(0, Math.min(CART_COUPON.off, total - 1));
}
