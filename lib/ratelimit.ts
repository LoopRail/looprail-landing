import type Redis from "ioredis";
import { randomUUID } from "node:crypto";

/**
 * Sliding-window rate limiter backed by a Redis sorted set.
 * Returns { success: false } once `limit` requests were made within `windowMs`.
 */
export function createRatelimit(
  redis: Redis,
  opts: { limit: number; windowMs: number; prefix: string },
) {
  return {
    async limit(identifier: string): Promise<{ success: boolean }> {
      const key = `${opts.prefix}:${identifier}`;
      const now = Date.now();

      const results = await redis
        .multi()
        .zremrangebyscore(key, 0, now - opts.windowMs)
        .zadd(key, now, `${now}-${randomUUID()}`)
        .zcard(key)
        .pexpire(key, opts.windowMs)
        .exec();

      const count = Number(results?.[2]?.[1] ?? 0);
      return { success: count <= opts.limit };
    },
  };
}
