const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const seen = new Map<string, number[]>();

/**
 * Allows five messages per visitor in ten minutes. The count lives in this server's memory, so a host that runs
 * several copies counts per copy. That stops casual abuse; for a determined attack add the host's own rate limiting.
 */
export function tooMany(ip: string, now = Date.now()): boolean {
  if (seen.size > 5000) for (const [k, t] of seen) if (now - t[t.length - 1] > WINDOW) seen.delete(k);
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return true;
  seen.set(ip, [...recent, now]);
  return false;
}

export const visitor = (h: Headers) =>
  h.get("x-nf-client-connection-ip") ?? h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";

/** True when the request was sent by a page of this same website. */
export function sameSite(h: Headers): boolean {
  const origin = h.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === (h.get("x-forwarded-host") ?? h.get("host"));
  } catch {
    return false;
  }
}
