import { PrismaClient } from "@prisma/client";
import { PrismaNeonHTTP } from "@prisma/adapter-neon";

/**
 * Database client — Neon Postgres via @neondatabase/serverless (HTTP driver).
 *
 * LAZY INITIALIZATION:
 * - The Prisma client is only created on first actual DB query, not at module load.
 * - This prevents build-time crashes when DATABASE_URL is not set
 *   (e.g., during Vercel static page generation).
 * - At runtime (when a real request arrives), DATABASE_URL will be present
 *   and the client gets created on-demand, then cached.
 *
 * DESIGN NOTE:
 * - We use PrismaNeonHTTP (HTTP fetch driver) instead of PrismaNeon (WebSocket).
 *   HTTP works perfectly in serverless (Vercel functions) without persistent
 *   connections — ideal for edge / serverless / Next.js App Router.
 * - The adapter is constructed lazily inside createPrismaClient().
 */

const globalForPrisma = globalThis as unknown as {
  __prismaClient: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL;

  if (!url || !url.startsWith("postgres")) {
    throw new Error(
      "[db] DATABASE_URL is not set or is not a postgres connection string. " +
        "Add DATABASE_URL to your environment variables."
    );
  }

  // PrismaNeonHTTP takes the connection string directly (as string)
  const adapter = new PrismaNeonHTTP(url);

  return new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

function getClient(): PrismaClient {
  if (!globalForPrisma.__prismaClient) {
    globalForPrisma.__prismaClient = createPrismaClient();
  }
  return globalForPrisma.__prismaClient;
}

// Export a Proxy that defers client creation until first property access.
// At build time (no DATABASE_URL), no connection is attempted.
// At runtime (DATABASE_URL set), client is created on first query.
export const db = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getClient();
    const value = Reflect.get(client, prop, receiver);
    if (typeof value === "function") {
      return value.bind(client);
    }
    return value;
  },
});

