import { db } from "@/lib/db";
import { can, requirePage } from "@/lib/authz";
import { deleteContent, saveContent } from "@/app/admin/actions";
import { SEO_PAGE } from "@/data/services/seo-page";
import { MAD_PAGE } from "@/data/services/mobile-app-page";

/* Editable video IDs — the exact two sections of the site (unified
   audit §9.5). Empty value = fall back to the approved default. */
const VIDEO_ITEMS = [
  {
    key: "video:story",
    page: "/about/story",
    label: "فيديو القصة — شاهد قصتنا",
    fallback: "NvF6ruMnntQ",
  },
  {
    key: "video:seo",
    page: "/services/seo",
    label: "فيديو خدمة SEO — شاهد الفيديو",
    fallback: "4Pl_GxB89ac",
  },
];

/* FAQ sources already approved on the site (read-only reference +
   override capability). */
const FAQ_SOURCES = [
  { key: "faq:seo", label: "أسئلة خدمة SEO", items: SEO_PAGE.faq.items },
  { key: "faq:mad", label: "أسئلة تطوير التطبيقات", items: MAD_PAGE.faq },
];

export default async function AdminContentPage() {
  const user = await requirePage("content.read");
  const readOnly = !can(user, "content.write");

  const overrides = await db.contentItem.findMany();
  const overrideMap = Object.fromEntries(overrides.map((o) => [o.key, o.value]));

  return (
    <div dir="rtl">
      <div className="admin-bar">
        <div>
          <h1 className="admin-h1">المحتوى</h1>
          <p className="admin-sub">
            معرّفات الفيديوهات والأسئلة الشائعة وأصول الصفحات. القيم الفارغة
            تعني استخدام النص المعتمد الحالي كما هو — لا يُخزَّن أي تعديل حتى
            يحفظه محرر مصرّح له.
          </p>
        </div>
      </div>

      {readOnly && (
        <div className="admin-alert admin-alert--info" role="status">
          دورك الحالي: مشاهدة فقط. التعديل متاح للمحررين ومدير النظام.
        </div>
      )}

      <section className="admin-panel">
        <h2 className="admin-panel__title">الفيديوهات</h2>
        <p className="admin-note">
          كل فيديو يُحمَّل عند النقر فقط (click-to-load) عبر نطاق
          youtube-nocookie — تغيير المعرّف هنا ينعكس على الصفحة العامة مباشرة
          دون إعادة نشر.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {VIDEO_ITEMS.map((v) => {
            const value = overrideMap[v.key] ?? "";
            return (
              <form
                key={v.key}
                action={readOnly ? undefined : saveContent}
                className="flex flex-col gap-3 rounded-xl border p-4"
                style={{ borderColor: "var(--border)" }}
              >
                <fieldset disabled={readOnly} className="contents">
                <input type="hidden" name="key" value={v.key} />
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-bold">{v.label}</p>
                  <span className="admin-badge admin-badge--replied" dir="ltr">
                    {v.page}
                  </span>
                </div>
                <div className="admin-field">
                  <label htmlFor={v.key}>
                    معرّف الفيديو (الحالي المعتمد: {v.fallback})
                  </label>
                  <input
                    id={v.key}
                    name="value"
                    defaultValue={value}
                    placeholder={v.fallback}
                    className="admin-input"
                    dir="ltr"
                    pattern="[A-Za-z0-9_-]{6,20}"
                  />
                </div>
                <div className="flex items-center gap-2">
                  {!readOnly && (
                    <button type="submit" className="admin-btn admin-btn--sm">
                      حفظ
                    </button>
                  )}
                  {value && (
                    <span className="admin-badge admin-badge--ok">
                      تجاوز مُفعّل
                    </span>
                  )}
                </div>
                {value && (
                  <p className="text-[11.5px] text-muted-foreground">
                    القيمة المحفوظة: <span dir="ltr">{value}</span>
                  </p>
                )}
                </fieldset>
              </form>
            );
          })}
        </div>
      </section>

      <section className="admin-panel">
        <h2 className="admin-panel__title">الأسئلة الشائعة</h2>
        <p className="admin-note">
          الأسئلة المعتمدة الحالية معروضة أدناه للمرجعة. تعديل سؤال يُخزَّن
          كتجاوز يظهر في صفحة الخدمة بدلًا من النص الأصلي — مع بقاء النص
          الأصلي محفوظًا في الشيفرة كمرجع.
        </p>
        <div className="mt-4 flex flex-col gap-4">
          {FAQ_SOURCES.map((src) => (
            <div
              key={src.key}
              className="rounded-xl border p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <p className="mb-3 text-[13px] font-bold">{src.label}</p>
              <div className="flex flex-col gap-3">
                {src.items.map((item, i) => {
                  const key = `${src.key}:${i}`;
                  const value = overrideMap[key] ?? "";
                  return (
                    <form
                      key={key}
                      action={readOnly ? undefined : saveContent}
                      className="flex flex-col gap-2 border-b pb-3 last:border-b-0"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <fieldset disabled={readOnly} className="contents">
                      <input type="hidden" name="key" value={key} />
                      <p className="text-[12.5px] font-semibold text-muted-foreground">
                        {item.q.ar}
                      </p>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          name="value"
                          defaultValue={value}
                          placeholder={item.a.ar.slice(0, 60) + "…"}
                          className="admin-input flex-1"
                          aria-label={`الجواب البديل للسؤال: ${item.q.ar}`}
                        />
                        {!readOnly && (
                          <button
                            type="submit"
                            className="admin-btn admin-btn--sm self-start"
                          >
                            حفظ الجواب
                          </button>
                        )}
                      </div>
                      </fieldset>
                    </form>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="admin-panel">
        <h2 className="admin-panel__title">كل تجاوزات المحتوى المخزنة</h2>
        {overrides.length === 0 ? (
          <div className="admin-empty">
            لا توجد تجاوزات محفوظة — الموقع يعمل بالنصوص المعتمدة الأصلية.
          </div>
        ) : (
          <div className="mt-3 flex flex-col gap-2">
            {overrides.map((o) => (
              <div
                key={o.key}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="min-w-0">
                  <p className="text-[12.5px] font-bold" dir="ltr">
                    {o.key}
                  </p>
                  <p className="truncate text-[12px] text-muted-foreground" dir="ltr">
                    {o.value}
                  </p>
                </div>
                <form action={readOnly ? undefined : deleteContent}>
                  <input type="hidden" name="key" value={o.key} />
                  {!readOnly && (
                    <button
                      type="submit"
                      className="admin-btn admin-btn--danger admin-btn--sm"
                    >
                      حذف التجاوز
                    </button>
                  )}
                </form>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
