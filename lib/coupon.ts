/** Instant cart coupon shown with a 10-minute timer. Change the numbers here. */
export const CART_COUPON = { code: "SPECIAL", seconds: 600 };

/** Full packs (6+ books) get ₹100 off, smaller combos ₹50 off. */
export const couponOff = (comboBooks: number) => (comboBooks >= 6 ? 100 : 50);

/** Discount for a code on a total. `comboBooks` = size of the biggest combo in the cart (0 = no combo). Always leaves ₹1. */
export function couponDiscount(total: number, code?: string | null, comboBooks = 0): number {
  if (comboBooks <= 0) return 0; // combos only
  if (!code || code.trim().toUpperCase() !== CART_COUPON.code) return 0;
  return Math.max(0, Math.min(couponOff(comboBooks), total - 1));
}

/** Price a student pays for a combo once the special coupon is applied (shown on the combo card). */
export const specialPrice = (price: number, comboBooks: number) => Math.max(1, price - couponOff(comboBooks));
