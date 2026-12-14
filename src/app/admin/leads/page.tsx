import Link from "next/link";
import { db } from "@/lib/db";
import { can, requirePage } from "@/lib/authz";
import { SERVICE_OPTIONS } from "@/lib/site";
import {
  addLeadNote,
  deleteLead,
  logLeadReply,
  restoreLead,
  updateLead,
} from "@/app/admin/actions";
import { DeleteConfirm } from "@/components/admin/delete-confirm";
import { LeadPanel } from "@/components/admin/lead-panel";

/* ============================================================
   /admin/leads — the leads workspace (Phase 1, spec §4).

   Filters + search + pagination on the left; the selected lead
   opens in a server-rendered side panel (?selected=<id>) — works
   without JS, deep-linkable, and collapses to a full-width view on
   mobile. Soft-deleted leads live in the trash view (?view=trash)
   where they can be restored.
   ============================================================ */

const STATUS_LABEL: Record<string, string> = {
  new: "جديد",
  in_progress: "متابعة",
  replied: "تم الرد",
  closed: "مغلق",
};
const SOURCE_LABEL: Record<string, string> = {
  contact_form: "نموذج التواصل",
  package_button: "زر باقة",
  whatsapp: "واتساب",
};

const STATUSES = ["new", "in_progress", "replied", "closed"] as const;
const PAGE_SIZE = 15;

function fmtDate(d: Date): string {
  return new Date(d).toISOString().slice(0, 16).replace("T", " ");
}

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<{
    status?: string;
    q?: string;
    page?: string;
    sort?: string;
    view?: string;
    selected?: string;
  }>;
}) {
  const user = await requirePage("leads.read");
  const canWrite = can(user, "leads.write");
  const sp = await searchParams;

  const trash = sp.view === "trash";
  const status = STATUSES.includes(sp.status as (typeof STATUSES)[number])
    ? sp.status
    : undefined;
  const q = (sp.q ?? "").trim();
  const page = Math.max(1, Number(sp.page ?? 1) || 1);
  const sort = sp.sort === "oldest" ? "asc" : "desc";
  const selectedId = (sp.selected ?? "").trim() || null;

  /* Trash shows only deleted rows; the normal view hides them. */
  const where = {
    deletedAt: trash ? { not: null } : null,
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q } },
            { email: { contains: q } },
            { company: { contains: q } },
            { message: { contains: q } },
          ],
        }
      : {}),
  };

  const [total, leads, selected, trashCount] = await Promise.all([
    db.lead.count({ where }),
    db.lead.findMany({
      where,
      orderBy: { createdAt: sort },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    /* The side panel — only leads matching the current trash state
       can be selected (no peeking at deleted rows from the main view). */
    selectedId
      ? db.lead.findUnique({
          where: { id: selectedId },
          include: { events: { orderBy: { createdAt: "desc" }, take: 30 } },
        })
      : null,
    db.lead.count({ where: { deletedAt: { not: null } } }),
  ]);

  /* A selected lead from the wrong view (e.g. just deleted) is dropped. */
  const panel =
    selected && (selected.deletedAt !== null) === trash ? selected : null;

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const qs = (over: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    const merged = {
      status,
      q: q || undefined,
      sort: sp.sort,
      view: trash ? "trash" : undefined,
      ...over,
    };
    for (const [k, v] of Object.entries(merged)) {
      if (v) params.set(k, v);
    }
    const s = params.toString();
    return s ? `/admin/leads?${s}` : "/admin/leads";
  };
  const selectHref = (id: string) => qs({ selected: id });

  return (
    <div dir="rtl">
      <div className="admin-bar">
        <div>
          <h1 className="admin-h1">
            {trash ? "سلة الاستفسارات المحذوفة" : "الاستفسارات والعملاء المحتملون"}
          </h1>
          <p className="admin-sub">
            {trash
              ? `استفسارات محذوفة يمكن استعادتها — ${total} استفسار.`
              : `رسائل نموذج التواصل واستفسارات الباقات — ${total} استفسار.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={trash ? "/admin/leads" : "/admin/leads?view=trash"}
            className="admin-btn admin-btn--ghost admin-btn--sm"
          >
            {trash ? "عودة للاستفسارات" : `المحذوفة${trashCount ? ` (${trashCount})` : ""}`}
          </Link>
          {can(user, "leads.export") && (
            <a
              href={`/api/admin/leads/export${status ? `?status=${status}` : ""}${trash ? `${status ? "&" : "?"}view=trash` : ""}`}
              className="admin-btn admin-btn--ghost admin-btn--sm"
            >
              تصدير CSV
            </a>
          )}
        </div>
      </div>

      <div className="admin-leads">
        {/* ── list column ── */}
        <div className={panel ? "admin-leads__list--hidden-mobile" : undefined}>
          <form className="admin-filters" method="get" action="/admin/leads">
            {trash && <input type="hidden" name="view" value="trash" />}
            <select
              name="status"
              defaultValue={status ?? ""}
              className="admin-select w-auto"
              aria-label="تصفية بالحالة"
            >
              <option value="">كل الحالات</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABEL[s]}
                </option>
              ))}
            </select>
            <select
              name="sort"
              defaultValue={sp.sort ?? "newest"}
              className="admin-select w-auto"
              aria-label="الترتيب"
            >
              <option value="newest">الأحدث أولًا</option>
              <option value="oldest">الأقدم أولًا</option>
            </select>
            <input
              name="q"
              defaultValue={q}
              placeholder="بحث بالاسم أو البريد أو التفاصيل…"
              className="admin-input w-full sm:w-72"
              aria-label="بحث"
            />
            <button type="submit" className="admin-btn admin-btn--sm">
              تطبيق
            </button>
            {(status || q || sp.sort) && (
              <Link
                href={trash ? "/admin/leads?view=trash" : "/admin/leads"}
                className="text-[12px] font-bold text-muted-foreground hover:text-gold"
              >
                مسح الفلاتر
              </Link>
            )}
          </form>

          {leads.length === 0 ? (
            <div className="admin-panel">
              <div className="admin-empty">
                {trash
                  ? "سلة المحذوفة فارغة — الاستفسارات المحذوفة تظهر هنا ويمكن استعادتها."
                  : "لا توجد استفسارات مطابقة. عند وصول أول استفسار سيظهر هنا مع مصدره وتاريخه."}
              </div>
            </div>
          ) : (
            <div className="admin-tablewrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>الاسم</th>
                    <th>البريد</th>
                    <th>الخدمة</th>
                    <th>المصدر</th>
                    <th>الحالة</th>
                    <th>التاريخ</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr
                      key={lead.id}
                      className={lead.id === panel?.id ? "admin-row--selected" : undefined}
                    >
                      <td className="font-bold">
                        <Link href={selectHref(lead.id)} className="hover:text-gold">
                          {lead.name}
                        </Link>
                        {lead.company && (
                          <span className="block text-[11px] font-normal text-muted-foreground">
                            {lead.company}
                          </span>
                        )}
                      </td>
                      <td dir="ltr" className="text-muted-foreground">{lead.email}</td>
                      <td className="text-muted-foreground">
                        <span dir="ltr">
                          {(SERVICE_OPTIONS as readonly string[]).includes(
                            lead.serviceSlug ?? "",
                          )
                            ? lead.serviceSlug
                            : "other"}
                        </span>
                      </td>
                      <td className="text-muted-foreground">
                        {SOURCE_LABEL[lead.source] ?? lead.source}
                        {lead.packageLabel && (
                          <span className="block text-[11px] font-normal text-muted-foreground">
                            <span dir="ltr">{lead.packageLabel}</span>
                          </span>
                        )}
                      </td>
                      <td>
                        <span className={`admin-badge admin-badge--${lead.status}`}>
                          {STATUS_LABEL[lead.status] ?? lead.status}
                        </span>
                      </td>
                      <td dir="ltr" className="text-muted-foreground">
                        {fmtDate(lead.createdAt)}
                      </td>
                      <td>
                        <Link
                          href={selectHref(lead.id)}
                          className="admin-btn admin-btn--ghost admin-btn--sm"
                        >
                          {trash ? "عرض" : "فتح"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {pages > 1 && (
            <nav
              className="mt-4 flex items-center justify-center gap-2"
              aria-label="تصفّح الصفحات"
            >
              {page > 1 && (
                <Link href={qs({ page: String(page - 1) })} className="admin-btn admin-btn--ghost admin-btn--sm">
                  السابق
                </Link>
              )}
              <span className="text-[12.5px] text-muted-foreground">
                صفحة {page} من {pages}
              </span>
              {page < pages && (
                <Link href={qs({ page: String(page + 1) })} className="admin-btn admin-btn--ghost admin-btn--sm">
                  التالي
                </Link>
              )}
            </nav>
          )}
        </div>

        {/* ── side detail panel ── */}
        {panel && (
          <LeadPanel
            lead={panel}
            backHref={qs({ selected: undefined, page: sp.page })}
            canWrite={canWrite}
            canDelete={can(user, "leads.delete")}
            actions={{
              updateLead,
              addLeadNote,
              logLeadReply,
              deleteLead,
              restoreLead,
            }}
            statusLabels={STATUS_LABEL}
            sourceLabels={SOURCE_LABEL}
            fmtDate={fmtDate}
          />
        )}
      </div>
    </div>
  );
}
