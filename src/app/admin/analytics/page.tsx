import { db } from "@/lib/db";
import { requirePage } from "@/lib/authz";
import { BarChart3, MonitorSmartphone } from "lucide-react";

const DEVICE_LABEL: Record<string, string> = {
  desktop: "كمبيوتر",
  mobile: "هاتف",
  tablet: "جهاز لوحي",
  unknown: "غير معروف",
};

export default async function AdminAnalyticsPage() {
  await requirePage("analytics.read");

  const since30 = new Date(Date.now() - 30 * 864e5);
  const [total, last30, topPages, referrers, devices] = await Promise.all([
    db.pageEvent.count(),
    db.pageEvent.count({ where: { createdAt: { gte: since30 } } }),
    db.pageEvent.groupBy({
      by: ["path"],
      _count: { _all: true },
      orderBy: { _count: { path: "desc" } },
      take: 10,
    }),
    db.pageEvent.groupBy({
      by: ["referrer"],
      _count: { _all: true },
      orderBy: { _count: { referrer: "desc" } },
      take: 6,
    }),
    db.pageEvent.groupBy({
      by: ["device"],
      _count: { _all: true },
      orderBy: { _count: { device: "desc" } },
    }),
  ]);

  const hasData = total > 0;
  const max = topPages[0]?._count._all ?? 1;

  return (
    <div dir="rtl">
      <div className="admin-bar">
        <div>
          <h1 className="admin-h1">التحليلات</h1>
          <p className="admin-sub">
            بيانات حقيقية من نظام القياس الأولي الخاص بالموقع (First-party) —
            لا ملفات تعريف خارجية ولا بيانات شخصية، ويحترم إشارة عدم التتبع.
          </p>
        </div>
      </div>

      {!hasData ? (
        <div className="admin-panel">
          <div className="admin-empty">
            <BarChart3 className="size-10" aria-hidden />
            <p className="font-bold text-foreground">لا تبيانات مسجلة بعد</p>
            <p className="max-w-md leading-7">
              نظام القياس مُفعّل ويبدأ التسجيل من لحظة نشر هذا الإصدار. عند
              أول زيارة ستظهر هنا التقارير تلقائيًا. لربط مزوّد تحليلات خارجي
              (مثل Google Analytics) أضف معرّفه من صفحة الإعدادات مستقبلًا.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="admin-stats">
            <div className="admin-stat">
              <span className="admin-stat__label">إجمالي الزيارات المسجلة</span>
              <div className="admin-stat__value">{total}</div>
              <span className="admin-stat__hint">منذ تفعيل القياس</span>
            </div>
            <div className="admin-stat">
              <span className="admin-stat__label">زيارات آخر 30 يومًا</span>
              <div className="admin-stat__value">{last30}</div>
              <span className="admin-stat__hint">
                {Math.round((last30 / Math.max(total, 1)) * 100)}% من الإجمالي
              </span>
            </div>
          </div>

          <section className="admin-panel mt-4">
            <h2 className="admin-panel__title">أكثر الصفحات زيارة</h2>
            <div className="mt-4 flex flex-col gap-3">
              {topPages.map((p) => (
                <div key={p.path} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-3 text-[13px]">
                    <span dir="ltr" className="truncate font-semibold">
                      {p.path}
                    </span>
                    <span className="text-muted-foreground">
                      {p._count._all} زيارة
                    </span>
                  </div>
                  <div
                    className="h-2 rounded-full"
                    style={{
                      background: "rgba(22,140,255,0.14)",
                    }}
                    role="presentation"
                  >
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${Math.max(3, (p._count._all / max) * 100)}%`,
                        background:
                          "linear-gradient(90deg, #20cfff, #168cff)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <section className="admin-panel">
              <h2 className="admin-panel__title">مصادر الزيارات</h2>
              <ul className="mt-3 flex flex-col gap-2">
                {referrers.map((r) => (
                  <li
                    key={r.referrer ?? "direct"}
                    className="flex items-center justify-between gap-3 text-[13px]"
                  >
                    <span dir="ltr" className="truncate">
                      {r.referrer || "مباشر / غير معروف"}
                    </span>
                    <span className="admin-badge admin-badge--replied">
                      {r._count._all}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="admin-panel">
              <h2 className="admin-panel__title flex items-center gap-2">
                <MonitorSmartphone className="size-4 text-gold" aria-hidden />
                الأجهزة
              </h2>
              <ul className="mt-3 flex flex-col gap-2">
                {devices.map((d) => (
                  <li
                    key={d.device}
                    className="flex items-center justify-between gap-3 text-[13px]"
                  >
                    <span>{DEVICE_LABEL[d.device] ?? d.device}</span>
                    <span className="admin-badge admin-badge--replied">
                      {d._count._all}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
