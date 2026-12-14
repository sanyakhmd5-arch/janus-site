import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getAdminUser } from "@/lib/auth";
import { login, setupFirstAdmin } from "@/app/admin/actions";
import { AdminLoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "تسجيل الدخول | JANUS",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    setup?: string;
    error?: string;
    min?: string;
    loggedout?: string;
  }>;
}) {
  /* Already signed in → straight to the dashboard. */
  const user = await getAdminUser();
  if (user) redirect("/admin");

  const sp = await searchParams;
  const userCount = await db.user.count();
  const isSetup = userCount === 0;

  return (
    <div className="admin-login" dir="rtl">
      <div className="admin-login__card">
        <div className="mb-7 flex items-center gap-3">
          <img
            src="/brand/logo-mark-transparent.png"
            alt="JANUS"
            width={44}
            height={48}
            className="janus-emblem h-10 w-auto"
          />
          <div>
            <p className="font-display text-lg font-extrabold">JANUS</p>
            <p className="text-[11px] font-bold tracking-[0.2em] text-muted-foreground">
              لوحة التحكم
            </p>
          </div>
        </div>

        <AdminLoginForm
          isSetup={isSetup}
          setupRequested={sp.setup === "1"}
          error={sp.error}
          rateMin={sp.min}
          loggedOut={sp.loggedout}
          loginAction={login}
          setupAction={setupFirstAdmin}
        />
      </div>
    </div>
  );
}
