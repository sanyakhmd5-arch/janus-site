import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Noto_Kufi_Arabic } from "next/font/google";
import { db } from "@/lib/db";
import { getAdminUser } from "@/lib/auth";
import { ensureSeed } from "@/lib/admin-data";
import { AdminShell } from "@/components/admin/shell";
/* Dashboard styles — imported here (the layout) so EVERY admin route
   loads them, regardless of which client components render. */
import "@/components/admin/admin.css";

/* Dashboard typography: Noto Kufi Arabic (staged admin spec §0) —
   scoped to /admin only via a CSS variable; the public site's
   Alexandria/Manrope pairing is untouched. */
const kufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-kufi",
  display: "swap",
});

/* The dashboard is a working tool, not marketing: no-index. */
export const metadata: Metadata = {
  title: "لوحة التحكم | JANUS",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await ensureSeed();
  const user = await getAdminUser();

  /* Unauthenticated visitors see only the login/setup screen (rendered
     bare, without the dashboard shell). Every other admin page guards
     itself server-side via the single reusable requirePage(). */
  if (!user) {
    return <div className={kufi.variable}>{children}</div>;
  }

  /* Notification + sidebar-counter data — REAL new leads only,
     never invented records (soft-deleted rows never count). */
  const [newLeadsCount, recentNew] = await Promise.all([
    db.lead.count({ where: { status: "new", deletedAt: null } }),
    db.lead.findMany({
      where: { status: "new", deletedAt: null },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, serviceSlug: true, createdAt: true },
    }),
  ]);

  return (
    <div className={kufi.variable}>
      <AdminShell
        user={user}
        newLeadsCount={newLeadsCount}
        notifications={{ count: newLeadsCount, items: recentNew }}
      >
        {children}
      </AdminShell>
    </div>
  );
}
