"use client";

import { useState } from "react";

/** Destructive-action guard: never fires without an explicit confirm
 *  (unified audit §10.5). Progressive-enhancement safe. */
export function DeleteConfirm({
  label,
  message,
  action,
  id,
}: {
  label: string;
  message: string;
  action: (formData: FormData) => Promise<void>;
  id: string;
}) {
  const [armed, setArmed] = useState(false);

  if (!armed) {
    return (
      <button
        type="button"
        className="admin-btn admin-btn--danger admin-btn--sm"
        onClick={() => setArmed(true)}
      >
        {label}
      </button>
    );
  }

  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <p className="text-[12px] font-semibold text-destructive">{message}</p>
      <div className="flex gap-2">
        <button type="submit" className="admin-btn admin-btn--danger admin-btn--sm">
          تأكيد الحذف
        </button>
        <button
          type="button"
          className="admin-btn admin-btn--ghost admin-btn--sm"
          onClick={() => setArmed(false)}
        >
          إلغاء
        </button>
      </div>
    </form>
  );
}
