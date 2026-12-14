import "server-only";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getAdminUser, type AdminUser } from "@/lib/auth";

/** Page-level guard: require a signed-in dashboard user (server-side). */
export async function requireAdminPage(): Promise<AdminUser> {
  const user = await getAdminUser();
  if (!user) {
    const userCount = await db.user.count();
    redirect(userCount === 0 ? "/admin/login?setup=1" : "/admin/login");
  }
  return user;
}
