import { db } from "@/lib/db";
import { can, requirePage } from "@/lib/authz";
import { updateService } from "@/app/admin/actions";

export default async function AdminServicesPage() {
  const user = await requirePage("catalog.read");
  const readOnly = !can(user, "catalog.write");
  const services = await db.serviceRecord.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div dir="rtl">
      <div className="admin-bar">
        <div>
          <h1 className="admin-h1">الخدمات التسع</h1>
          <p className="admin-sub">
            الخدمات المسجلة في الموقع. التعديلات هنا تنعكس على صفحة الخدمات
            العامة — العناوين والوصف والترتيب والإظهار.
          </p>
        </div>
      </div>

      <div className="admin-panel">
        <p className="admin-note">
          القائمة مُهيّأة من خدمات الموقع التسع المعتمدة كما هي — لا خدمات
          مُخترعة. عند تعطيل خدمة تُخفى من صفحة الخدمات العامة فقط، وتبقى
          صفحتها التفصيلية وروابطها التقنية كما هي.
        </p>
      </div>

      {readOnly && (
        <div className="admin-alert admin-alert--info" role="status">
          دورك الحالي: مشاهدة فقط. التعديل متاح للمحررين ومدير النظام.
        </div>
      )}

      <div className="mt-4 flex flex-col gap-4">
        {services.map((s) => (
          <form
            key={s.id}
            action={readOnly ? undefined : updateService}
            className="admin-panel grid grid-cols-1 gap-4 lg:grid-cols-12"
          >
            <fieldset disabled={readOnly} className="contents">
            <input type="hidden" name="id" value={s.id} />
            <input type="hidden" name="sortOrder" value={s.sortOrder} />

            <div className="flex items-center gap-3 lg:col-span-3">
              <span className="font-display text-sm font-bold text-gold">
                {s.num}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-bold">{s.nameAr}</p>
                <p className="truncate text-[11.5px] text-muted-foreground" dir="ltr">
                  {s.slug}
                </p>
              </div>
            </div>

            <div className="admin-field lg:col-span-4">
              <label htmlFor={`name-${s.id}`}>الاسم (عربي)</label>
              <input
                id={`name-${s.id}`}
                name="nameAr"
                defaultValue={s.nameAr}
                className="admin-input"
                required
              />
              <label htmlFor={`nameEn-${s.id}`} className="sr-only">
                الاسم (إنجليزي)
              </label>
              <input
                id={`nameEn-${s.id}`}
                name="nameEn"
                defaultValue={s.nameEn}
                className="admin-input"
                dir="ltr"
                aria-label="الاسم الإنجليزي"
              />
            </div>

            <div className="admin-field lg:col-span-4">
              <label htmlFor={`tag-${s.id}`}>الوصف (عربي)</label>
              <input
                id={`tag-${s.id}`}
                name="taglineAr"
                defaultValue={s.taglineAr}
                className="admin-input"
              />
              <label htmlFor={`tagEn-${s.id}`} className="sr-only">
                الوصف (إنجليزي)
              </label>
              <input
                id={`tagEn-${s.id}`}
                name="taglineEn"
                defaultValue={s.taglineEn}
                className="admin-input"
                dir="ltr"
                aria-label="الوصف الإنجليزي"
              />
            </div>

            <div className="flex items-center justify-between gap-3 lg:col-span-1">
              <label className="admin-check">
                <input
                  type="checkbox"
                  name="visible"
                  defaultChecked={s.visible}
                />
                <span className="text-[11.5px]">ظاهرة</span>
              </label>
              <span
                className={`admin-badge ${s.visible ? "admin-badge--ok" : "admin-badge--off"}`}
              >
                {s.visible ? "ظاهرة" : "مخفية"}
              </span>
            </div>

            <div className="lg:col-span-12">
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
    </div>
  );
}
