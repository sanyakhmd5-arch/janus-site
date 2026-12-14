"use client";

import { useActionState } from "react";
import "./admin.css";

interface Props {
  isSetup: boolean;
  setupRequested?: boolean;
  error?: string;
  rateMin?: string;
  loggedOut?: string;
  loginAction: (formData: FormData) => Promise<void>;
  setupAction: (formData: FormData) => Promise<void>;
}

export function AdminLoginForm({
  isSetup,
  setupRequested,
  error,
  rateMin,
  loggedOut,
  loginAction,
  setupAction,
}: Props) {
  const [state, formAction, pending] = useActionState<
    string | null,
    FormData
  >(async (_prev, formData) => {
    /* redirect() inside the action propagates through useActionState;
       thrown validation errors surface as the state string. */
    try {
      if (isSetup) {
        await setupAction(formData);
      } else {
        await loginAction(formData);
      }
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

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {isSetup ? (
        <>
          <div>
            <h1 className="admin-h1 text-xl">إنشاء أول مدير</h1>
            <p className="admin-sub mt-1">
              لا يوجد أي مستخدم بعد. أنشئ حساب المدير الأول للوحة التحكم — هذه
              الشاشة تختفي بعد إنشاء الحساب ولا يمكن الوصول إليها مجددًا.
            </p>
          </div>
          <div className="admin-field">
            <label htmlFor="setup-name">الاسم</label>
            <input
              id="setup-name"
              name="name"
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
              className="admin-input"
              dir="rtl"
            />
          </div>
          <div className="admin-field">
            <label htmlFor="setup-email">البريد الإلكتروني</label>
            <input
              id="setup-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="admin-input"
              dir="ltr"
            />
          </div>
          <div className="admin-field">
            <label htmlFor="setup-password">كلمة المرور (8 أحرف على الأقل)</label>
            <input
              id="setup-password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className="admin-input"
              dir="ltr"
            />
          </div>
        </>
      ) : (
        <>
          <div>
            <h1 className="admin-h1 text-xl">تسجيل الدخول</h1>
            <p className="admin-sub mt-1">
              الدخول مخصص لمستخدمي لوحة التحكم المصرّح لهم فقط.
            </p>
          </div>
          {setupRequested && (
            <p className="admin-alert admin-alert--info">
              اكتمل الإعداد الأولي مسبقًا — سجّل الدخول بحسابك.
            </p>
          )}
          {loggedOut === "all" && (
            <p className="admin-alert admin-alert--info" role="status">
              تم تسجيل الخروج من جميع الأجهزة بنجاح.
            </p>
          )}
          {error === "rate" && (
            <p className="admin-alert" role="alert">
              محاولات كثيرة. أعد المحاولة بعد {rateMin ?? "15"} دقيقة.
            </p>
          )}
          {error === "locked" && (
            <p className="admin-alert" role="alert">
              تم قفل هذا الحساب مؤقتًا بعد محاولات دخول فاشلة متكررة. أعد
              المحاولة بعد {rateMin ?? "15"} دقيقة.
            </p>
          )}
          {error === "disabled" && (
            <p className="admin-alert" role="alert">
              هذا الحساب معطّل. تواصل مع مدير النظام.
            </p>
          )}
          {error === "1" && (
            <p className="admin-alert" role="alert">
              بيانات الدخول غير صحيحة.
            </p>
          )}
          <div className="admin-field">
            <label htmlFor="login-email">البريد الإلكتروني</label>
            <input
              id="login-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              className="admin-input"
              dir="ltr"
            />
          </div>
          <div className="admin-field">
            <label htmlFor="login-password">كلمة المرور</label>
            <input
              id="login-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="admin-input"
              dir="ltr"
            />
          </div>
        </>
      )}

      <button type="submit" disabled={pending} className="admin-btn mt-1">
        {pending
          ? "جارٍ التنفيذ…"
          : isSetup
            ? "إنشاء الحساب ودخول"
            : "دخول"}
      </button>
      {state && state !== "NEXT_REDIRECT" && (
        <p className="admin-alert" role="alert">
          {state === "INVALID_INPUT"
            ? "تحقّق من الحقول ثم أعد المحاولة."
            : "تعذّر تنفيذ الطلب. حاول مجددًا."}
        </p>
      )}
    </form>
  );
}
