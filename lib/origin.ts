/**
 * The public address visitors used (https://scoremantra.store), even when the
 * hosting server sits behind a proxy and sees an internal address like 0.0.0.0.
 */
export function publicOrigin(request: Request): string {
  const h = request.headers;
  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "").split(",")[0].trim();
  const internal = !host || /^(0\.0\.0\.0|127\.0\.0\.1|localhost)(:\d+)?$/.test(host);
  if (!internal) {
    const local = /^localhost|^127\./.test(host);
    const proto = (h.get("x-forwarded-proto") ?? (local ? "http" : "https")).split(",")[0].trim();
    return `${proto}://${host}`;
  }
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  return site || new URL(request.url).origin;
}
