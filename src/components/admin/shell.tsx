"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import {
  LayoutDashboard,
  Inbox,
  Layers,
  Package,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Sun,
  Moon,
  ExternalLink,
  Search,
  Bell,
  KeyRound,
  LogOutIcon,
} from "lucide-react";
import { logout, logoutAllDevices } from "@/app/admin/actions";
import type { AdminUser, Role } from "@/lib/auth";
import { cn } from "@/lib/utils";

const ROLE_LABELS: Record<Role, string> = {
  admin: "مدير النظام",
  editor: "محرر",
  viewer: "مشاهد",
};

const NAV: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: Role[];
}[] = [
  { href: "/admin", label: "نظرة عامة", icon: LayoutDashboard, roles: ["admin", "editor", "viewer"] },
  { href: "/admin/leads", label: "الاستفسارات", icon: Inbox, roles: ["admin", "editor", "viewer"] },
  { href: "/admin/services", label: "الخدمات", icon: Layers, roles: ["admin", "editor", "viewer"] },
  { href: "/admin/packages", label: "الباقات", icon: Package, roles: ["admin", "editor", "viewer"] },
  { href: "/admin/content", label: "المحتوى", icon: FileText, roles: ["admin", "editor", "viewer"] },
  { href: "/admin/analytics", label: "التحليلات", icon: BarChart3, roles: ["admin", "editor", "viewer"] },
  { href: "/admin/settings", label: "الإعدادات والمستخدمون", icon: Settings, roles: ["admin"] },
];

export interface NotificationItem {
  id: string;
  name: string;
  serviceSlug: string | null;
  createdAt: Date;
}

export function AdminShell({
  user,
  newLeadsCount = 0,
  notifications,
  children,
}: {
  user: AdminUser;
  /* «جديد» counter on the sidebar leads item (spec §4). */
  newLeadsCount?: number;
  notifications: { count: number; items: NotificationItem[] };
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  const nav = NAV.filter((n) => n.roles.includes(user.role));
  const forcedPassword = user.mustChangePassword;

  return (
    <div dir="rtl" className="admin-root">
      {/* ── sidebar ── */}
      <aside
        className={cn(
          "admin-sidebar",
          open ? "admin-sidebar--open" : undefined,
        )}
        aria-label="الشريط الجانبي"
      >
        <div className="admin-sidebar__brand">
          <Link href="/admin" className="flex items-center gap-3">
            <img
              src="/brand/logo-mark-transparent.png"
              alt="شعار JANUS"
              width={40}
              height={44}
              className="janus-emblem h-9 w-auto"
            />
            <span className="admin-brand__text">
              JANUS
              <span className="admin-brand__sub">لوحة التحكم</span>
            </span>
          </Link>
          <button
            type="button"
            className="admin-iconbtn admin-mobile-only"
            onClick={() => setOpen(false)}
            aria-label="إغلاق القائمة"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="admin-sidebar__nav" aria-label="أقسام لوحة التحكم">
          {nav.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            /* Sidebar «جديد» counter on the leads item (spec §4). */
            const count =
              item.href === "/admin/leads" && newLeadsCount > 0
                ? newLeadsCount
                : null;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn("admin-navlink", active && "admin-navlink--active")}
              >
                <Icon className="size-4 shrink-0" strokeWidth={2} aria-hidden />
                <span className="flex-1 text-right">{item.label}</span>
                {count !== null && (
                  <span
                    className="admin-navcount"
                    title={`${count} استفسار جديد`}
                  >
                    {count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="admin-sidebar__foot">
          <p className="admin-sidebar__user">
            <span className="admin-sidebar__userName">{user.name}</span>
            <span className="admin-sidebar__userRole">
              {ROLE_LABELS[user.role]}
            </span>
          </p>
          <Link
            href="/"
            target="_blank"
            className="admin-navlink admin-navlink--muted"
          >
            <ExternalLink className="size-4" aria-hidden />
            عرض الموقع
          </Link>
          <form action={logout}>
            <button type="submit" className="admin-navlink admin-navlink--muted w-full">
              <LogOut className="size-4" aria-hidden />
              تسجيل الخروج
            </button>
          </form>
        </div>
      </aside>

      {open && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          className="admin-scrim admin-mobile-only"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ── main column ── */}
      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-iconbtn admin-mobile-only"
            onClick={() => setOpen(true)}
            aria-label="فتح القائمة"
          >
            <Menu className="size-4" />
          </button>

          {/* search — real full-text search over leads */}
          <form
            className="admin-search"
            role="search"
            method="get"
            action="/admin/leads"
          >
            <label htmlFor="admin-topbar-search" className="sr-only">
              بحث في الاستفسارات
            </label>
            <Search className="size-4 shrink-0" aria-hidden />
            <input
              id="admin-topbar-search"
              name="q"
              type="search"
              placeholder="بحث في الاستفسارات…"
              autoComplete="off"
            />
          </form>

          {/* notifications — real new leads only */}
          <div className="relative">
            <button
              type="button"
              className="admin-iconbtn"
              onClick={() => {
                setBellOpen((v) => !v);
                setUserOpen(false);
              }}
              aria-label={`الإشعارات${notifications.count ? ` — ${notifications.count} استفسار جديد` : ""}`}
              aria-expanded={bellOpen}
            >
              <Bell className="size-4" aria-hidden />
              {notifications.count > 0 && (
                <span className="admin-bell__badge">{notifications.count}</span>
              )}
            </button>
            {bellOpen && (
              <>
                <button
                  type="button"
                  aria-label="إغلاق الإشعارات"
                  className="admin-scrim admin-scrim--top"
                  onClick={() => setBellOpen(false)}
                />
                <div className="admin-popover" role="dialog" aria-label="الإشعارات">
                  <p className="admin-popover__title">الإشعارات</p>
                  {notifications.items.length === 0 ? (
                    <p className="admin-popover__empty">
                      لا توجد استفسارات جديدة حاليًا — عند وصول أول استفسار
                      سيظهر هنا مباشرة.
                    </p>
                  ) : (
                    <ul className="admin-popover__list">
                      {notifications.items.map((n) => (
                        <li key={n.id}>
                          <Link
                            href={`/admin/leads/${n.id}`}
                            onClick={() => setBellOpen(false)}
                          >
                            <span className="font-bold">{n.name}</span>
                            <span className="admin-popover__meta">
                              {n.serviceSlug ?? "—"} ·{" "}
                              <span dir="ltr">
                                {new Date(n.createdAt).toISOString().slice(0, 10)}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href="/admin/leads?status=new"
                    onClick={() => setBellOpen(false)}
                    className="admin-popover__all"
                  >
                    عرض كل الاستفسارات الجديدة
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* theme toggle */}
          <button
            type="button"
            className="admin-iconbtn"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="تبديل الوضع الليلي"
          >
            <Sun className="size-4 hidden [.dark_&]:block" aria-hidden />
            <Moon className="size-4 [.dark_&]:hidden" aria-hidden />
          </button>

          {/* user menu */}
          <div className="relative">
            <button
              type="button"
              className="admin-userchip"
              onClick={() => {
                setUserOpen((v) => !v);
                setBellOpen(false);
              }}
              aria-label={`حساب المستخدم ${user.name}`}
              aria-expanded={userOpen}
            >
              <span className="admin-userchip__initial" aria-hidden>
                {user.name.trim().charAt(0) || "J"}
              </span>
              <span className="admin-userchip__name">{user.name}</span>
            </button>
            {userOpen && (
              <>
                <button
                  type="button"
                  aria-label="إغلاق قائمة الحساب"
                  className="admin-scrim admin-scrim--top"
                  onClick={() => setUserOpen(false)}
                />
                <div className="admin-popover" role="dialog" aria-label="الحساب">
                  <p className="admin-popover__title">
                    {user.name}
                    <span className="admin-popover__meta block">
                      {ROLE_LABELS[user.role]} · <span dir="ltr">{user.email}</span>
                    </span>
                  </p>
                  <Link
                    href="/admin/change-password"
                    onClick={() => setUserOpen(false)}
                    className="admin-popover__all"
                  >
                    <KeyRound className="size-3.5" aria-hidden />
                    تغيير كلمة المرور
                  </Link>
                  <form action={logout}>
                    <button type="submit" className="admin-popover__all w-full">
                      <LogOut className="size-3.5" aria-hidden />
                      تسجيل الخروج
                    </button>
                  </form>
                  <form action={logoutAllDevices}>
                    <button type="submit" className="admin-popover__all w-full">
                      <LogOutIcon className="size-3.5" aria-hidden />
                      تسجيل الخروج من كل الأجهزة
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </header>

        {forcedPassword && (
          <div className="admin-forcednotice" role="alert">
            يجب تغيير كلمة المرور قبل استخدام لوحة التحكم —{" "}
            <Link href="/admin/change-password" className="font-bold underline">
              تغييرها الآن
            </Link>
          </div>
        )}

        <div id="main" className="admin-content">{children}</div>
      </div>
    </div>
  );
}
