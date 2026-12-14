import { db } from "@/lib/db";
import { can, requirePage } from "@/lib/authz";
import { updatePackage, updatePackageCategory } from "@/app/admin/actions";

const LEVEL_LABEL: Record<string, string> = {
  launch: "LAUNCH · انطلاق",
  growth: "GROWTH · نمو",
  scale: "SCALE · توسّع",
};

export default async function AdminPackagesPage() {
  const user = await requirePage("catalog.read");
  const readOnly = !can(user, "catalog.write");

  const [categories, packages] = await Promise.all([
    db.packageCategoryRecord.findMany({ orderBy: { sortOrder: "asc" } }),
    db.packageRecord.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  const byCategory = Object.groupBy(packages, (p) => p.categorySlug);

  return (
    <div dir="rtl">
      <div className="admin-bar">
        <div>
          <h1 className="admin-h1">الباقات</h1>
          <p className="admin-sub">
            ثماني فئات متخصصة × ثلاث مستويات لكل فئة (24 باقة) — كما هي في
            صفحة الباقات المعتمدة. الأسعار اختيارية وتبقى مخفية عن الزوار ما
            لم تُدخل قيمة معتمدة.
          </p>
        </div>
      </div>

      <div className="admin-panel">
        <p className="admin-note">
          لا توجد أسعار مُدخلة مسبقًا — نطاق الأسعار قرار مالك الموقع. عند
          إدخال سعر يظهر ضمن بطاقة الباقة في الصفحة العامة، وعند تركه فارغًا
          يبقى زر «اطلب عرض سعر» كما هو.
        </p>
      </div>

      {readOnly && (
        <div className="admin-alert admin-alert--info" role="status">
          دورك الحالي: مشاهدة فقط. التعديل متاح للمحررين ومدير النظام.
        </div>
      )}

      <div className="mt-4 flex flex-col gap-5">
        {categories.map((cat) => (
          <section key={cat.id} className="admin-panel">
            <form
              action={readOnly ? undefined : updatePackageCategory}
              className="flex flex-wrap items-center gap-4 border-b pb-4"
              style={{ borderColor: "var(--border)" }}
            >
              <fieldset disabled={readOnly} className="contents">
              <input type="hidden" name="id" value={cat.id} />
              <input type="hidden" name="sortOrder" value={cat.sortOrder} />
              <div className="admin-field flex-1 min-w-40">
                <label htmlFor={`cat-${cat.id}`}>الفئة (عربي)</label>
                <input
                  id={`cat-${cat.id}`}
                  name="nameAr"
                  defaultValue={cat.nameAr}
                  className="admin-input"
                  required
                />
              </div>
              <div className="admin-field flex-1 min-w-40">
                <label htmlFor={`catEn-${cat.id}`}>الفئة (إنجليزي)</label>
                <input
                  id={`catEn-${cat.id}`}
                  name="nameEn"
                  defaultValue={cat.nameEn}
                  className="admin-input"
                  dir="ltr"
                  required
                />
              </div>
              <label className="admin-check">
                <input type="checkbox" name="visible" defaultChecked={cat.visible} />
                <span className="text-[11.5px]">ظاهرة</span>
              </label>
              {!readOnly && (
                <button type="submit" className="admin-btn admin-btn--sm">
                  حفظ الفئة
                </button>
              )}
              </fieldset>
            </form>

            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
              {(byCategory[cat.slug] ?? []).map((pkg) => (
                <form
                  key={pkg.id}
                  action={readOnly ? undefined : updatePackage}
                  className="rounded-xl border p-3.5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <fieldset disabled={readOnly} className="contents">
                  <input type="hidden" name="id" value={pkg.id} />
                  <input type="hidden" name="sortOrder" value={pkg.sortOrder} />
                  <p className="mb-3 text-[11px] font-bold tracking-wide text-muted-foreground">
                    {LEVEL_LABEL[pkg.level] ?? pkg.level}
                  </p>
                  <div className="admin-field">
                    <label htmlFor={`pn-${pkg.id}`} className="sr-only">
                      اسم الباقة
                    </label>
                    <input
                      id={`pn-${pkg.id}`}
                      name="nameAr"
                      defaultValue={pkg.nameAr}
                      className="admin-input"
                      required
                      aria-label="اسم الباقة (عربي)"
                    />
                    <label htmlFor={`pne-${pkg.id}`} className="sr-only">
                      الاسم الإنجليزي
                    </label>
                    <input
                      id={`pne-${pkg.id}`}
                      name="nameEn"
                      defaultValue={pkg.nameEn}
                      className="admin-input"
                      dir="ltr"
                      aria-label="اسم الباقة (إنجليزي)"
                    />
                  </div>
                  <div className="admin-field mt-2">
                    <label htmlFor={`pp-${pkg.id}`}>السعر (اختياري)</label>
                    <input
                      id={`pp-${pkg.id}`}
                      name="price"
                      defaultValue={pkg.price ?? ""}
                      placeholder="فارغ = مخفي"
                      className="admin-input"
                      dir="ltr"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <label className="admin-check">
                      <input
                        type="checkbox"
                        name="visible"
                        defaultChecked={pkg.visible}
                      />
                      <span className="text-[11.5px]">ظاهرة</span>
                    </label>
                    {!readOnly && (
                      <button type="submit" className="admin-btn admin-btn--sm">
                        حفظ
                      </button>
                    )}
                  </div>
                  </fieldset>
                </form>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
