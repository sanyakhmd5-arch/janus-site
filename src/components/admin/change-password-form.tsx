"use client";

import { useActionState } from "react";

interface Props {
  error?: string;
  action: (formData: FormData) => Promise<void>;
}

const ERRORS: Record<string, string> = {
  WRONG_PASSWORD: "كلمة المرور الحالية غير صحيحة.",
  PASSWORD_MISMATCH: "كلمتا المرور الجديدتان غير متطابقتين.",
  PASSWORD_UNCHANGED: "كلمة المرور الجديدة مطابقة للحالية — اختر كلمة مختلفة.",
  INVALID: "تحقّق من الحقول: كلمة المرور الجديدة 8 أحرف على الأقل.",
};

export function ChangePasswordForm({ error, action }: Props) {
  const [state, formAction, pending] = useActionState<
    string | null,
    FormData
  >(async (_prev, formData) => {
    try {
      await action(formData);
      return null;
    } catch (e) {
      /* never swallow framework redirects */
      if (
        e &&
        typeof e === "object" &&
        "digest" in e &&
        String((e as { digest?: string }).digest).startsWith("NEXT_REDIRECT")
      ) {
        throw e;
      }
      return "REQUEST_FAILED";
    }
  }, null);

  const message =
    ERRORS[error ?? ""] ??
    (state && state !== "NEXT_REDIRECT" ? "تعذّر تنفيذ الطلب. حاول مجددًا." : null);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {message && (
        <p className="admin-alert" role="alert">
          {message}
        </p>
      )}

      <div className="admin-field">
        <label htmlFor="cp-current">كلمة المرور الحالية</label>
        <input
          id="cp-current"
          name="current"
          type="password"
          required
          autoComplete="current-password"
          className="admin-input"
          dir="ltr"
        />
      </div>

      <div className="admin-field">
        <label htmlFor="cp-next">كلمة المرور الجديدة (8 أحرف على الأقل)</label>
        <input
          id="cp-next"
          name="next"
          type="password"
          required
          minLength={8}
          maxLength={200}
          autoComplete="new-password"
          className="admin-input"
          dir="ltr"
        />
      </div>

      <div className="admin-field">
        <label htmlFor="cp-confirm">تأكيد كلمة المرور الجديدة</label>
        <input
          id="cp-confirm"
          name="confirm"
          type="password"
          required
          minLength={8}
          maxLength={200}
          autoComplete="new-password"
          className="admin-input"
          dir="ltr"
        />
      </div>

      <button type="submit" disabled={pending} className="admin-btn">
        {pending ? "جارٍ التغيير…" : "تغيير كلمة المرور"}
      </button>

      <p className="admin-note">
        بعد التغيير سيتم تسجيل الخروج من جميع الأجهزة الأخرى، وتبقى جلستك
        الحالية مفتوحة.
      </p>
    </form>
  );
}
