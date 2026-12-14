import Link from "next/link";
import type { Lead, LeadEvent } from "@prisma/client";
import { DeleteConfirm } from "@/components/admin/delete-confirm";

/* ============================================================
   LeadPanel — the side detail panel of /admin/leads (Phase 1).

   Server component: every control is a plain progressive-enhancement
   <form action={serverAction}>. Rendered in the right column on
   desktop, full-width above the (hidden) list on mobile.
   ============================================================ */

interface LeadPanelProps {
  lead: Lead & { events: LeadEvent[] };
  backHref: string;
  canWrite: boolean;
  canDelete: boolean;
  actions: {
    updateLead: (formData: FormData) => Promise<void>;
    addLeadNote: (formData: FormData) => Promise<void>;
    logLeadReply: (formData: FormData) => Promise<void>;
    deleteLead: (formData: FormData) => Promise<void>;
    restoreLead: (formData: FormData) => Promise<void>;
  };
  statusLabels: Record<string, string>;
  sourceLabels: Record<string, string>;
  fmtDate: (d: Date) => string;
}

function waDigits(phone: string): string {
  return phone.replace(/[^\d]/g, "");
}

function parsePayload(raw: string | null): Record<string, unknown> {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export function LeadPanel({
  lead,
  backHref,
  canWrite,
  canDelete,
  actions,
  statusLabels,
  sourceLabels,
  fmtDate,
}: LeadPanelProps) {
  const deleted = lead.deletedAt !== null;
  const phoneDigits = lead.phone ? waDigits(lead.phone) : "";

  /* wa.me reply (spec §4): prefilled Arabic message, verified number
     of the SITE (the business WhatsApp), sent to the LEAD's phone. */
  const waText = encodeURIComponent(
    `مرحبًا ${lead.name}، معك فريق JANUS — بخصوص استفسارك المرسل عبر موقعنا.`,
  );
  const waLink = phoneDigits
    ? `https://wa.me/${phoneDigits}?text=${waText}`
    : null;
  const mailSubject = encodeURIComponent("JANUS — بخصوص استفسارك");
  const mailBody = encodeURIComponent(
    `مرحبًا ${lead.name}،\n\nشكرًا لتواصلك مع JANUS. بخصوص استفسارك:\n\n`,
  );
  const mailLink = `mailto:${lead.email}?subject=${mailSubject}&body=${mailBody}`;

  const utmBits = [
    lead.utmSource && `المصدر: ${lead.utmSource}`,
    lead.utmMedium && `الوسيط: ${lead.utmMedium}`,
    lead.utmCampaign && `الحملة: ${lead.utmCampaign}`,
  ].filter(Boolean) as string[];

  return (
    <aside className="admin-leadpanel" dir="rtl" aria-label="تفاصيل الاستفسار">
      {/* ── identity ── */}
      <section className="admin-panel">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="admin-panel__title">{lead.name}</h2>
            <p className="text-[12px] text-muted-foreground">
              استُلم <span dir="ltr">{fmtDate(lead.createdAt)}</span>
              {lead.company ? ` — ${lead.company}` : ""}
            </p>
          </div>
          <Link
            href={backHref}
            className="admin-btn admin-btn--ghost admin-btn--sm"
            aria-label="إغلاق لوحة التفاصيل والعودة للقائمة"
          >
            إغلاق
          </Link>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className={`admin-badge admin-badge--${lead.status}`}>
            {statusLabels[lead.status] ?? lead.status}
          </span>
          <span className="admin-badge admin-badge--ok">
            {sourceLabels[lead.source] ?? lead.source}
          </span>
          {lead.lang === "en" && (
            <span className="admin-badge admin-badge--closed">English</span>
          )}
        </div>

        <dl className="admin-kv mt-4">
          <dt>البريد</dt>
          <dd dir="ltr">
            <a href={mailLink} className="hover:text-gold">
              {lead.email}
            </a>
          </dd>
          {lead.phone && (
            <>
              <dt>الهاتف</dt>
              <dd dir="ltr">{lead.phone}</dd>
            </>
          )}
          <dt>الخدمة</dt>
          <dd dir="ltr">{lead.serviceSlug ?? "—"}</dd>
          {lead.packageLabel && (
            <>
              <dt>الباقة</dt>
              <dd dir="ltr">{lead.packageLabel}</dd>
            </>
          )}
          {lead.pageUrl && (
            <>
              <dt>صفحة الإرسال</dt>
              <dd dir="ltr" className="text-[12px]">{lead.pageUrl}</dd>
            </>
          )}
          {utmBits.length > 0 && (
            <>
              <dt>UTM</dt>
              <dd dir="rtl" className="text-[12px]">{utmBits.join(" · ")}</dd>
            </>
          )}
        </dl>

        <div className="mt-4 border-t pt-3" style={{ borderColor: "var(--border)" }}>
          <p className="mb-2 text-[12px] font-bold text-muted-foreground">
            نص الرسالة الأصلي (محفوظ كما ورد):
          </p>
          <p className="whitespace-pre-wrap text-[13.5px] leading-8">
            {lead.message}
          </p>
        </div>
      </section>

      {deleted && (
        <div className="admin-leadpanel__deleted" role="status">
          هذا الاستفسار في سلة المحذوفة (حُذف{" "}
          <span dir="ltr">{fmtDate(lead.deletedAt ?? lead.createdAt)}</span>) — يمكن استعادته من
          الأسفل.
        </div>
      )}

      {/* ── reply channels (spec §4: wa.me reply) ── */}
      <section className="admin-panel">
        <h3 className="admin-panel__title">الرد على العميل</h3>
        <div className="admin-leadpanel__actions mt-3">
          {waLink ? (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-btn admin-btn--sm"
            >
              الرد عبر واتساب (wa.me)
            </a>
          ) : (
            <span className="admin-note">لا يوجد رقم هاتف للرد عبر واتساب.</span>
          )}
          <a href={mailLink} className="admin-btn admin-btn--ghost admin-btn--sm">
            الرد عبر البريد
          </a>
        </div>
        {canWrite && !deleted && (
          <div className="admin-leadpanel__actions mt-3 border-t pt-3" style={{ borderColor: "var(--border)" }}>
            <span className="text-[12px] font-bold text-muted-foreground">
              تسجيل الرد في السجل:
            </span>
            <form action={actions.logLeadReply}>
              <input type="hidden" name="id" value={lead.id} />
              <input type="hidden" name="channel" value="whatsapp" />
              <button type="submit" className="admin-btn admin-btn--ghost admin-btn--sm">
                سجّل: رد واتساب
              </button>
            </form>
            <form action={actions.logLeadReply}>
              <input type="hidden" name="id" value={lead.id} />
              <input type="hidden" name="channel" value="email" />
              <button type="submit" className="admin-btn admin-btn--ghost admin-btn--sm">
                سجّل: رد بريد
              </button>
            </form>
          </div>
        )}
      </section>

      {/* ── management ── */}
      {canWrite && !deleted ? (
        <section className="admin-panel">
          <h3 className="admin-panel__title">إدارة الاستفسار</h3>
          <form action={actions.updateLead} className="mt-3 flex flex-col gap-4">
            <input type="hidden" name="id" value={lead.id} />
            <div className="admin-field">
              <label htmlFor="lead-status">الحالة</label>
              <select
                id="lead-status"
                name="status"
                defaultValue={lead.status}
                className="admin-select"
              >
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="admin-field">
              <label htmlFor="lead-notes">ملاحظات داخلية (لا تظهر للعميل)</label>
              <textarea
                id="lead-notes"
                name="notes"
                defaultValue={lead.internalNotes ?? ""}
                className="admin-textarea"
                placeholder="ملاحظات الفريق، آخر تواصل، الاتفاقيات…"
              />
            </div>
            <button type="submit" className="admin-btn">
              حفظ التغييرات
            </button>
          </form>

          <form
            action={actions.addLeadNote}
            className="mt-4 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            <input type="hidden" name="id" value={lead.id} />
            <div className="admin-field">
              <label htmlFor="lead-quicknote">إضافة ملاحظة سريعة للسجل الزمني</label>
              <textarea
                id="lead-quicknote"
                name="note"
                className="admin-textarea"
                required
                minLength={1}
                placeholder="مثال: تواصلت هاتفيًا، يفضل الاجتماع صباحًا…"
              />
            </div>
            <button type="submit" className="admin-btn admin-btn--ghost admin-btn--sm mt-2">
              إضافة الملاحظة
            </button>
          </form>
        </section>
      ) : (
        !deleted && (
          <section className="admin-panel">
            <p className="admin-note">
              دورك الحالي مشاهدة فقط — تغيير الحالة والملاحظات والردود متاحة
              للمحررين ومدير النظام.
            </p>
            {lead.internalNotes && (
              <div className="mt-3 border-t pt-3" style={{ borderColor: "var(--border)" }}>
                <p className="mb-2 text-[12px] font-bold text-muted-foreground">
                  الملاحظات الداخلية:
                </p>
                <p className="whitespace-pre-wrap text-[13px] leading-7">
                  {lead.internalNotes}
                </p>
              </div>
            )}
          </section>
        )
      )}

      {/* ── timeline (lead_events) ── */}
      <section className="admin-panel">
        <h3 className="admin-panel__title">السجل الزمني</h3>
        {lead.events.length === 0 ? (
          <p className="admin-note mt-2">
            لا توجد أحداث بعد — تغييرات الحالة والملاحظات والردود المسجلة
            ستظهر هنا بالتسلسل.
          </p>
        ) : (
          <ol className="admin-timeline mt-3">
            {lead.events.map((ev) => {
              const p = parsePayload(ev.payload);
              return (
                <li key={ev.id}>
                  <span className="admin-timeline__time" dir="ltr">
                    {fmtDate(ev.createdAt)}
                    {typeof p.by === "string" ? ` · ${p.by}` : ""}
                  </span>
                  <span className="admin-timeline__text">
                    {ev.type === "status_change" ? (
                      <>
                        تغيير الحالة: من «{statusLabels[String(p.from)] ?? String(p.from)}» إلى «{statusLabels[String(p.to)] ?? String(p.to)}»
                      </>
                    ) : ev.type === "reply" ? (
                      <>
                        تم الرد عبر {p.channel === "email" ? "البريد" : "واتساب"}
                        {p.target ? (
                          <>
                            {" "}إلى <span dir="ltr">{String(p.target)}</span>
                          </>
                        ) : null}
                      </>
                    ) : (
                      String(p.text ?? "ملاحظة")
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {/* ── delete / restore ── */}
      {canDelete && (
        <section className="admin-panel">
          {deleted ? (
            <form action={actions.restoreLead}>
              <input type="hidden" name="id" value={lead.id} />
              <button type="submit" className="admin-btn admin-btn--sm">
                استعادة الاستفسار
              </button>
              <p className="admin-note mt-2">
                سيعود الاستفسار إلى القائمة الرئيسية بكل بياناته وسجله الزمني.
              </p>
            </form>
          ) : (
            <DeleteConfirm
              label="حذف الاستفسار (إلى السلة)"
              message="سيُنقل هذا الاستفسار إلى سلة المحذوفة ويمكن استعادته لاحقًا."
              action={actions.deleteLead}
              id={lead.id}
            />
          )}
        </section>
      )}
    </aside>
  );
}
