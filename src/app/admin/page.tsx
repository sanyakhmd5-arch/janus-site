import Link from "next/link";
import { db } from "@/lib/db";
import { requirePage, ROLE_LABELS } from "@/lib/authz";
import { getEmailStatus } from "@/lib/admin-data";
import { Inbox, MousePointerClick, TrendingUp, Users } from "lucide-react";

const STATUS_LABEL: Record<string, string> = {
  new: "جديد",
  in_progress: "متابعة",
  replied: "تم الرد",
  closed: "مغلق",
};

export default async function AdminOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ denied?: string; pwchanged?: string }>;
}) {
  const user = await requirePage("overview.read");
  const sp = await searchParams;

  const [leadsTotal, leadsByStatus, recentLeads, events7, events30, topPages, email] =
    await Promise.all([
      db.lead.count({ where: { deletedAt: null } }),
      db.lead.groupBy({
        by: ["status"],
        _count: { _all: true },
        where: { deletedAt: null },
      }),
      db.lead.findMany({
        where: { deletedAt: null },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
      db.pageEvent.count({
        where: { createdAt: { gte: new Date(Date.now() - 7 * 864e5) } },
      }),
      db.pageEvent.count(),
      db.pageEvent.groupBy({
        by: ["path"],
        _count: { _all: true },
        orderBy: { _count: { path: "desc" } },
        take: 5,
      }),
      getEmailStatus(),
    ]);

  const statusMap = Object.fromEntries(
    leadsByStatus.map((r) => [r.status, r._count._all]),
  );

  return (
    <div dir="rtl">
      {sp.denied === "1" && (
        <div className="admin-alert mb-4" role="alert">
          لا تملك صلاحية الوصول إلى تلك الصفحة — دورك الحالي «{ROLE_LABELS[user.role]}».
        </div>
      )}
      {sp.pwchanged === "1" && (
        <div className="admin-alert admin-alert--info mb-4" role="status">
          تم تغيير كلمة المرور بنجاح وأُبطلت جميع الجلسات الأخرى.
        </div>
      )}
      <div className="admin-bar">
        <div>
          <h1 className="admin-h1">نظرة عامة</h1>
          <p className="admin-sub">
            أهلاً {user.name} ({ROLE_LABELS[user.role]}). كل الأرقام أدناه
            حقيقية من قاعدة بيانات الموقع — لا بيانات تجريبية.
          </p>
        </div>
        <Link href="/admin/leads" className="admin-btn admin-btn--ghost admin-btn--sm">
          <Inbox className="size-3.5" aria-hidden />
          كل الاستفسارات
        </Link>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <span className="admin-stat__label">إجمالي الاستفسارات</span>
          <div className="admin-stat__value">{leadsTotal}</div>
          <span className="admin-stat__hint">
            {statusMap.new ? `${statusMap.new} جديد` : "لا استفسارات جديدة"}
          </span>
        </div>
        <div className="admin-stat">
          <span className="admin-stat__label">زيارات آخر 7 أيام</span>
          <div className="admin-stat__value">{events7}</div>
          <span className="admin-stat__hint">من {events30} زيارة مسجلة</span>
        </div>
        <div className="admin-stat">
          <span className="admin-stat__label">استفسارات تم الرد عليها</span>
          <div className="admin-stat__value">
            {(statusMap.replied ?? 0) + (statusMap.in_progress ?? 0)}
          </div>
          <span className="admin-stat__hint">
            {statusMap.closed ?? 0} مغلقة
          </span>
        </div>
        <div className="admin-stat">
          <span className="admin-stat__label">حالة البريد</span>
          <div className="admin-stat__value text-base! leading-relaxed!">
            {email.configured ? "مُفعّل" : "غير مُهيأ"}
          </div>
          <span className="admin-stat__hint">
            {email.configured
              ? `إشعارات إلى ${email.to}`
              : "أضف مزوّد بريد من الإعدادات"}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="admin-panel">
          <div className="flex items-center justify-between">
            <h2 className="admin-panel__title flex items-center gap-2">
              <Inbox className="size-4 text-gold" aria-hidden />
              أحدث الاستفسارات
            </h2>
            <Link
              href="/admin/leads"
              className="text-[12px] font-bold text-gold hover:underline"
            >
              عرض الكل
            </Link>
          </div>
          {recentLeads.length === 0 ? (
            <div className="admin-empty">
              <MousePointerClick className="size-8" aria-hidden />
              لا توجد استفسارات بعد. عند إرسال نموذج التواصل سيظهر هنا فورًا.
            </div>
          ) : (
            <div className="admin-tablewrap mt-3 border-0!">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>الاسم</th>
                    <th>الخدمة</th>
                    <th>الحالة</th>
                    <th>التاريخ</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td>
                        <Link
                          href={`/admin/leads/${lead.id}`}
                          className="font-bold hover:text-gold"
                        >
                          {lead.name}
                        </Link>
                      </td>
                      <td className="text-muted-foreground">{lead.serviceSlug ?? "—"}</td>
                      <td>
                        <span className={`admin-badge admin-badge--${lead.status}`}>
                          {STATUS_LABEL[lead.status] ?? lead.status}
                        </span>
                      </td>
                      <td className="text-muted-foreground" dir="ltr">
                        {new Date(lead.createdAt).toISOString().slice(0, 10)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="admin-panel">
          <h2 className="admin-panel__title flex items-center gap-2">
            <TrendingUp className="size-4 text-gold" aria-hidden />
            الصفحات الأكثر زيارة
          </h2>
          {topPages.length === 0 ? (
            <div className="admin-empty">
              <Users className="size-8" aria-hidden />
              التحليلات الخاصة (First-party) جاهزة وتسجّل الزيارات تلقائيًا —
              ستظهر البيانات هنا مع أول زيارة.
            </div>
          ) : (
            <ul className="mt-3 flex flex-col gap-2">
              {topPages.map((p) => (
                <li
                  key={p.path}
                  className="flex items-center justify-between gap-3 text-[13px]"
                >
                  <span dir="ltr" className="truncate">{p.path}</span>
                  <span className="admin-badge admin-badge--replied">
                    {p._count._all} زيارة
                  </span>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/admin/analytics"
            className="mt-4 inline-block text-[12px] font-bold text-gold hover:underline"
          >
            تقارير التحليلات الكاملة
          </Link>
        </section>
      </div>
    </div>
  );
}
