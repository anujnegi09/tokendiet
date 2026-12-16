import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const limiter = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Ratelimit({ redis: Redis.fromEnv(), limiter: Ratelimit.slidingWindow(10, "1 m") })
  : null;

export async function checkRateLimit(identifier: string) {
  if (!limiter) return { success: true, remaining: 10 };
  return limiter.limit(identifier);
}
