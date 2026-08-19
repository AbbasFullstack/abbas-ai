import { PrismaClient } from "@prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neon, neonConfig } from "@neondatabase/serverless";

/**
 * Database client — Neon Postgres via @neondatabase/serverless.
 *
 * - Works on Vercel (serverless + edge)
 * - Works locally with the same DATABASE_URL
 * - Uses Neon's HTTP fetch driver (no persistent connections needed)
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createClient(): PrismaClient {
  const url = process.env.DATABASE_URL;

  if (!url) {
    console.warn("[db] DATABASE_URL not set — auth/chat persistence will fail.");
    return new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  }

  // Neon HTTP driver — serverless-friendly, no WebSocket needed
  neonConfig.fetchConnectionCache = true;
  const sql = neon(url);
  const adapter = new PrismaNeon(sql);

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
