import { PrismaClient } from "@prisma/client";

/**
 * Database client.
 *
 * Supports both Postgres (production / Vercel) and SQLite (local dev fallback).
 * - If DATABASE_URL is set → uses Postgres via @prisma/adapter-pg + @vercel/postgres
 * - If empty → uses a local SQLite file (./prisma/dev.db) via standard PrismaClient
 *
 * Note: To use SQLite locally you must also keep a sqlite schema.prisma variant.
 * For simplicity, we recommend pulling the Vercel Postgres connection string
 * into your .env.local and using Postgres for both local + production.
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createClient(): PrismaClient {
  const url = process.env.DATABASE_URL;
  if (url && url.startsWith("postgres")) {
    // Postgres via Vercel Postgres pool
    // (dynamic import avoids loading the pg adapter in environments without it)
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaPg } = require("@prisma/adapter-pg");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { Pool } = require("@vercel/postgres");
    const pool = new Pool({ connectionString: url });
    const adapter = new PrismaPg(pool);
    return new PrismaClient({
      adapter,
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  }
  // Fallback: SQLite (requires a sqlite schema.prisma — see prisma/schema.sqlite.prisma)
  console.warn(
    "[db] DATABASE_URL not set or not postgres. Using fallback PrismaClient (Postgres schema expected)."
  );
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
