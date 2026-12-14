"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import {
  assertSameOrigin,
  audit,
  checkRateLimit,
  clearFailedLogins,
  clearRateLimit,
  createSession,
  destroyAllSessions,
  destroySession,
  fakeVerify,
  getAdminUser,
  hashPassword,
  registerFailedLogin,
  requestIp,
  requestUserAgent,
  verifyPassword,
  getLockState,
} from "@/lib/auth";
import {
  requireAction,
  type Permission,
} from "@/lib/authz";
import { setSetting } from "@/lib/admin-data";

/* ============================================================
   JANUS admin — server actions (staged admin spec §0/§3).

   Every mutation enforces authentication + permission SERVER-side
   via the single reusable guard (lib/authz), validates input with
   zod, checks the request origin (CSRF) and records an audit-log
   entry with a salted IP hash. Progressive enhancement: plain
   <form action={...}> works without JS.
   ============================================================ */

/* ── auth ─────────────────────────────────────────────────────────── */

const setupSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(190),
  password: z.string().min(8).max(200),
});

/** First-run: create the initial Admin when (and only when) zero
 *  users exist. The account is created with mustChangePassword so
 *  the owner is forced to set their own password after the first
 *  login (spec §3). This is the only path that creates a user
 *  without a session. */
export async function setupFirstAdmin(formData: FormData): Promise<void> {
  const count = await db.user.count();
  if (count > 0) throw new Error("Setup already completed");

  const parsed = setupSchema.safeParse({
    name: formData.get("name"),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: formData.get("password"),
  });
  if (!parsed.success) redirect("/admin/login?setup=1&error=1");

  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash: await hashPassword(parsed.data.password),
      role: "admin",
      isActive: true,
      mustChangePassword: true,
    },
  });
  await audit(
    { id: user.id, email: user.email, name: user.name, role: "admin", mustChangePassword: true },
    "user.setup",
    "user",
    user.id,
    "initial admin created (password change forced)",
  );
  await createSession(user.id, {
    ip: await requestIp(),
    userAgent: await requestUserAgent(),
  });
  redirect("/admin/change-password");
}

const loginSchema = z.object({
  email: z.string().email().max(190),
  password: z.string().min(1).max(200),
});

export async function login(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) redirect("/admin/login?error=1");

  const ip = await requestIp();

  /* Layer 1 — in-memory sliding window per IP+email. */
  const key = `${ip}:${email}`;
  const limit = checkRateLimit(key);
  if (!limit.ok) {
    await audit(null, "user.login_rate_limited", "user", undefined, email);
    redirect(`/admin/login?error=rate&min=${limit.retryInMin}`);
  }

  const user = await db.user.findUnique({ where: { email } });
  if (!user) {
    await fakeVerify(password); /* constant-time: no enumeration oracle */
    redirect("/admin/login?error=1");
  }

  /* Layer 2 — DB-persisted account lockout (survives restarts). */
  const lock = await getLockState(user.id);
  if (lock.locked) {
    await audit(null, "user.login_locked", "user", user.id, email);
    redirect(`/admin/login?error=locked&min=${lock.retryInMin}`);
  }

  if (!user.isActive) {
    await audit(null, "user.login_disabled", "user", user.id, email);
    redirect("/admin/login?error=disabled");
  }

  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) {
    const state = await registerFailedLogin(email);
    await audit(null, "user.login_failed", "user", user.id, email);
    if (state.locked) {
      redirect(`/admin/login?error=locked&min=${state.retryInMin}`);
    }
    redirect("/admin/login?error=1");
  }

  /* Success — clear counters, stamp the login, open a fresh session
     (session fixation: always a brand-new token). */
  clearRateLimit(key);
  await clearFailedLogins(user.id);
  await db.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });
  const adminUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: (user.role === "admin" || user.role === "editor" || user.role === "viewer"
      ? user.role
      : "viewer") as "admin" | "editor" | "viewer",
    mustChangePassword: user.mustChangePassword,
  };
  await createSession(user.id, { ip, userAgent: await requestUserAgent() });
  await audit(adminUser, "user.login", "user", user.id);
  redirect(user.mustChangePassword ? "/admin/change-password" : "/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}

/** Log out of ALL devices: destroys every session of the user. */
export async function logoutAllDevices(): Promise<void> {
  const user = await getAdminUser();
  if (user) {
    await destroyAllSessions(user.id);
    await audit(user, "user.logout_all", "user", user.id);
  }
  redirect("/admin/login?loggedout=all");
}

/* ── password change (mandatory on first login) ───────────────────── */

const changePasswordSchema = z
  .object({
    current: z.string().min(1).max(200),
    next: z.string().min(8).max(200),
    confirm: z.string().min(8).max(200),
  })
  .refine((d) => d.next === d.confirm, {
    message: "PASSWORD_MISMATCH",
    path: ["confirm"],
  })
  .refine((d) => d.next !== d.current, {
    message: "PASSWORD_UNCHANGED",
    path: ["next"],
  });

export async function changePassword(formData: FormData): Promise<void> {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");

  const parsed = changePasswordSchema.safeParse({
    current: formData.get("current"),
    next: formData.get("next"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) {
    const raw = parsed.error.issues[0]?.message ?? "INVALID";
    const code = ["PASSWORD_MISMATCH", "PASSWORD_UNCHANGED"].includes(raw)
      ? raw
      : "INVALID";
    redirect(`/admin/change-password?error=${code}`);
  }

  const record = await db.user.findUnique({ where: { id: user.id } });
  if (!record) redirect("/admin/login");

  const ok = await verifyPassword(parsed.data.current, record.passwordHash);
  if (!ok) {
    await audit(user, "user.password_change_failed", "user", user.id);
    redirect("/admin/change-password?error=WRONG_PASSWORD");
  }

  await assertSameOrigin();

  await db.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: user.id },
      data: {
        passwordHash: await hashPassword(parsed.data.next),
        mustChangePassword: false,
        failedAttempts: 0,
        lockedUntil: null,
      },
    });
    /* Invalidate every session of this user (incl. the current one);
       a fresh one is opened right after — other devices stay out. */
    await tx.session.deleteMany({ where: { userId: user.id } });
  });
  await audit(user, "user.password_change", "user", user.id, "password updated (all sessions invalidated)");

  /* Re-open the current session (the cookie token no longer matches
     any row). */
  await createSession(user.id, {
    ip: await requestIp(),
    userAgent: await requestUserAgent(),
  });
  redirect("/admin?pwchanged=1");
}

/* ── shared helper: guard + origin check for mutations ────────────── */

async function guarded(permission: Permission) {
  const user = await requireAction(permission);
  await assertSameOrigin();
  return user;
}

/* ── leads (Phase 1 — spec §2/§4) ─────────────────────────────────── */

const LEAD_STATUSES = ["new", "in_progress", "replied", "closed"] as const;

const leadUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(LEAD_STATUSES),
  notes: z.string().max(5000).optional().nullable(),
});

/** Append a timeline event to a lead (lead_events, spec §2). */
async function leadEvent(
  leadId: string,
  userId: string | null,
  type: "status_change" | "note" | "reply",
  payload: Record<string, unknown>,
): Promise<void> {
  await db.leadEvent.create({
    data: {
      leadId,
      userId,
      type,
      payload: JSON.stringify(payload).slice(0, 4000),
    },
  });
}

export async function updateLead(formData: FormData): Promise<void> {
  const user = await guarded("leads.write");
  const parsed = leadUpdateSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
    notes: formData.get("notes"),
  });
  if (!parsed.success) throw new Error("INVALID_INPUT");

  const { id, status, notes } = parsed.data;
  const existing = await db.lead.findUnique({ where: { id } });
  if (!existing) throw new Error("NOT_FOUND");

  await db.lead.update({
    where: { id },
    data: { status, internalNotes: notes ?? existing.internalNotes },
  });

  /* Timeline: one event per actual status change. */
  if (existing.status !== status) {
    await leadEvent(id, user.id, "status_change", {
      from: existing.status,
      to: status,
    });
  }

  await audit(user, "lead.update", "lead", id, `status: ${existing.status} → ${status}`, {
    status: [existing.status, status],
  });
  revalidatePath("/admin/leads");
}

const leadNoteSchema = z.object({
  id: z.string().min(1),
  note: z.string().min(1).max(2000),
});

/** Quick timestamped internal note → a `note` timeline event. */
export async function addLeadNote(formData: FormData): Promise<void> {
  const user = await guarded("leads.write");
  const parsed = leadNoteSchema.safeParse({
    id: formData.get("id"),
    note: formData.get("note"),
  });
  if (!parsed.success) throw new Error("INVALID_INPUT");

  await leadEvent(parsed.data.id, user.id, "note", { text: parsed.data.note });
  await audit(user, "lead.note", "lead", parsed.data.id);
  revalidatePath("/admin/leads");
}

const leadReplySchema = z.object({
  id: z.string().min(1),
  channel: z.enum(["whatsapp", "email"]),
});

/** Record that the team replied to a lead (via wa.me or email) —
 *  a `reply` timeline event with the channel and target. */
export async function logLeadReply(formData: FormData): Promise<void> {
  const user = await guarded("leads.write");
  const parsed = leadReplySchema.safeParse({
    id: formData.get("id"),
    channel: formData.get("channel"),
  });
  if (!parsed.success) throw new Error("INVALID_INPUT");

  const lead = await db.lead.findUnique({ where: { id: parsed.data.id } });
  if (!lead) throw new Error("NOT_FOUND");

  await leadEvent(lead.id, user.id, "reply", {
    channel: parsed.data.channel,
    target: parsed.data.channel === "whatsapp" ? lead.phone : lead.email,
  });
  await audit(user, "lead.reply", "lead", lead.id, `via ${parsed.data.channel}`);
  revalidatePath("/admin/leads");
}

/** Soft delete — the row (and its timeline) stays recoverable from
 *  the trash view (spec §2: leads are soft-deleted and restorable).
 *  Sends the admin straight to the trash view with the lead open, so
 *  the deletion is visibly reversible. */
export async function deleteLead(formData: FormData): Promise<void> {
  const user = await guarded("leads.delete");
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("INVALID_INPUT");
  await db.lead
    .update({ where: { id }, data: { deletedAt: new Date() } })
    .catch(() => {});
  await audit(user, "lead.delete", "lead", id, "soft delete (recoverable from trash)");
  revalidatePath("/admin/leads");
  redirect(`/admin/leads?view=trash&selected=${encodeURIComponent(id)}`);
}

/** Restore a soft-deleted lead — back to the main list, still open. */
export async function restoreLead(formData: FormData): Promise<void> {
  const user = await guarded("leads.delete");
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("INVALID_INPUT");
  await db.lead
    .update({ where: { id }, data: { deletedAt: null } })
    .catch(() => {});
  await audit(user, "lead.restore", "lead", id, "restored from trash");
  revalidatePath("/admin/leads");
  redirect(`/admin/leads?selected=${encodeURIComponent(id)}`);
}

/* ── services ─────────────────────────────────────────────────────── */

const serviceSchema = z.object({
  id: z.string().min(1),
  nameAr: z.string().min(1).max(160),
  nameEn: z.string().min(1).max(160),
  taglineAr: z.string().max(400),
  taglineEn: z.string().max(400),
  visible: z.boolean(),
  sortOrder: z.number().int().min(0).max(999),
});

export async function updateService(formData: FormData): Promise<void> {
  const user = await guarded("catalog.write");
  const parsed = serviceSchema.safeParse({
    id: formData.get("id"),
    nameAr: formData.get("nameAr"),
    nameEn: formData.get("nameEn"),
    taglineAr: formData.get("taglineAr") ?? "",
    taglineEn: formData.get("taglineEn") ?? "",
    visible: formData.get("visible") === "on" || formData.get("visible") === "true",
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });
  if (!parsed.success) throw new Error("INVALID_INPUT");
  const { id, ...data } = parsed.data;
  const before = await db.serviceRecord.findUnique({ where: { id } });
  await db.serviceRecord.update({ where: { id }, data });
  await audit(user, "service.update", "service", id, undefined, {
    nameAr: [before?.nameAr ?? null, data.nameAr],
    visible: [before?.visible ?? null, data.visible],
  });
  revalidatePath("/admin/services");
  revalidatePath("/services");
  revalidatePath("/");
}

/* ── packages ─────────────────────────────────────────────────────── */

export async function updatePackage(formData: FormData): Promise<void> {
  const user = await guarded("catalog.write");
  const id = String(formData.get("id") ?? "");
  const priceRaw = String(formData.get("price") ?? "").trim();
  const parsed = z
    .object({
      nameAr: z.string().min(1).max(160),
      nameEn: z.string().min(1).max(160),
      price: z.string().max(60).nullable(),
      visible: z.boolean(),
      sortOrder: z.number().int().min(0).max(999),
    })
    .safeParse({
      nameAr: formData.get("nameAr"),
      nameEn: formData.get("nameEn"),
      price: priceRaw.length ? priceRaw : null,
      visible: formData.get("visible") === "on" || formData.get("visible") === "true",
      sortOrder: Number(formData.get("sortOrder") ?? 0),
    });
  if (!id || !parsed.success) throw new Error("INVALID_INPUT");
  const before = await db.packageRecord.findUnique({ where: { id } });
  await db.packageRecord.update({ where: { id }, data: parsed.data });
  await audit(user, "package.update", "package", id, undefined, {
    price: [before?.price ?? null, parsed.data.price],
    visible: [before?.visible ?? null, parsed.data.visible],
  });
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

export async function updatePackageCategory(formData: FormData): Promise<void> {
  const user = await guarded("catalog.write");
  const id = String(formData.get("id") ?? "");
  const parsed = z
    .object({
      nameAr: z.string().min(1).max(160),
      nameEn: z.string().min(1).max(160),
      visible: z.boolean(),
      sortOrder: z.number().int().min(0).max(999),
    })
    .safeParse({
      nameAr: formData.get("nameAr"),
      nameEn: formData.get("nameEn"),
      visible: formData.get("visible") === "on" || formData.get("visible") === "true",
      sortOrder: Number(formData.get("sortOrder") ?? 0),
    });
  if (!id || !parsed.success) throw new Error("INVALID_INPUT");
  await db.packageCategoryRecord.update({ where: { id }, data: parsed.data });
  await audit(user, "package-category.update", "package-category", id);
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

/* ── content ───────────────────────────────────────────────────────── */

export async function saveContent(formData: FormData): Promise<void> {
  const user = await guarded("content.write");
  const key = String(formData.get("key") ?? "");
  const value = String(formData.get("value") ?? "");
  if (!key) throw new Error("INVALID_INPUT");
  await db.contentItem.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
  await audit(user, "content.update", "content", key);
  revalidatePath("/admin/content");
  if (key.startsWith("video:")) {
    revalidatePath("/about/story");
    revalidatePath("/services/seo");
  }
}

export async function deleteContent(formData: FormData): Promise<void> {
  const user = await guarded("content.write");
  const key = String(formData.get("key") ?? "");
  if (!key) throw new Error("INVALID_INPUT");
  await db.contentItem.delete({ where: { key } }).catch(() => {});
  await audit(user, "content.delete", "content", key);
  revalidatePath("/admin/content");
  if (key.startsWith("video:")) {
    revalidatePath("/about/story");
    revalidatePath("/services/seo");
  }
}

/* ── settings ─────────────────────────────────────────────────────── */

export async function saveSettings(formData: FormData): Promise<void> {
  const user = await guarded("settings.manage");
  const whatsapp = String(formData.get("contact:whatsapp") ?? "").trim();
  const emailTo = String(formData.get("email:notify_to") ?? "").trim();

  if (whatsapp) {
    const digits = whatsapp.replace(/[^\d]/g, "");
    if (digits.length < 10) throw new Error("INVALID_WHATSAPP");
    await setSetting("contact:whatsapp", digits);
  }
  await setSetting("email:notify_to", emailTo);
  await audit(user, "settings.update", "settings", "contact");
  revalidatePath("/admin/settings");
  revalidatePath("/contact");
}

/* ── users (admin only) ───────────────────────────────────────────── */

const userSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(190),
  password: z.string().min(8).max(200),
  role: z.enum(["admin", "editor", "viewer"]),
});

export async function createUser(formData: FormData): Promise<void> {
  const admin = await guarded("users.manage");
  const parsed = userSchema.safeParse({
    name: formData.get("name"),
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: formData.get("password"),
    role: formData.get("role"),
  });
  if (!parsed.success) throw new Error("INVALID_INPUT");
  const exists = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (exists) throw new Error("EMAIL_EXISTS");
  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash: await hashPassword(parsed.data.password),
      role: parsed.data.role,
      /* A user created by an admin must set their own password at
         first login (spec §3 — no permanent default passwords). */
      mustChangePassword: true,
    },
  });
  await audit(admin, "user.create", "user", user.id, `role: ${user.role}`);
  revalidatePath("/admin/settings");
}

export async function updateUserRole(formData: FormData): Promise<void> {
  const admin = await guarded("users.manage");
  const id = String(formData.get("id") ?? "");
  const role = String(formData.get("role") ?? "");
  if (!id || !["admin", "editor", "viewer"].includes(role)) throw new Error("INVALID_INPUT");
  if (id === admin.id) throw new Error("CANNOT_CHANGE_OWN_ROLE");
  const before = await db.user.findUnique({ where: { id } });
  if (!before) throw new Error("NOT_FOUND");
  await db.user.update({ where: { id }, data: { role } });
  await audit(admin, "user.role", "user", id, `role → ${role}`, {
    role: [before.role, role],
  });
  revalidatePath("/admin/settings");
}

export async function deleteUser(formData: FormData): Promise<void> {
  const admin = await guarded("users.manage");
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("INVALID_INPUT");
  if (id === admin.id) throw new Error("CANNOT_DELETE_SELF");
  const admins = await db.user.count({ where: { role: "admin", isActive: true } });
  const target = await db.user.findUnique({ where: { id } });
  if (!target) throw new Error("NOT_FOUND");
  if (target.role === "admin" && admins <= 1) throw new Error("LAST_ADMIN");
  /* Soft-disable instead of row deletion keeps the audit trail
     intact; sessions die immediately via getAdminUser(). */
  await db.user.update({ where: { id }, data: { isActive: false } });
  await db.session.deleteMany({ where: { userId: id } });
  await audit(admin, "user.deactivate", "user", id);
  revalidatePath("/admin/settings");
}
