import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";
import { changePassword } from "@/app/admin/actions";
import { ChangePasswordForm } from "@/components/admin/change-password-form";

export const metadata: Metadata = {
  title: "تغيير كلمة المرور | JANUS",
  robots: { index: false, follow: false },
};

/* Mandatory password change (staged admin spec §3): the first admin
 * and every admin-created user must set their own password before the
 * dashboard opens. Every other /admin page redirects here until the
 * change is done. */
export default async function ChangePasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  const sp = await searchParams;

  return (
    <div dir="rtl">
      <div className="admin-bar">
        <div>
          <h1 className="admin-h1">تغيير كلمة المرور</h1>
          <p className="admin-sub">
            {user.mustChangePassword
              ? "لأمان حسابك، يجب تعيين كلمة مرور جديدة قبل استخدام لوحة التحكم. ستُبطل كلمة المرور الحالية وجلسات الأجهزة الأخرى بعد التغيير."
              : "يمكنك تغيير كلمة المرور من هنا. بعد التغيير تُغلق جميع الجلسات المفتوحة على الأجهزة الأخرى."}
          </p>
        </div>
      </div>

      <section className="admin-panel" style={{ maxWidth: 560 }}>
        <ChangePasswordForm error={sp.error} action={changePassword} />
      </section>
    </div>
  );
}
