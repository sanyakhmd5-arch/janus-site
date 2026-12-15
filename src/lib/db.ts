import { PrismaClient } from '@prisma/client'
import { PrismaLibSQL } from '@prisma/adapter-libsql'

/* JANUS — the single Prisma client for the whole app.
 *
 * Production runs on Turso (hosted libSQL). Vercel's filesystem is
 * read-only, so the SQLite file the project ships with cannot be opened
 * there: the admin area failed with PrismaClientInitializationError
 * "Unable to open the database file". When the Turso credentials are
 * present (the Vercel Turso integration injects them) we connect through
 * Prisma's libSQL driver adapter; with no TURSO_DATABASE_URL — local dev,
 * or a copy-based test instance — the plain SQLite client keeps using
 * DATABASE_URL exactly as before. */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function createPrismaClient(): PrismaClient {
  const url = process.env.TURSO_DATABASE_URL
  if (url) {
    const adapter = new PrismaLibSQL({
      url,
      authToken: process.env.TURSO_AUTH_TOKEN,
    })
    return new PrismaClient({ adapter, log: ['error'] })
  }
  return new PrismaClient({ log: ['query'] })
}

export const db = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
