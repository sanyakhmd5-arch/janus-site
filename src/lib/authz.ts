import "server-only";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { getAdminUser, type AdminUser, type Role } from "@/lib/auth";
import { db } from "@/lib/db";

/* ============================================================
   JANUS admin authorization — the single reusable guard used by
   every /admin page, every server action and every /api/admin
   route (staged admin spec §0/§3).

   Roles (spec §3):
   · admin  — full access.
   · editor — content, services, packages, leads; no users/settings.
   · viewer — read-only.

   `can()` is the one permission function; requirePage/requireAction/
   requireApi are thin adapters for the three calling contexts so
   enforcement can never diverge.
   ============================================================ */

export type Permission =
  | "overview.read"
  | "leads.read"
  | "leads.write"
  | "leads.export"
  | "leads.delete"
  | "catalog.read"
  | "catalog.write"
  | "content.read"
  | "content.write"
  | "analytics.read"
  | "users.manage"
  | "settings.manage"
  | "audit.read";

const EDITOR_PERMISSIONS: Permission[] = [
  "overview.read",
  "leads.read",
  "leads.write",
  "leads.export",
  "catalog.read",
  "catalog.write",
  "content.read",
  "content.write",
  "analytics.read",
];

const VIEWER_PERMISSIONS: Permission[] = [
  "overview.read",
  "leads.read",
  "catalog.read",
  "content.read",
  "analytics.read",
];

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: [
    "overview.read",
    "leads.read",
    "leads.write",
    "leads.export",
    "leads.delete",
    "catalog.read",
    "catalog.write",
    "content.read",
    "content.write",
    "analytics.read",
    "users.manage",
    "settings.manage",
    "audit.read",
  ],
  editor: EDITOR_PERMISSIONS,
  viewer: VIEWER_PERMISSIONS,
};

export const ROLE_LABELS: Record<Role, string> = {
  admin: "مدير النظام",
  editor: "محرر",
  viewer: "مشاهد",
};

/** The single reusable authorization function. */
export function can(user: AdminUser | null, permission: Permission): boolean {
  if (!user) return false;
  return ROLE_PERMISSIONS[user.role].includes(permission);
}

/** Where to send an authenticated user who lacks a permission. */
export const DENIED_REDIRECT = "/admin?denied=1";

async function redirectTarget(): Promise<string> {
  /* Zero users → first-run setup screen; otherwise the login page. */
  const userCount = await db.user.count();
  return userCount === 0 ? "/admin/login?setup=1" : "/admin/login";
}

/** Page guard: valid session → the user; otherwise redirects. Also
 *  enforces the mandatory password change and the permission.
 *  (The change-password page uses its own guard — everything else,
 *  including the overview, stays blocked until the password is
 *  changed.) */
export async function requirePage(
  permission: Permission,
): Promise<AdminUser> {
  const user = await getAdminUser();
  if (!user) redirect(await redirectTarget());
  if (user.mustChangePassword) redirect("/admin/change-password");
  if (!can(user, permission)) redirect(DENIED_REDIRECT);
  return user;
}

/** Server-action guard: throws UNAUTHORIZED/FORBIDDEN (surfaced as
 *  Arabic error states by the calling forms). */
export async function requireAction(
  permission: Permission,
): Promise<AdminUser> {
  const user = await getAdminUser();
  if (!user) throw new Error("UNAUTHORIZED");
  if (user.mustChangePassword) throw new Error("PASSWORD_CHANGE_REQUIRED");
  if (!can(user, permission)) throw new Error("FORBIDDEN");
  return user;
}

/** API-route guard: returns the user, or a ready-to-send 401/403
 *  JSON response. */
export async function requireApi(
  permission: Permission,
): Promise<
  { user: AdminUser; response?: undefined } | { user?: undefined; response: NextResponse }
> {
  const user = await getAdminUser();
  if (!user) {
    return {
      response: NextResponse.json(
        { ok: false, error: "UNAUTHORIZED" },
        { status: 401 },
      ),
    };
  }
  if (user.mustChangePassword) {
    return {
      response: NextResponse.json(
        { ok: false, error: "PASSWORD_CHANGE_REQUIRED" },
        { status: 403 },
      ),
    };
  }
  if (!can(user, permission)) {
    return {
      response: NextResponse.json(
        { ok: false, error: "FORBIDDEN" },
        { status: 403 },
      ),
    };
  }
  return { user };
}
