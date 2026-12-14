import "server-only";
import { createHash, randomBytes } from "crypto";
import { cookies, headers } from "next/headers";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

/* ============================================================
   JANUS admin auth — Phase 0 (staged admin spec §3).

   · Passwords: bcrypt, cost factor 12. Never plaintext, never sent
     back to the browser, never logged.
   · Sessions: 32-byte random tokens. Only a SHA-256 hash is stored
     in the DB — the raw token lives solely in an httpOnly,
     SameSite=Lax cookie (Secure in production). Lifetime: 12 hours.
   · IPs are stored as salted hashes (per-install random salt kept
     in site_settings) — never raw addresses.
   · Login rate limiting: in-memory sliding window per IP+email AND
     a DB-persisted account lockout (5 failures → 15-minute lock).
   · "Log out of all devices" destroys every session of the user.
   · Every create/update/delete/login is written to the audit log
     with the actor and a salted IP hash.
   ============================================================ */

export const SESSION_COOKIE = "janus_admin_session";
const SESSION_HOURS = 12;
export const BCRYPT_COST = 12;

/* Rate-limit policy (spec §3): 5 failed logins per email+IP within
   15 minutes → 15-minute lock. */
export const LOGIN_MAX_ATTEMPTS = 5;
export const LOGIN_WINDOW_MS = 15 * 60 * 1000;
export const LOGIN_LOCK_MS = 15 * 60 * 1000;

export type Role = "admin" | "editor" | "viewer";
const ROLES: Role[] = ["admin", "editor", "viewer"];

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  mustChangePassword: boolean;
}

/* ── password hashing ─────────────────────────────────────────────── */

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_COST);
}

export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  try {
    return await bcrypt.compare(password, stored);
  } catch {
    return false;
  }
}

/* A fixed fake hash so a login attempt for a non-existent email costs
   the same time as a real one (no user-enumeration timing oracle). */
const DUMMY_HASH =
  "$2b$12$C6UzMDM.H6dfI/f/IKcEe.5jSzZ0hE8Nco7qF5kUvDfEh4NSz1nQK";

export async function fakeVerify(password: string): Promise<void> {
  await bcrypt.compare(password, DUMMY_HASH).catch(() => {});
}

/* ── request context (IP + user agent + CSRF origin) ──────────────── */

export async function requestIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "local"
  );
}

export async function requestUserAgent(): Promise<string> {
  const h = await headers();
  return (h.get("user-agent") ?? "").slice(0, 300);
}

/** Trusted origin suffixes for the hosting platform's preview proxy.
 *  The platform serves the app at preview-chat-<id>.space-z.ai but its
 *  proxy forwards requests with an internal x-forwarded-host, so the
 *  Origin≠host comparison below would reject every legitimate dashboard
 *  mutation. Mirrors experimental.serverActions.allowedOrigins in
 *  next.config.ts: only the platform's own controlled subdomain family
 *  is accepted; every other origin still requires an exact host match. */
const TRUSTED_ORIGIN_SUFFIXES = [".space-z.ai"];

/** Strict Origin validation for state-changing requests (CSRF): the
 *  Origin header, when present, must match the serving host. Server
 *  Actions already enforce this at the framework level; API mutations
 *  call this explicitly. */
export async function assertSameOrigin(): Promise<void> {
  const h = await headers();
  const origin = h.get("origin");
  if (!origin) return; /* same-site form posts / curl without Origin */
  const host =
    h.get("x-forwarded-host")?.split(",")[0]?.trim() || h.get("host");
  if (!host) throw new Error("CSRF_ORIGIN_MISSING_HOST");
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new Error("CSRF_BAD_ORIGIN");
  }
  if (originHost === host) return;
  /* Platform preview proxy: Origin is the public preview subdomain,
   * host is the proxy's internal address. Accept the platform's own
   * domain family (a strict subdomain is required — the bare apex
   * "space-z.ai" does NOT match, and neither does "evil-space-z.ai"). */
  const lower = originHost.toLowerCase();
  if (
    TRUSTED_ORIGIN_SUFFIXES.some(
      (suffix) => lower.endsWith(suffix) && lower.length > suffix.length,
    )
  ) {
    return;
  }
  throw new Error("CSRF_ORIGIN_MISMATCH");
}

/* ── salted IP hashing (privacy minimization) ─────────────────────── */

let cachedSalt: string | null = null;

/** Per-install random salt, generated once and persisted server-side
 *  in site_settings — never in source code. */
async function ipSalt(): Promise<string> {
  if (cachedSalt) return cachedSalt;
  const row = await db.setting.findUnique({
    where: { key: "internal:ip_hash_salt" },
  });
  if (row) {
    cachedSalt = row.value;
    return cachedSalt;
  }
  const salt = randomBytes(32).toString("hex");
  await db.setting.upsert({
    where: { key: "internal:ip_hash_salt" },
    update: { value: salt },
    create: { key: "internal:ip_hash_salt", value: salt },
  });
  cachedSalt = salt;
  return salt;
}

export async function hashIp(ip: string): Promise<string> {
  const salt = await ipSalt();
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

/* ── sessions ─────────────────────────────────────────────────────── */

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export async function createSession(
  userId: string,
  meta?: { ip?: string; userAgent?: string },
): Promise<void> {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_HOURS * 3600 * 1000);
  await db.session.create({
    data: {
      tokenHash: sha256(token),
      userId,
      ip: meta?.ip ? await hashIp(meta.ip) : null,
      userAgent: meta?.userAgent ?? null,
      expiresAt,
    },
  });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    await db.session.deleteMany({ where: { tokenHash: sha256(token) } });
  }
  store.delete(SESSION_COOKIE);
}

/** "Log out of all devices" — destroys every session of the user
 *  (including the current one). */
export async function destroyAllSessions(userId: string): Promise<void> {
  await db.session.deleteMany({ where: { userId } });
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/** Resolve the signed-in dashboard user (null when no valid session).
 *  Rejects expired sessions and deactivated accounts immediately. */
export async function getAdminUser(): Promise<AdminUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await db.session.findUnique({
    where: { tokenHash: sha256(token) },
    include: { user: true },
  });
  if (!session) return null;
  if (session.expiresAt < new Date()) {
    await db.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }
  if (!session.user.isActive) {
    /* Deactivated users lose access immediately, existing sessions
       included (spec §5). */
    await db.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }
  const u = session.user;
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    role: ROLES.includes(u.role as Role) ? (u.role as Role) : "viewer",
    mustChangePassword: u.mustChangePassword,
  };
}

/* ── login rate limiting ──────────────────────────────────────────── */

/* In-memory sliding window per key (single-instance deployment; the
   DB-level lockout below makes the limit durable across restarts). */
const attempts = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  key: string,
  max: number = LOGIN_MAX_ATTEMPTS,
  windowMs: number = LOGIN_WINDOW_MS,
): { ok: boolean; retryInMin: number } {
  const now = Date.now();
  const rec = attempts.get(key);
  if (!rec || rec.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryInMin: 0 };
  }
  rec.count += 1;
  if (rec.count > max) {
    return { ok: false, retryInMin: Math.max(1, Math.ceil((rec.resetAt - now) / 60000)) };
  }
  return { ok: true, retryInMin: 0 };
}

export function clearRateLimit(key: string): void {
  attempts.delete(key);
}

/** General-purpose limiter for the admin API and public endpoints
 *  (spec §3: a general rate limit on /api/admin, 5 req/min on the
 *  public /contact form). */
export function checkGeneralRateLimit(
  bucket: string,
  key: string,
  max: number,
  windowMs: number,
): { ok: boolean; retryInMin: number } {
  return checkRateLimit(`${bucket}:${key}`, max, windowMs);
}

/* ── DB-persisted account lockout ─────────────────────────────────── */

export interface LockState {
  locked: boolean;
  retryInMin: number;
}

export async function getLockState(userId: string): Promise<LockState> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { lockedUntil: true },
  });
  if (user?.lockedUntil && user.lockedUntil > new Date()) {
    return {
      locked: true,
      retryInMin: Math.max(
        1,
        Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60000),
      ),
    };
  }
  return { locked: false, retryInMin: 0 };
}

/** Count a failed attempt; at 5 within the window the account locks
 *  for 15 minutes. A successful login clears the counters. */
export async function registerFailedLogin(email: string): Promise<LockState> {
  const user = await db.user.findUnique({ where: { email } });
  if (!user) return { locked: false, retryInMin: 0 };
  const failedAttempts = user.failedAttempts + 1;
  if (failedAttempts >= LOGIN_MAX_ATTEMPTS) {
    const lockedUntil = new Date(Date.now() + LOGIN_LOCK_MS);
    await db.user.update({
      where: { id: user.id },
      data: { failedAttempts: 0, lockedUntil },
    });
    return { locked: true, retryInMin: Math.ceil(LOGIN_LOCK_MS / 60000) };
  }
  await db.user.update({
    where: { id: user.id },
    data: { failedAttempts },
  });
  return { locked: false, retryInMin: 0 };
}

export async function clearFailedLogins(userId: string): Promise<void> {
  await db.user
    .update({ where: { id: userId }, data: { failedAttempts: 0, lockedUntil: null } })
    .catch(() => {});
}

/* ── audit log ────────────────────────────────────────────────────── */

export interface AuditDiff {
  [field: string]: unknown;
}

/** Record an administrative action. `diff` holds the changed fields
 *  ({field: [before, after]}). Never pass secrets in detail/diff. */
export async function audit(
  user: AdminUser | null,
  action: string,
  entity: string,
  entityId?: string,
  detail?: string,
  diff?: AuditDiff,
): Promise<void> {
  try {
    let ipHash: string | null = null;
    try {
      ipHash = await hashIp(await requestIp());
    } catch {
      ipHash = null; /* not in a request scope */
    }
    await db.auditLog.create({
      data: {
        userId: user?.id ?? null,
        action,
        entity,
        entityId: entityId ?? null,
        detail: detail?.slice(0, 500) ?? null,
        diff: diff ? JSON.stringify(diff).slice(0, 4000) : null,
        ipHash,
      },
    });
  } catch (e) {
    console.error("[audit]", e);
  }
}
