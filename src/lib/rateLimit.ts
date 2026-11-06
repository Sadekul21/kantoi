// A very small "slow down" guard so one person can't use up the free AI quota.
// It remembers requests per IP address in memory for one minute.

const hits = new Map<string, number[]>();

export function isRateLimited(request: Request, limit = 10) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 60_000);

  recent.push(now);
  hits.set(ip, recent);
  return recent.length > limit;
}
