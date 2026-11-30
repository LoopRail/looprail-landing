import Redis from "ioredis";

const globalForRedis = globalThis as unknown as { redis?: Redis };

function getClient(): Redis {
  if (!globalForRedis.redis) {
    const url = process.env.REDIS_URL;
    if (!url) {
      throw new Error("REDIS_URL is not set");
    }
    // Render Key Value external URLs use rediss:// (TLS); ioredis handles that from the scheme.
    globalForRedis.redis = new Redis(url, { maxRetriesPerRequest: 3 });
  }
  return globalForRedis.redis;
}

// Created on first use, so `next build` works without REDIS_URL and the
// connection is reused across hot reloads / warm serverless invocations.
export const redis = new Proxy({} as Redis, {
  get(_target, prop) {
    const client = getClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
