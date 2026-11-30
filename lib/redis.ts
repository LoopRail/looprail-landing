import Redis from "ioredis";

const globalForRedis = globalThis as unknown as { redis?: Redis };

function createRedis(): Redis {
  const url = process.env.REDIS_URL;
  if (!url) {
    throw new Error("REDIS_URL is not set");
  }
  // Render Key Value external URLs use rediss:// (TLS); ioredis handles that from the scheme.
  return new Redis(url, { maxRetriesPerRequest: 3 });
}

// Reuse one connection across hot reloads / warm serverless invocations.
export const redis: Redis = (globalForRedis.redis ??= createRedis());
