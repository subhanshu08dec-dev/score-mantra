// lib/trackPurchase.ts
// Meta events for Score Mantra. Import and call these from your pages.

type Item = { id: string; name: string; price: number };

const fbq = (...args: unknown[]) => {
  if (typeof window !== "undefined" && (window as any).fbq) (window as any).fbq(...args);
};

// 1) Product page opened (e.g. Class 10 combo page)
export function trackViewContent(item: Item) {
  fbq("track", "ViewContent", {
    content_ids: [item.id], content_name: item.name, content_type: "product",
    value: item.price, currency: "INR",
  });
}

// 2) Add to cart button clicked
export function trackAddToCart(item: Item) {
  fbq("track", "AddToCart", {
    content_ids: [item.id], content_name: item.name, content_type: "product",
    value: item.price, currency: "INR",
  });
}

// 3) Checkout / Pay button clicked
export function trackInitiateCheckout(items: Item[], total: number) {
  fbq("track", "InitiateCheckout", {
    content_ids: items.map(i => i.id), num_items: items.length, value: total, currency: "INR",
  });
}

// 4) MOST IMPORTANT: call ONLY after the payment gateway confirms success
//    (on your "payment successful" / My Purchases page). Use the real paid amount.
//    orderId prevents the same sale being counted twice if the page is refreshed.
export function trackPurchase(orderId: string, items: Item[], total: number) {
  const key = `fb_purchase_${orderId}`;
  if (typeof window === "undefined" || localStorage.getItem(key)) return;
  fbq("track", "Purchase", {
    content_ids: items.map(i => i.id), content_type: "product", num_items: items.length,
    value: total, currency: "INR",
  }, { eventID: orderId });
  try { localStorage.setItem(key, "1"); } catch {}
}
