import { db } from "@/lib/db";
import { requirePage, ROLE_LABELS } from "@/lib/authz";
import { getEmailStatus, DEFAULT_WHATSAPP, getSetting } from "@/lib/admin-data";
import { createUser, deleteUser, saveSettings, updateUserRole } from "@/app/admin/actions";
import { DeleteConfirm } from "@/components/admin/delete-confirm";

export default async function AdminSettingsPage() {
  const user = await requirePage("settings.manage");

  const [whatsapp, emailTo, emailStatus, users] = await Promise.all([
    getSetting("contact:whatsapp"),
    getSetting("email:notify_to"),
    getEmailStatus(),
    db.user.findMany({ orderBy: { createdAt: "asc" } }),
  ]);

  const isAdmin = user.role === "admin";

  return (
    <div dir="rtl">
      <div className="admin-bar">
        <div>
          <h1 className="admin-h1">الإعدادات</h1>
          <p className="admin-sub">
            معلومات التواصل العامة، وجهة إشعارات البريد، والمستخدمون
            والأدوار — هذه الصفحة متاحة لمدير النظام فقط.
          </p>
        </div>
      </div>

      <section className="admin-panel">
        <h2 className="admin-panel__title">معلومات التواصل</h2>
        <form action={saveSettings} className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="admin-field">
            <label htmlFor="whatsapp">
              رقم واتساب العام (يظهر في صفحة التواصل)
            </label>
            <input
              id="whatsapp"
              name="contact:whatsapp"
              defaultValue={whatsapp ?? DEFAULT_WHATSAPP}
              className="admin-input"
              dir="ltr"
              placeholder="201284539192"
              pattern="[0-9+ ]{10,20}"
            />
            <p className="admin-note">
              الرقم الحالي المعتمد: <span dir="ltr">{DEFAULT_WHATSAPP}</span> —
              يُستخدم إن لم يُدخل بديل.
            </p>
          </div>
          <div className="admin-field">
            <label htmlFor="emailTo">بريد استلام إشعارات الاستفسارات</label>
            <input
              id="emailTo"
              name="email:notify_to"
              defaultValue={emailTo ?? ""}
              className="admin-input"
              dir="ltr"
              type="email"
              placeholder="owner@janus.example"
            />
            <p className="admin-note">
              {emailStatus.configured
                ? `الإشعارات مُفعّلة إلى ${emailStatus.to}.`
                : "إشعارات البريد غير مُفعّلة بعد: يجب إضافة بيانات مزوّد SMTP في متغيرات البيئة (EMAIL_HOST وغيرها) لتفعيل الإرسال. حتى ذلك الحين تُسجَّل الاستفسارات في قاعدة البيانات فقط."}
            </p>
          </div>
          <div className="lg:col-span-2">
            <button type="submit" className="admin-btn">
              حفظ الإعدادات
            </button>
          </div>
        </form>
      </section>

      <section className="admin-panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="admin-panel__title">المستخدمون والأدوار</h2>
          {isAdmin && (
            <span className="admin-badge admin-badge--ok">
              {users.length} مستخدم
            </span>
          )}
        </div>

        <div className="admin-tablewrap mt-3">
          <table className="admin-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>البريد</th>
                <th>الدور</th>
                <th>أُنشئ</th>
                {isAdmin && <th>إجراءات</th>}
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="font-bold">
                    {u.name}
                    {u.id === user.id && (
                      <span className="ms-2 text-[11px] text-muted-foreground">
                        (أنت)
                      </span>
                    )}
                  </td>
                  <td dir="ltr" className="text-muted-foreground">
                    {u.email}
                  </td>
                  <td>
                    <span
                      className={`admin-badge ${u.role === "admin" ? "admin-badge--new" : u.role === "viewer" ? "admin-badge--closed" : "admin-badge--replied"}`}
                    >
                      {ROLE_LABELS[u.role as keyof typeof ROLE_LABELS] ?? u.role}
                    </span>
                  </td>
                  <td dir="ltr" className="text-muted-foreground">
                    {u.createdAt.toISOString().slice(0, 10)}
                  </td>
                  {isAdmin && (
                    <td>
                      <div className="flex flex-wrap items-center gap-2">
                        {u.id !== user.id && (
                          <form action={updateUserRole} className="flex items-center gap-2">
                            <input type="hidden" name="id" value={u.id} />
                            <label htmlFor={`role-${u.id}`} className="sr-only">
                              دور {u.name}
                            </label>
                            <select
                              id={`role-${u.id}`}
                              name="role"
                              defaultValue={u.role}
                              className="admin-select w-auto"
                              aria-label={`دور المستخدم ${u.name}`}
                            >
                              <option value="viewer">مشاهد</option>
                              <option value="editor">محرر</option>
                              <option value="admin">مدير النظام</option>
                            </select>
                            <button
                              type="submit"
                              className="admin-btn admin-btn--ghost admin-btn--sm"
                            >
                              تحديث الدور
                            </button>
                          </form>
                        )}
                        {u.id !== user.id && (
                          <DeleteConfirm
                            label="تعطيل"
                            message={`تعطيل المستخدم ${u.name}؟ سيفقد وصوله فورًا حتى لو كانت لديه جلسة مفتوحة.`}
                            action={deleteUser}
                            id={u.id}
                          />
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isAdmin ? (
          <form action={createUser} className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-4">
            <div className="admin-field">
              <label htmlFor="nu-name">الاسم</label>
              <input
                id="nu-name"
                name="name"
                required
                minLength={2}
                className="admin-input"
              />
            </div>
            <div className="admin-field">
              <label htmlFor="nu-email">البريد</label>
              <input
                id="nu-email"
                name="email"
                type="email"
                required
                className="admin-input"
                dir="ltr"
              />
            </div>
            <div className="admin-field">
              <label htmlFor="nu-pass">كلمة المرور (8+)</label>
              <input
                id="nu-pass"
                name="password"
                type="password"
                required
                minLength={8}
                className="admin-input"
                dir="ltr"
              />
            </div>
            <div className="admin-field">
              <label htmlFor="nu-role">الدور</label>
              <select id="nu-role" name="role" className="admin-select">
                <option value="viewer">مشاهد (قراءة فقط)</option>
                <option value="editor">محرر</option>
                <option value="admin">مدير النظام</option>
              </select>
              <p className="admin-note">
                المستخدم الجديد سيُطلب منه تغيير كلمة المرور عند أول دخول.
              </p>
            </div>
            <div className="lg:col-span-4">
              <button type="submit" className="admin-btn admin-btn--sm">
                إضافة مستخدم
              </button>
            </div>
          </form>
        ) : (
          <p className="admin-note mt-3">
            إدارة المستخدمين متاحة لمدير النظام فقط — ودورك الحالي مدير النظام.
          </p>
        )}
      </section>

      <section className="admin-panel">
        <h2 className="admin-panel__title">ملاحظات أمنية</h2>
        <ul className="admin-note mt-2 flex list-disc flex-col gap-1 ps-5">
          <li>كلمات المرور مخزنة بتشفير bcrypt بمعامل تعقيد 12 — لا تُخزَّن ولا تُعرض أبدًا.</li>
          <li>الجلسات مخزنة كبصمة SHA-256 فقط في قاعدة البيانات، مع كوكي HTTP-only مدته 12 ساعة — وتسجيل الخروج من كل الأجهزة متاح.</li>
          <li>تسجيل الدخول محدود بـ 5 محاولات فاشلة لكل بريد/IP خلال 15 دقيقة، ثم يُقفل الحساب 15 دقيقة (قفل محفوظ في قاعدة البيانات).</li>
          <li>عناوين IP تُخزَّن كبصمة مملّحة (salted hash) — لا عنوان خام.</li>
          <li>كل إجراء إداري يُسجَّل في سجل التدقيق مع الفروقات دون أي بيانات سرية.</li>
          <li>الأدوار تُفحص على الخادم في كل صفحة وإجراء وواجهة برمجية — لا يمكن تجاوزها من المتصفح.</li>
        </ul>
      </section>
    </div>
  );
}
