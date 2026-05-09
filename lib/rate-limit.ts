import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { getUpstashConfig } from "@/lib/env";

type LimitResult = { success: boolean; reset?: number };

let edgeLimiter: Ratelimit | null | undefined;

function getEdgeLimiter(): Ratelimit | null {
  if (edgeLimiter !== undefined) return edgeLimiter;
  const cfg = getUpstashConfig();
  if (!cfg) {
    edgeLimiter = null;
    return null;
  }
  const redis = new Redis({ url: cfg.url, token: cfg.token });
  edgeLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "15 m"),
    analytics: true,
    prefix: "landing_contact",
  });
  return edgeLimiter;
}

const buckets = new Map<string, { count: number; resetAt: number }>();

function memoryLimit(key: string, limit: number, windowMs: number): LimitResult {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { success: true, reset: now + windowMs };
  }
  if (bucket.count < limit) {
    bucket.count += 1;
    return { success: true, reset: bucket.resetAt };
  }
  return { success: false, reset: bucket.resetAt };
}

export async function limitContact(ip: string): Promise<LimitResult> {
  const edge = getEdgeLimiter();
  if (edge) {
    const res = await edge.limit(ip);
    return { success: res.success, reset: res.reset };
  }
  return memoryLimit(ip, 10, 15 * 60 * 1000);
}
