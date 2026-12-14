"use client";

import Image from "next/image";
import { useState } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  type Variants,
} from "framer-motion";
import { useLang } from "@/lib/i18n";
import { MAD_PAGE } from "@/data/services/mobile-app-page";

/* ============================================================
   ماذا يمكن أن يفعل تطبيقك؟ — Interactive App Showcase.

   A premium smartphone preview (real React UI screens, one per
   capability) acting as the section's visual anchor, beside a
   bento composition of the seven capability cards. Same
   Dynamic-Interactive motion system approved for this page:
   transforms owned by framer-motion, CSS paints only.

   Approved copy (titles + descriptions) is preserved verbatim;
   this pass upgrades presentation, iconography and interaction.
   ============================================================ */

const EASE = [0.22, 1, 0.36, 1] as const;
const SWEEP_EASE = [0.6, 0, 0.35, 1] as const;

/* ────────────────────────────────────────────────────────────
   Duotone dimensional icon family — 64 grid, white glyph +
   cyan accent, index-aligned with MAD_PAGE.capabilities.
   Same redrawn-family language as the approved value section.
   ──────────────────────────────────────────────────────────── */

function IconAccounts() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* account figure — white */}
      <circle cx="24" cy="17" r="7.2" stroke="currentColor" strokeWidth="3" />
      <path
        d="M10 50c0-9.8 5.6-15.6 12.4-15.6 3.4 0 6.3 1.5 8.4 4"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* secure shield — cyan */}
      <path
        d="M43.5 15.5 53 19v6.6c0 6.8-4.3 11.6-9.5 13.4-5.2-1.8-9.5-6.6-9.5-13.4V19l9.5-3.5Z"
        fill="var(--cap-accent)"
        opacity="0.24"
      />
      <path
        d="M43.5 15.5 53 19v6.6c0 6.8-4.3 11.6-9.5 13.4-5.2-1.8-9.5-6.6-9.5-13.4V19l9.5-3.5Z"
        stroke="var(--cap-accent)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M39.5 26l3 3 5.5-6"
        stroke="var(--cap-accent)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* profile card base — white */}
      <rect x="12" y="52" width="40" height="6.5" rx="3.25" fill="currentColor" opacity="0.45" />
    </svg>
  );
}

function IconPayments() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* back card — cyan accent */}
      <rect x="21.5" y="12.5" width="30" height="21" rx="4" fill="var(--cap-accent)" opacity="0.28" />
      <rect x="21.5" y="12.5" width="30" height="21" rx="4" stroke="var(--cap-accent)" strokeWidth="2.6" />
      {/* front card — white */}
      <rect x="12" y="22" width="34" height="24" rx="4.5" stroke="currentColor" strokeWidth="3" />
      <rect x="12" y="29" width="34" height="6" fill="currentColor" opacity="0.55" />
      {/* secure contactless waves */}
      <path
        d="M40 36.5c2.8 1.6 2.8 4.4 0 6M44.5 34c4.6 2.6 4.6 7.4 0 10"
        stroke="var(--cap-accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* subscription loop */}
      <path
        d="M15 56.5h8.5m-4.5-3 4 3-4 3"
        stroke="var(--cap-accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconNotifications() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* premium bell — white */}
      <path
        d="M32 11c-7.4 0-12 5.4-12 12.6v6.1l-3.4 5.9c-.9 1.7.3 3.8 2.3 3.8h26.2c2 0 3.2-2.1 2.3-3.8L44 29.7v-6.1C44 16.4 39.4 11 32 11Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 15.5c1.8-2.2 4-3.3 6.5-3.3"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* clapper */}
      <path
        d="M27 44.5c.6 3 2.5 4.8 5 4.8s4.4-1.8 5-4.8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* notification indicator + waves — cyan accent */}
      <circle cx="47.5" cy="13.5" r="4.5" fill="var(--cap-accent)" />
      <circle cx="47.5" cy="13.5" r="4.5" stroke="var(--cap-accent)" strokeWidth="2.4" opacity="0.45" />
      <path
        d="M53.5 22.5c2 1.2 2 4.3 0 5.5"
        stroke="var(--cap-accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M13 23c-1.8 1-1.8 4 0 5"
        stroke="var(--cap-accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

function IconMaps() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* folded map body — white */}
      <path
        d="M12 18.5 24.5 13.5 39.5 18.5 52 13.5v32l-12.5 5-15-5L12 50.5v-32Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M24.5 13.5v32M39.5 18.5v32" stroke="currentColor" strokeWidth="2.2" opacity="0.45" />
      {/* route — cyan dashed */}
      <path
        d="M19 41c6-2 4-9 10-10.5 5.4-1.3 6 3.8 11 2.8"
        stroke="var(--cap-accent)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="0.1 5.4"
      />
      {/* location pin — cyan */}
      <path
        d="M34.5 11.5a5.4 5.4 0 0 1 5.4 5.4c0 3.8-5.4 9.6-5.4 9.6s-5.4-5.8-5.4-9.6a5.4 5.4 0 0 1 5.4-5.4Z"
        fill="var(--cap-accent)"
      />
      <circle cx="34.5" cy="16.7" r="2.2" fill="#04223f" />
      {/* destination node — white */}
      <circle cx="45" cy="33.5" r="3.4" fill="currentColor" />
    </svg>
  );
}

function IconMessaging() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* layered bubbles — big white + small cyan */}
      <path
        d="M18 14.5h20.5c3.6 0 6.5 2.9 6.5 6.5v11c0 3.6-2.9 6.5-6.5 6.5H30l-9 7.5v-7.5h-3c-3.6 0-6.5-2.9-6.5-6.5v-11c0-3.6 2.9-6.5 6.5-6.5Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M27 32.5h18.5c3.3 0 6 2.7 6 6v8c0 3.3-2.7 6-6 6h-3.5v6l-7.5-6H27c-3.3 0-6-2.7-6-6v-8c0-3.3 2.7-6 6-6Z"
        fill="var(--cap-accent)"
        opacity="0.22"
      />
      <path
        d="M27 32.5h18.5c3.3 0 6 2.7 6 6v8c0 3.3-2.7 6-6 6h-3.5v6l-7.5-6H27c-3.3 0-6-2.7-6-6v-8c0-3.3 2.7-6 6-6Z"
        stroke="var(--cap-accent)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* typing dots */}
      <circle cx="24" cy="24.5" r="2.4" fill="currentColor" />
      <circle cx="31.5" cy="24.5" r="2.4" fill="currentColor" opacity="0.65" />
      <circle cx="39" cy="24.5" r="2.4" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

function IconDashboards() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* analytics panel — white frame */}
      <rect x="10.5" y="12.5" width="43" height="33" rx="5" stroke="currentColor" strokeWidth="3" />
      <path d="M10.5 22.5h43" stroke="currentColor" strokeWidth="3" opacity="0.4" />
      {/* bars — cyan duotone */}
      <rect x="17" y="34" width="6.5" height="7" rx="1.8" fill="currentColor" opacity="0.5" />
      <rect x="27" y="30" width="6.5" height="11" rx="1.8" fill="var(--cap-accent)" opacity="0.75" />
      <rect x="37" y="26.5" width="6.5" height="14.5" rx="1.8" fill="var(--cap-accent)" />
      {/* rising trend */}
      <path
        d="M16.5 27.5 26 21.5l6 4 9.5-11.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M41.5 14h6v6" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* baseline + axis dots */}
      <path d="M14 52h36" stroke="var(--cap-accent)" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      <circle cx="14" cy="56.5" r="2.2" fill="var(--cap-accent)" />
      <circle cx="50" cy="56.5" r="2.2" fill="var(--cap-accent)" opacity="0.55" />
    </svg>
  );
}

function IconIntegrations() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden focusable="false">
      {/* central node — cyan */}
      <circle cx="32" cy="32" r="7.5" fill="var(--cap-accent)" opacity="0.24" />
      <circle cx="32" cy="32" r="7.5" stroke="var(--cap-accent)" strokeWidth="3" />
      {/* connected systems — white nodes */}
      <circle cx="13.5" cy="15.5" r="5" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="50.5" cy="15.5" r="5" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="13.5" cy="48.5" r="5" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="50.5" cy="48.5" r="5" stroke="currentColor" strokeWidth="2.8" />
      {/* integration links — dashed */}
      <path
        d="M18 18.5 26.5 27M46 18.5 37.5 27M18 45.5 26.5 37M46 45.5 37.5 37"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="0.1 5.2"
      />
      {/* code brackets under the hub */}
      <path
        d="M27 54.5h10m-4-3 3 3-3 3"
        stroke="var(--cap-accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

const CAP_ICONS = [
  IconAccounts,
  IconPayments,
  IconNotifications,
  IconMaps,
  IconMessaging,
  IconDashboards,
  IconIntegrations,
];

/* ────────────────────────────────────────────────────────────
   Phone screens — real React / HTML-CSS mobile interfaces.
   One per capability, rendered inside the shared device shell.
   Theme-aware via the page's mad-scr-* token system.
   ──────────────────────────────────────────────────────────── */

function CapStatusBar() {
  return (
    <div className="flex items-center justify-between px-4 pt-2.5 text-[9px] font-bold tabular-nums">
      <span className="mad-scr-fg">9:41</span>
      <span className="flex items-center gap-1.5 mad-scr-fg">
        <svg viewBox="0 0 24 24" className="size-2.5" fill="currentColor" aria-hidden>
          <path d="M2 17h3v5H2zM7 13h3v9H7zM12 8h3v14h-3zM17 3h3v19h-3z" opacity=".9" />
        </svg>
        <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden>
          <rect x="3" y="10" width="15" height="6" rx="1.5" opacity=".9" />
          <rect x="4.5" y="11.5" width="9" height="3" rx="0.75" fill="#20CFFF" />
          <path d="M19 12h1.5v2H19z" opacity=".9" />
        </svg>
      </span>
    </div>
  );
}

/* — app-shell tab bar, shared by every screen — */
function CapTabBar({ tab = 0 }: { tab?: number }) {
  const { tr } = useLang();
  const tabs = [
    { d: "M4 11l8-7 8 7v9h-5v-6h-6v6H4z", label: tr({ ar: "الرئيسية", en: "Home" }) },
    { d: "M4 6h16v12H4zM4 8l8 6 8-6", label: tr({ ar: "الاستكشاف", en: "Browse" }) },
    { d: "M5 8h14l-1.5 12h-11zM9 8a3 3 0 0 1 6 0", label: tr({ ar: "الطلبات", en: "Orders" }) },
    { d: "M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM5 21a7 7 0 0 1 14 0", label: tr({ ar: "حسابي", en: "Account" }) },
  ];
  return (
    <div className="mad-scr-tabbar mx-3 mb-1.5 flex items-center justify-around rounded-2xl px-2 py-2">
      {tabs.map((t, i) => (
        <span key={i} className="relative grid place-items-center px-2 py-0.5">
          <svg
            viewBox="0 0 24 24"
            className={`size-[17px] ${i === tab ? "text-[#168CFF]" : "mad-scr-fg-dim"}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden
          >
            <path d={t.d} strokeLinecap="round" />
          </svg>
          {i === tab && <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-[#168CFF]" />}
        </span>
      ))}
    </div>
  );
}

/* small helpers reused by screens */
function ScrHeader({
  title,
  side,
}: {
  title: string;
  side?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-2">
      <p className="mad-scr-fg text-[12.5px] font-bold leading-none">{title}</p>
      {side}
    </div>
  );
}

function Avatar({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`grid place-items-center rounded-full bg-gradient-to-br from-[#168CFF] to-[#0B3A78] text-[9px] font-extrabold text-white ${className}`}
    >
      {label}
    </span>
  );
}

/* ── 1 · Account management ── */
function ScreenAccount() {
  const { tr } = useLang();
  return (
    <>
      <ScrHeader
        title={tr({ ar: "الحساب", en: "Account" })}
        side={<Avatar label={tr({ ar: "أ", en: "A" })} className="size-7" />}
      />
      <div className="flex flex-1 flex-col justify-evenly gap-1.5 px-4 pb-1.5 pt-1">
        <div className="mad-scr-chip rounded-xl p-3">
          <div className="flex items-center gap-2.5">
            <Avatar label={tr({ ar: "أ", en: "A" })} className="size-11 text-[13px]" />
            <div className="min-w-0 flex-1">
              <p className="mad-scr-fg text-[12px] font-bold leading-tight">
                {tr({ ar: "أحمد سالم", en: "Ahmed Salem" })}
              </p>
              <p dir="ltr" className="mad-scr-fg-dim mt-0.5 text-start text-[9px] font-medium">
                ahmed@company.com
              </p>
            </div>
            <span className="rounded-full bg-[#168CFF]/15 px-2 py-1 text-[8.5px] font-bold text-[#168CFF]">
              {tr({ ar: "موثّق", en: "Verified" })}
            </span>
          </div>
        </div>
        {[
          {
            d: "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-4.5 1.6A9 9 0 0 0 3 23h18a9 9 0 0 0-4.5-8.4M13 10a3 3 0 1 1-6 0",
            label: tr({ ar: "الاسم الكامل", en: "Full name" }),
            value: tr({ ar: "أحمد سالم", en: "Ahmed Salem" }),
          },
          {
            d: "M4 6h16v13H4zM6.5 9.5l5.5 4 5.5-4",
            label: tr({ ar: "البريد الإلكتروني", en: "Email" }),
            value: "ahmed@company.com",
          },
          {
            d: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",
            label: tr({ ar: "كلمة المرور", en: "Password" }),
            value: "••••••••••",
          },
        ].map((row, i) => (
          <div key={i} className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2.5">
            <svg
              viewBox="0 0 24 24"
              className="mad-scr-fg-dim size-[15px] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden
            >
              <path d={row.d} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="min-w-0 flex-1">
              <p className="mad-scr-fg-dim text-[8.5px] font-semibold leading-none">{row.label}</p>
              <p dir="ltr" className="mad-scr-fg mt-1 truncate text-start text-[10.5px] font-semibold">
                {row.value}
              </p>
            </div>
          </div>
        ))}
        {/* secure sign-in row */}
        <div className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2.5">
          <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#168CFF] to-[#0B3A78] text-white">
            <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" strokeLinejoin="round" />
              <path d="M12 15v2" strokeLinecap="round" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="mad-scr-fg text-[10.5px] font-bold leading-none">
              {tr({ ar: "تسجيل دخول آمن", en: "Secure sign-in" })}
            </p>
            <p className="mad-scr-fg-dim mt-1 text-[8.5px] font-medium leading-none">
              {tr({ ar: "مصادقة ثنائية مفعّلة", en: "2-factor enabled" })}
            </p>
          </div>
          <span className="flex h-[16px] w-[30px] items-center rounded-full bg-[#168CFF] px-[3px]">
            <span className="ms-auto size-[10px] rounded-full bg-white" />
          </span>
        </div>
        {/* connected devices row */}
        <div className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2.5">
          <svg
            viewBox="0 0 24 24"
            className="mad-scr-fg-dim size-[15px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden
          >
            <rect x="7" y="3" width="10" height="18" rx="2.5" />
            <path d="M11 18h2" strokeLinecap="round" />
          </svg>
          <div className="min-w-0 flex-1">
            <p className="mad-scr-fg text-[10.5px] font-bold leading-none">
              {tr({ ar: "الأجهزة المتصلة", en: "Connected devices" })}
            </p>
            <p className="mad-scr-fg-dim mt-1 text-[8.5px] font-medium leading-none">
              {tr({ ar: "هاتف وجهاز لوحي", en: "Phone and tablet" })}
            </p>
          </div>
          <span className="mad-scr-fg shrink-0 text-[10px] font-bold tabular-nums">2</span>
        </div>
      </div>
      <div className="px-4 pb-2.5">
        <span className="grid h-[38px] w-full place-items-center rounded-xl bg-gradient-to-r from-[#168CFF] to-[#0B3A78] text-[11px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(22,140,255,0.75)]">
          {tr({ ar: "حفظ التغييرات", en: "Save changes" })}
        </span>
      </div>
      <CapTabBar tab={3} />
    </>
  );
}

/* ── 2 · Payments & subscriptions ── */
function ScreenPayments() {
  const { tr } = useLang();
  return (
    <>
      <ScrHeader
        title={tr({ ar: "المحفظة", en: "Wallet" })}
        side={
          <span className="grid size-7 place-items-center rounded-full mad-scr-chip mad-scr-fg text-[13px] font-bold leading-none">
            +
          </span>
        }
      />
      {/* balance card */}
      <div className="flex flex-1 flex-col justify-evenly gap-1.5 px-4 pb-1.5 pt-1">
      <div>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#168CFF] via-[#0F6FE0] to-[#0B3A78] p-3.5 shadow-[0_14px_30px_-14px_rgba(22,140,255,0.8)]">
          <svg viewBox="0 0 110 44" className="absolute -end-2 -top-2 h-[74px] w-[74px] opacity-25" fill="none" aria-hidden>
            <circle cx="84" cy="10" r="26" stroke="#fff" strokeWidth="1" />
            <path d="M60 38 C 66 16, 90 26, 98 6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <div className="relative">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-semibold text-white/80">
                {tr({ ar: "الرصيد الحالي", en: "Current balance" })}
              </p>
              <span className="flex gap-1">
                <span className="size-[5px] rounded-full bg-white/70" />
                <span className="size-[5px] rounded-full bg-white/40" />
              </span>
            </div>
            <p dir="ltr" className="mt-1 text-end text-[22px] font-extrabold tabular-nums text-white">
              $ 2,450<span className="text-white/70">.00</span>
            </p>
            <div className="mt-2 flex items-center justify-between">
              <p dir="ltr" className="text-start text-[9.5px] font-bold tracking-widest text-white/85">
                •••• 4821
              </p>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold text-white backdrop-blur-[2px]">
                {tr({ ar: "بطاقة مرتبطة", en: "Linked card" })}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* subscription */}
      <div>
        <div className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2.5">
          <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#20CFFF] to-[#168CFF] text-white">
            <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" strokeLinecap="round" />
              <path d="M18 4v3h-3M6 20v-3h3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="mad-scr-fg text-[10.5px] font-bold leading-none">
              {tr({ ar: "الاشتراك الشهري", en: "Monthly subscription" })}
            </p>
            <p className="mad-scr-fg-dim mt-1 text-[8.5px] font-medium leading-none">
              {tr({ ar: "التجديد التالي: 5 مارس", en: "Next renewal: Mar 5" })}
            </p>
          </div>
          <span className="rounded-full bg-[#20CFFF]/16 px-2 py-1 text-[8.5px] font-bold text-[#0e9be0]">
            {tr({ ar: "نشط", en: "Active" })}
          </span>
        </div>
      </div>
      {/* transactions */}
      <p className="mad-scr-fg-dim pb-0.5 text-[9px] font-semibold">
        {tr({ ar: "أحدث العمليات", en: "Recent activity" })}
      </p>
      <div className="flex flex-col gap-1.5">
        {[
          {
            d: "M5 8h14l-1.5 12h-11z",
            grad: "from-[#20CFFF] to-[#168CFF]",
            val: "-$120",
          },
          {
            d: "M4 7h16v13H4zM4 7l1-3h13l1 3",
            grad: "from-[#0B3A78] to-[#071A33]",
            val: "-$35",
          },
          {
            d: "M4 18V9m5 9V4m5 14v-7m5 7V7",
            grad: "from-[#168CFF] to-[#0B3A78]",
            val: "+$890",
          },
        ].map((row, i) => (
          <div key={i} className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2">
            <span className={`grid size-[26px] shrink-0 place-items-center rounded-full bg-gradient-to-br text-white ${row.grad}`}>
              <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d={row.d} strokeLinejoin="round" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <span className="mad-scr-fg block h-[6px] w-2/3 rounded-full" style={{ opacity: 0.25 }} />
              <span className="mad-scr-fg-dim mt-1.5 block h-[5px] w-1/3 rounded-full opacity-50" />
            </div>
            <span className="mad-scr-fg shrink-0 text-[10px] font-bold tabular-nums">{row.val}</span>
          </div>
        ))}
      </div>
      </div>
      <div className="px-4 pb-2.5">
        <span className="grid h-[38px] w-full place-items-center rounded-xl bg-gradient-to-r from-[#168CFF] to-[#0B3A78] text-[11px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(22,140,255,0.75)]">
          {tr({ ar: "ادفع الآن", en: "Pay now" })}
        </span>
      </div>
      <CapTabBar tab={2} />
    </>
  );
}

/* ── 3 · Push notifications ── */
function ScreenNotifications() {
  const { tr } = useLang();
  const notifs = [
    {
      d: "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-4.5 1.6A9 9 0 0 0 3 23h18a9 9 0 0 0-4.5-8.4",
      title: tr({ ar: "طلبك في الطريق", en: "Your order is on its way" }),
      time: tr({ ar: "منذ 5 دقائق", en: "5 min ago" }),
      unread: true,
      grad: "from-[#168CFF] to-[#0B3A78]",
    },
    {
      d: "M5 8h14l-1.5 12h-11zM9 8a3 3 0 0 1 6 0",
      title: tr({ ar: "تم تأكيد طلبك بنجاح", en: "Your order was confirmed" }),
      time: tr({ ar: "منذ ساعة", en: "1 h ago" }),
      unread: true,
      grad: "from-[#20CFFF] to-[#168CFF]",
    },
    {
      d: "M4 6h16v13H4zM6.5 9.5l5.5 4 5.5-4",
      title: tr({ ar: "عرض خاص لهذا اليوم فقط", en: "Special offer — today only" }),
      time: tr({ ar: "منذ 3 ساعات", en: "3 h ago" }),
      unread: false,
      grad: "from-[#0B3A78] to-[#071A33]",
    },
    {
      d: "M12 17.3 6.8 14.6 4 17l8 4 8-4-2.8-2.4L12 17.3zM12 4l8 4-8 4-8-4 8-4Z",
      title: tr({ ar: "قيّم تجربتك الأخيرة", en: "Rate your recent experience" }),
      time: tr({ ar: "أمس", en: "Yesterday" }),
      unread: false,
      grad: "from-[#0B3A78] to-[#071A33]",
    },
    {
      d: "M12 6v6l4 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
      title: tr({ ar: "أكمل إعداد ملفك الشخصي", en: "Finish setting up your profile" }),
      time: tr({ ar: "منذ يومين", en: "2 days ago" }),
      unread: false,
      grad: "from-[#0B3A78] to-[#071A33]",
    },
  ];
  return (
    <>
      <ScrHeader
        title={tr({ ar: "الإشعارات", en: "Notifications" })}
        side={
          <span className="flex items-center gap-1">
            <span className="rounded-full bg-[#168CFF] px-2 py-0.5 text-[9px] font-extrabold text-white">3</span>
            <span className="grid size-7 place-items-center rounded-full mad-scr-chip mad-scr-fg-dim">
              <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="12" cy="5" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="12" cy="19" r="2" />
              </svg>
            </span>
          </span>
        }
      />
      {/* filters + notification rows — distribute evenly through the screen */}
      <div className="flex flex-1 flex-col justify-evenly gap-1.5 px-4 pb-1.5">
        <div className="flex gap-1.5">
          {[
            { t: tr({ ar: "الكل", en: "All" }), on: true },
            { t: tr({ ar: "الطلبات", en: "Orders" }), on: false },
            { t: tr({ ar: "العروض", en: "Offers" }), on: false },
          ].map((chip, i) => (
            <span
              key={i}
              className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                chip.on ? "bg-[#168CFF] text-white" : "mad-scr-chip mad-scr-fg-dim"
              }`}
            >
              {chip.t}
            </span>
          ))}
        </div>
        {notifs.map((n, i) => (
          <div
            key={i}
            className={`mad-scr-chip relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 ${
              n.unread ? "ring-1 ring-[#168CFF]/30" : ""
            }`}
          >
            <span className={`grid size-[30px] shrink-0 place-items-center rounded-full bg-gradient-to-br text-white ${n.grad}`}>
              <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <path d={n.d} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className={`text-[10.5px] font-bold leading-tight ${n.unread ? "mad-scr-fg" : "mad-scr-fg-dim"}`}>
                {n.title}
              </p>
              <p className="mad-scr-fg-dim mt-1 text-[8.5px] font-medium leading-none">{n.time}</p>
            </div>
            {n.unread && <span className="size-2 shrink-0 rounded-full bg-[#20CFFF]" />}
          </div>
        ))}
      </div>
      {/* quiet hours row */}
      <div className="px-4 pb-2.5">
        <div className="mad-scr-chip flex items-center gap-2 rounded-xl px-3 py-2">
          <svg viewBox="0 0 24 24" className="mad-scr-fg-dim size-[14px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M18 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3M12 4a7 7 0 0 0-4 6.3V16h8v-5.7A7 7 0 0 0 12 4Z" strokeLinejoin="round" />
            <path d="M10 20a2 2 0 0 0 4 0" strokeLinecap="round" />
          </svg>
          <p className="mad-scr-fg-dim flex-1 text-[9px] font-semibold leading-none">
            {tr({ ar: "ساعات الهدوء: 10م — 8ص", en: "Quiet hours: 10PM — 8AM" })}
          </p>
          <span className="flex h-[14px] w-[26px] items-center rounded-full mad-scr-chip px-[3px]">
            <span className="size-[8px] rounded-full mad-scr-fg-dim" />
          </span>
        </div>
      </div>
      <CapTabBar />
    </>
  );
}

/* ── 4 · Maps & location ── */
function ScreenMaps() {
  const { tr } = useLang();
  return (
    <>
      <ScrHeader
        title={tr({ ar: "التوصيل المباشر", en: "Live delivery" })}
        side={
          <span className="rounded-full mad-scr-chip px-2.5 py-1 text-[8.5px] font-bold text-[#168CFF]">
            {tr({ ar: "مباشر", en: "Live" })}
          </span>
        }
      />
      {/* map canvas — taller for a richer tracking view */}
      <div className="overflow-hidden rounded-2xl">
        <div className="mad-cap__map relative">
          {/* streets / blocks */}
          <svg viewBox="0 0 300 235" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
            <rect x="0" y="0" width="300" height="235" fill="var(--scr-chip)" />
            <g stroke="var(--scr-fg)" strokeWidth="3" opacity="0.10">
              <path d="M0 46h300M0 108h300M0 170h300M58 0v235M132 0v235M218 0v235" />
            </g>
            <g stroke="var(--scr-fg)" strokeWidth="1.2" opacity="0.07">
              <path d="M0 74h300M0 140h300M0 205h300M92 0v235M175 0v235M258 0v235" />
            </g>
            <rect x="64" y="52" width="58" height="46" rx="4" fill="var(--scr-fg)" opacity="0.05" />
            <rect x="138" y="114" width="66" height="34" rx="4" fill="var(--scr-fg)" opacity="0.05" />
            <rect x="224" y="20" width="56" height="52" rx="4" fill="var(--scr-fg)" opacity="0.05" />
            <rect x="6" y="150" width="44" height="66" rx="4" fill="var(--scr-fg)" opacity="0.05" />
            <rect x="240" y="150" width="46" height="52" rx="4" fill="var(--scr-fg)" opacity="0.05" />
          </svg>
          {/* route */}
          <svg viewBox="0 0 300 235" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
            <path
              d="M64 196 C 96 196, 96 152, 132 152 C 168 152, 170 122, 214 122 C 240 122, 244 84, 262 56"
              stroke="#168CFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="1 7.5"
            />
          </svg>
          {/* rider pin */}
          <span className="absolute left-[19%] bottom-[12%] grid size-[30px] place-items-center rounded-full bg-[#168CFF] text-white shadow-[0_8px_18px_-6px_rgba(22,140,255,0.8)] ring-[3px] ring-white/70">
            <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="12" cy="12" r="8" />
              <path d="M12 4v3M12 17v3M4 12h3M17 12h3" strokeLinecap="round" />
              <circle cx="12" cy="12" r="2.4" fill="currentColor" />
            </svg>
          </span>
          {/* destination pin */}
          <span className="absolute left-[82%] top-[17%] grid size-[30px] place-items-center rounded-full bg-gradient-to-br from-[#20CFFF] to-[#168CFF] text-white shadow-[0_8px_18px_-6px_rgba(32,207,255,0.9)] ring-[3px] ring-white/70">
            <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M12 21s-6.5-6.4-6.5-11A6.5 6.5 0 0 1 12 3.5 6.5 6.5 0 0 1 18.5 10c0 4.6-6.5 11-6.5 11Z" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="2.2" fill="currentColor" />
            </svg>
          </span>
          {/* ETA chip */}
          <span className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-[#0B3A78]/92 px-3 py-1.5 text-[9.5px] font-bold text-white backdrop-blur-[2px] shadow-[0_8px_20px_-8px_rgba(2,10,24,0.7)]">
            {tr({ ar: "الوصول خلال 12 دقيقة", en: "Arriving in 12 min" })}
          </span>
        </div>
      </div>
      {/* address + progress + driver — distributed evenly */}
      <div className="flex flex-1 flex-col justify-evenly gap-1.5 px-4 pb-1.5">
        <div className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2.5">
          <svg viewBox="0 0 24 24" className="mad-scr-fg-dim size-[15px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M12 21s-6.5-6.4-6.5-11A6.5 6.5 0 0 1 12 3.5 6.5 6.5 0 0 1 18.5 10c0 4.6-6.5 11-6.5 11Z" strokeLinejoin="round" />
          </svg>
          <div className="min-w-0 flex-1">
            <p className="mad-scr-fg-dim text-[8.5px] font-semibold leading-none">
              {tr({ ar: "وجهة التسليم", en: "Delivery address" })}
            </p>
            <p className="mad-scr-fg mt-1 text-[10.5px] font-bold leading-none">
              {tr({ ar: "شارع التحرير، وسط البلد", en: "Tahrir St., Downtown" })}
            </p>
          </div>
        </div>
        <div className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2.5">
          <Avatar label={tr({ ar: "م", en: "M" })} className="size-[30px]" />
          <div className="min-w-0 flex-1">
            <p className="mad-scr-fg text-[10.5px] font-bold leading-none">
              {tr({ ar: "محمد — سائق التوصيل", en: "Mohamed — your driver" })}
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="flex gap-[2px]">
                {[0, 1, 2, 3, 4].map((s) => (
                  <svg key={s} viewBox="0 0 24 24" className="size-[9px] text-[#168CFF]" fill="currentColor" aria-hidden>
                    <path d="M12 2.5 14.9 8.6 21.5 9.5 16.7 14.1 17.9 20.7 12 17.4 6.1 20.7 7.3 14.1 2.5 9.5 9.1 8.6Z" />
                  </svg>
                ))}
              </span>
              <p className="mad-scr-fg-dim text-[8.5px] font-semibold leading-none">4.9</p>
            </div>
          </div>
          <span className="grid size-[30px] place-items-center rounded-full bg-[#168CFF]/14 text-[#168CFF]">
            <svg viewBox="0 0 24 24" className="size-[14px]" fill="currentColor" aria-hidden>
              <path d="M6.6 10.8c1.4 2.7 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.3 2.2Z" />
            </svg>
          </span>
        </div>
        {/* delivery progress steps */}
        <div className="mad-scr-chip flex items-center justify-between rounded-xl px-3 py-2.5">
          {[
            { t: tr({ ar: "تم الاستلام", en: "Picked up" }), done: true },
            { t: tr({ ar: "قيد التوصيل", en: "On the way" }), done: true, current: true },
            { t: tr({ ar: "تم التسليم", en: "Delivered" }), done: false },
          ].map((step, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span
                className={`grid size-[16px] shrink-0 place-items-center rounded-full text-white ${
                  step.done
                    ? "bg-gradient-to-br from-[#168CFF] to-[#0B3A78]"
                    : "mad-scr-fg-dim border border-current opacity-40"
                }`}
              >
                {step.done ? (
                  <svg viewBox="0 0 24 24" className="size-[9px]" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                    <path d="M4 12.5 8.5 17 16 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <span className="size-[4px] rounded-full bg-current" />
                )}
              </span>
              <p
                className={`text-[8.5px] font-bold leading-none ${
                  step.current ? "mad-scr-fg" : step.done ? "mad-scr-fg-dim" : "mad-scr-fg-dim opacity-60"
                }`}
              >
                {step.t}
              </p>
              {i < 2 && <span aria-hidden className="ms-1 h-px w-4 bg-current opacity-20" />}
            </span>
          ))}
        </div>
      </div>
      <CapTabBar tab={1} />
    </>
  );
}

/* ── 5 · Messaging ── */
function ScreenChat() {
  const { tr } = useLang();
  return (
    <>
      <ScrHeader
        title={tr({ ar: "فريق الدعم", en: "Support team" })}
        side={
          <span className="flex items-center gap-1.5">
            <span className="size-[7px] rounded-full bg-[#34d399]" />
            <span className="mad-scr-fg-dim text-[9px] font-semibold">
              {tr({ ar: "متصل الآن", en: "Online" })}
            </span>
            <Avatar label={tr({ ar: "د", en: "S" })} className="size-7" />
          </span>
        }
      />
      {/* conversation — distributed evenly */}
      <div className="flex flex-1 flex-col justify-evenly gap-1.5 px-4 pb-1.5">
        <div className="flex flex-col gap-1.5">
          <div className="mad-scr-chip max-w-[78%] self-start rounded-xl rounded-es-[4px] px-3 py-2">
            <p className="mad-scr-fg text-[10px] font-medium leading-relaxed">
              {tr({ ar: "أهلاً بك! كيف نساعدك اليوم؟", en: "Welcome! How can we help today?" })}
            </p>
            <p className="mad-scr-fg-dim mt-1 text-[7.5px] leading-none">10:02</p>
          </div>
          <div className="mad-scr-chip max-w-[78%] self-start rounded-xl rounded-es-[4px] px-3 py-2">
            <p className="mad-scr-fg text-[10px] font-medium leading-relaxed">
              {tr({ ar: "أحتاج تتبع طلب رقم 4821.", en: "I need to track order 4821." })}
            </p>
            <p className="mad-scr-fg-dim mt-1 text-[7.5px] leading-none">10:03</p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="max-w-[78%] rounded-xl rounded-ee-[4px] bg-gradient-to-br from-[#168CFF] to-[#0B3A78] px-3 py-2 shadow-[0_10px_22px_-12px_rgba(22,140,255,0.8)]">
            <p className="text-[10px] font-medium leading-relaxed text-white">
              {tr({ ar: "طلبك في الطريق الآن — يصل خلال 12 دقيقة.", en: "It's on its way — arriving in 12 minutes." })}
            </p>
            <p className="mt-1 text-[7.5px] leading-none text-white/70">10:04</p>
          </div>
          <span className="mad-scr-fg-dim mt-1 flex items-center gap-1 text-[7.5px] font-semibold">
            {tr({ ar: "تم الإرسال", en: "Sent" })}
            <svg viewBox="0 0 24 24" className="size-[11px]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="M2 12.5 6.5 17 15 6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 15.5 12 17.5 20 6.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
            </svg>
          </span>
        </div>
        {/* customer reply + typing indicator */}
        <div className="mad-scr-chip max-w-[78%] self-start rounded-xl rounded-es-[4px] px-3 py-2">
          <p className="mad-scr-fg text-[10px] font-medium leading-relaxed">
            {tr({ ar: "شكرًا! سأتابع الإشعار حين يصل.", en: "Thanks! I'll follow the notification when it arrives." })}
          </p>
          <p className="mad-scr-fg-dim mt-1 text-[7.5px] leading-none">10:05</p>
        </div>
        {/* typing indicator */}
        <div className="mad-scr-chip flex w-fit items-center gap-[3px] self-start rounded-full px-3 py-2.5">
          <span className="mad-scr-fg-dim size-[5px] rounded-full opacity-90" />
          <span className="mad-scr-fg-dim size-[5px] rounded-full opacity-55" />
          <span className="mad-scr-fg-dim size-[5px] rounded-full opacity-30" />
        </div>
      </div>
      {/* input bar */}
      <div className="px-4 pb-2.5">
        <div className="mad-scr-chip flex items-center gap-2 rounded-full py-1.5 pe-1.5 ps-4">
          <svg viewBox="0 0 24 24" className="mad-scr-fg-dim size-[15px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.8 9.8 0 0 1-2.8-.4L3 21l1.6-4.6a8.2 8.2 0 0 1-.6-3.9 8.4 8.4 0 0 1 8.4-8Z" strokeLinejoin="round" />
          </svg>
          <p className="mad-scr-fg-dim flex-1 text-[9.5px] font-medium">
            {tr({ ar: "اكتب رسالتك…", en: "Write your message…" })}
          </p>
          <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#168CFF] to-[#0B3A78] text-white shadow-[0_8px_18px_-8px_rgba(22,140,255,0.9)]">
            <svg viewBox="0 0 24 24" className="size-[14px] rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M4 11.5 20 4l-3.5 16-5-6.5L4 11.5Z" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
      <CapTabBar />
    </>
  );
}

/* ── 6 · Dashboards & reports ── */
function ScreenAnalytics() {
  const { tr } = useLang();
  const bars = [34, 52, 41, 68, 49, 88, 63];
  return (
    <>
      <ScrHeader
        title={tr({ ar: "التقارير", en: "Reports" })}
        side={
          <span className="rounded-full mad-scr-chip px-2.5 py-1 text-[8.5px] font-bold mad-scr-fg-dim">
            {tr({ ar: "هذا الأسبوع", en: "This week" })}
          </span>
        }
      />
      {/* KPI row + bar chart + donut — distributed evenly */}
      <div className="flex flex-1 flex-col justify-evenly gap-1.5 px-4 pb-1.5">
        <div className="flex gap-1.5">
        {[
          {
            label: tr({ ar: "المبيعات", en: "Sales" }),
            val: "+24%",
            d: "M4 18V9m5 9V4m5 14v-7m5 7V7",
            dot: "#20CFFF",
          },
          {
            label: tr({ ar: "المستخدمون", en: "Users" }),
            val: "+12%",
            d: "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-4.5 1.6A9 9 0 0 0 3 23h18a9 9 0 0 0-4.5-8.4",
            dot: "#168CFF",
          },
        ].map((kpi, i) => (
          <div key={i} className="mad-scr-chip flex-1 rounded-xl p-2.5">
            <span className="flex items-center gap-1.5">
              <span className="size-[5px] rounded-full" style={{ background: kpi.dot }} />
              <p className="mad-scr-fg-dim text-[8px] font-semibold leading-none">{kpi.label}</p>
            </span>
            <p className="mad-scr-fg mt-1.5 text-[15px] font-extrabold tabular-nums leading-none">{kpi.val}</p>
            <svg viewBox="0 0 24 24" className="mad-scr-fg-dim mt-1.5 size-[13px] opacity-70" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d={kpi.d} strokeLinecap="round" />
            </svg>
          </div>
        ))}
      </div>
        {/* bar chart — taller for richer reading */}
        <div className="mad-scr-chip flex h-[120px] items-end gap-[7px] rounded-xl p-3">
          {bars.map((h, i) => (
            <span key={i} className="relative flex-1">
              <span
                className={`block w-full rounded-[4px] ${
                  i === 5 ? "bg-gradient-to-t from-[#0B3A78] to-[#20CFFF]" : "bg-gradient-to-t from-[#0B3A78] to-[#168CFF]"
                }`}
                style={{ height: `${h}px`, opacity: i === 5 ? 1 : 0.6 }}
              />
              {i === 5 && (
                <span className="absolute -top-[16px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#168CFF] px-1.5 py-0.5 text-[7.5px] font-bold text-white">
                  88%
                </span>
              )}
            </span>
          ))}
        </div>
        {/* donut + rows */}
        <div className="flex gap-1.5">
        <div className="mad-scr-chip grid w-[92px] shrink-0 place-items-center rounded-xl p-2.5">
          <span className="mad-cap__donut relative grid size-[52px] place-items-center">
            <span className="mad-scr-fg text-[11px] font-extrabold tabular-nums">64%</span>
          </span>
          <p className="mad-scr-fg-dim mt-1 text-[7.5px] font-semibold leading-none">
            {tr({ ar: "الهدف الشهري", en: "Monthly goal" })}
          </p>
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          {[
            {
              dot: "bg-[#20CFFF]",
              label: tr({ ar: "طلبات مكتملة", en: "Completed orders" }),
              val: "1,284",
            },
            {
              dot: "bg-[#168CFF]",
              label: tr({ ar: "تقييم العملاء", en: "Customer rating" }),
              val: "4.9",
            },
            {
              dot: "bg-[#168CFF]",
              label: tr({ ar: "متوسط وقت التسليم", en: "Avg. delivery time" }),
              val: "28m",
            },
          ].map((row, i) => (
            <div key={i} className="mad-scr-chip flex items-center gap-2 rounded-xl px-2.5 py-2">
              <span className={`size-[6px] shrink-0 rounded-full ${row.dot}`} />
              <p className="mad-scr-fg-dim flex-1 text-[8.5px] font-semibold leading-none">{row.label}</p>
              <p className="mad-scr-fg shrink-0 text-[10px] font-bold tabular-nums leading-none">{row.val}</p>
            </div>
          ))}
        </div>
        </div>
      </div>
      <CapTabBar />
    </>
  );
}

/* ── 7 · API & system integrations ── */
function ScreenIntegrations() {
  const { tr } = useLang();
  const services = [
    {
      d: "M4 6h16v13H4zM6.5 9.5l5.5 4 5.5-4",
      label: tr({ ar: "نظام إدارة العملاء", en: "CRM system" }),
      code: "crm.janus.api",
    },
    {
      d: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z",
      label: tr({ ar: "بوابة الدفع", en: "Payment gateway" }),
      code: "pay.janus.api",
    },
    {
      d: "M4 18V9m5 9V4m5 14v-7m5 7V7",
      label: tr({ ar: "خدمة التحليلات", en: "Analytics service" }),
      code: "insights.janus.api",
    },
    {
      d: "M4 4h16v12H4zM4 8l6 4 4-3 6 4M9 20h6",
      label: tr({ ar: "خدمة الرسائل النصية", en: "SMS service" }),
      code: "sms.janus.api",
    },
  ];
  return (
    <>
      <ScrHeader
        title={tr({ ar: "التكاملات", en: "Integrations" })}
        side={
          <span className="flex items-center gap-1.5 rounded-full bg-[#20CFFF]/14 px-2.5 py-1">
            <span className="size-[6px] rounded-full bg-[#20CFFF]" />
            <span className="text-[8.5px] font-bold text-[#0e9be0]">{tr({ ar: "متصل", en: "Connected" })}</span>
          </span>
        }
      />
      {/* connected services + snippet — distributed evenly */}
      <div className="flex flex-1 flex-col justify-evenly gap-1.5 px-4 pb-1.5">
        {services.map((s, i) => (
          <div key={i} className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2.5">
            <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#168CFF] to-[#0B3A78] text-white">
              <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <path d={s.d} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="mad-scr-fg text-[10px] font-bold leading-none">{s.label}</p>
              <p dir="ltr" className="mad-scr-fg-dim mt-1 text-start text-[8px] font-semibold leading-none">
                {s.code}
              </p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-[#20CFFF]/12 px-2 py-0.5">
              <svg viewBox="0 0 24 24" className="size-[9px] text-[#0e9be0]" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
                <path d="M4 12.5 8.5 17 16 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        ))}
      </div>
      {/* endpoint snippet */}
      <div>
        <div className="mad-cap__snippet flex flex-col gap-1 rounded-xl px-3 py-2.5 font-mono text-[8.5px] leading-relaxed">
          <p dir="ltr" className="text-start">
            <span className="font-bold text-[#20CFFF]">GET</span>
            <span className="mad-scr-fg"> /v1/orders</span>
            <span className="mad-scr-fg-dim"> → 200 OK</span>
          </p>
          <p dir="ltr" className="text-start">
            <span className="font-bold text-[#0e9be0]">POST</span>
            <span className="mad-scr-fg"> /v1/webhooks</span>
            <span className="mad-scr-fg-dim"> → 201</span>
          </p>
        </div>
      </div>
      {/* sync row */}
      <div className="px-4 pb-2.5">
        <div className="mad-scr-chip flex items-center gap-2.5 rounded-xl px-3 py-2.5">
          <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#20CFFF] to-[#168CFF] text-white">
            <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" strokeLinecap="round" />
              <path d="M18 4v3h-3M6 20v-3h3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="mad-scr-fg text-[10px] font-bold leading-none">
              {tr({ ar: "مزامنة الأنظمة", en: "Systems sync" })}
            </p>
            <div className="mt-1.5 h-[4px] w-full overflow-hidden rounded-full" style={{ background: "var(--scr-chip)" }}>
              <span className="block h-full w-[82%] rounded-full bg-gradient-to-r from-[#168CFF] to-[#20CFFF]" />
            </div>
          </div>
          <span className="mad-scr-fg-dim shrink-0 text-[8.5px] font-semibold leading-none">
            {tr({ ar: "82%", en: "82%" })}
          </span>
        </div>
      </div>
      <CapTabBar />
    </>
  );
}

const CAP_SCREENS = [
  ScreenAccount,
  ScreenPayments,
  ScreenNotifications,
  ScreenMaps,
  ScreenChat,
  ScreenAnalytics,
  ScreenIntegrations,
];

/* ────────────────────────────────────────────────────────────
   Motion choreography — same approved Dynamic-Interactive
   system as the page's showcase sections.
   ──────────────────────────────────────────────────────────── */

/* section background artwork — settles with the section (same
   treatment as the approved value-section background) */
const bgVar: Variants = {
  hidden: { opacity: 0, scale: 1.03 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.95, ease: EASE } },
};

/* one-shot blue illumination sweep across the artwork */
const sweepVar: Variants = {
  hidden: { x: "-120%" },
  show: { x: "280%", transition: { duration: 1.2, delay: 0.3, ease: SWEEP_EASE } },
};

const kickerVar: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.05, ease: EASE } },
};

const titleVar: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.16, ease: EASE } },
};

const hlVar: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, delay: 0.5, ease: EASE } },
};

const subVar: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.27, ease: EASE } },
};

/* phone — coordinated fade + rise + subtle scale, first to land */
const phoneVar: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.955 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.95, delay: 0.32, ease: EASE } },
};

const captionVar: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.85, ease: EASE } },
};

const exploreVar: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.42, ease: EASE } },
};

/* cards — staggered, then each icon pops dimensionally */
const cardVar: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.5 + i * 0.13, ease: EASE },
  }),
};

const iconVar: Variants = {
  hidden: { opacity: 0, scale: 0.35, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 17, delay: 0.78 + i * 0.13 },
  }),
};

/* screen swap — contained crossfade with a gentle settle */
const screenIn: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.99,
    transition: { duration: 0.2, ease: EASE },
  },
};

/* reduced motion — instant swap, no exit/enter motion at all
   (variant-level transitions override the component transition prop,
   so reduced motion needs its own variant set) */
const screenReduced: Variants = {
  hidden: { opacity: 1 },
  show: { opacity: 1, transition: { duration: 0 } },
  exit: { opacity: 1, transition: { duration: 0 } },
};

type CapItem = (typeof MAD_PAGE.capabilities)[number];

/* ────────────────────────────────────────────────────────────
   Capability card — interactive: selects the preview state.
   ──────────────────────────────────────────────────────────── */

function CapabilityCard({
  cap,
  index,
  active,
  onSelect,
  wide = false,
}: {
  cap: CapItem;
  index: number;
  active: boolean;
  onSelect: () => void;
  wide?: boolean;
}) {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const Icon = CAP_ICONS[index];

  /* gentle perspective tilt, spring-driven (mouse only) */
  const rX = useSpring(0, { stiffness: 240, damping: 20 });
  const rY = useSpring(0, { stiffness: 240, damping: 20 });

  function handleMove(e: ReactPointerEvent<HTMLButtonElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rY.set((px - 0.5) * 6);
    rX.set(-(py - 0.5) * 5);
  }

  function handleLeave() {
    rX.set(0);
    rY.set(0);
  }

  return (
    <motion.article
      variants={cardVar}
      custom={index}
      className={wide ? "mad-cap__cell mad-cap__cell--wide" : "mad-cap__cell"}
    >
      <motion.button
        type="button"
        className={`mad-cap__card ${wide ? "mad-cap__card--wide" : ""}`}
        data-active={active}
        aria-pressed={active}
        onClick={onSelect}
        style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        {...(reduced
          ? {}
          : {
              whileHover: {
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 330, damping: 26 },
              },
              whileTap: {
                scale: 0.975,
                y: 3,
                transition: { type: "spring", stiffness: 480, damping: 26 },
              },
            })}
      >
        <span className="mad-cap__spot" aria-hidden />
        <span className="mad-cap__hair" aria-hidden />

        <motion.span variants={iconVar} custom={index} className="mad-cap__icon-wrap">
          <span className="mad-cap__icon">
            <Icon />
          </span>
        </motion.span>

        <span className="mad-cap__text">
          <span className="mad-cap__card-title font-display">{tr(cap.title)}</span>
          <span className="mad-cap__card-desc text-pretty text-muted-foreground">{tr(cap.desc)}</span>
        </span>

        {/* refined interaction indicator */}
        <span className="mad-cap__go" aria-hidden>
          <svg viewBox="0 0 24 24" className="mad-cap__go-arrow rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M7 17 17 7" strokeLinecap="round" />
            <path d="M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        {/* selected base bar */}
        <span className="mad-cap__bar" aria-hidden />
      </motion.button>
    </motion.article>
  );
}

/* ────────────────────────────────────────────────────────────
   Section
   ──────────────────────────────────────────────────────────── */

export function MadCapabilities() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  const caps = MAD_PAGE.capabilities;
  const ActiveScreen = CAP_SCREENS[active];

  /* subtle Electric-Blue highlight on one word of the approved title */
  const titleText = tr(MAD_PAGE.capTitle);
  const hlWord = tr({ ar: "تطبيقك", en: "App" });
  let titleHead = titleText;
  let titleTail = "";
  if (titleText.includes(hlWord)) {
    const at = titleText.indexOf(hlWord);
    titleHead = titleText.slice(0, at);
    titleTail = titleText.slice(at + hlWord.length);
  }

  return (
    <motion.section
      className="mad-cap section-pad relative isolate overflow-hidden"
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* ── full-section theme background artwork (approved JANUS assets,
           one image per theme — stays behind every foreground element).
           Two layers per theme: a blurred cover base that extends the
           artwork's atmosphere across the complete section, and the exact
           supplied composition at full width / original proportions —
           softly masked into the base so the edge details survive ── */}
      <motion.div aria-hidden className="mad-cap__bg" variants={bgVar}>
        <span className="mad-cap__layer mad-cap__layer--light">
          <Image
            src="/services/mad-cap-bg-light.png"
            alt=""
            fill
            sizes="100vw"
            className="mad-cap__img mad-cap__img--base"
            priority={false}
            unoptimized
          />
          <Image
            src="/services/mad-cap-bg-light.png"
            alt=""
            width={639}
            height={360}
            sizes="100vw"
            className="mad-cap__img mad-cap__img--art"
            priority={false}
            unoptimized
          />
        </span>
        <span className="mad-cap__layer mad-cap__layer--dark">
          <Image
            src="/services/mad-cap-bg-dark.png"
            alt=""
            fill
            sizes="100vw"
            className="mad-cap__img mad-cap__img--base"
            priority={false}
            unoptimized
          />
          <Image
            src="/services/mad-cap-bg-dark.png"
            alt=""
            width={639}
            height={360}
            sizes="100vw"
            className="mad-cap__img mad-cap__img--art"
            priority={false}
            unoptimized
          />
        </span>
        {!reduced && <motion.span className="mad-cap__sweep" variants={sweepVar} />}
        {/* readability overlays — subtle, hourglass profile so the open
            middle of the artwork keeps breathing behind the showcase */}
        <span className="mad-cap__scrim mad-cap__scrim--light" />
        <span className="mad-cap__scrim mad-cap__scrim--dark" />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50% 40% at 12% 20%, rgba(22,140,255,0.07) 0%, transparent 70%)" }}
      />
      <div className="container-site relative">
        {/* ── heading ── */}
        <div className="max-w-3xl">
          <motion.div variants={kickerVar} className="mb-7 flex items-center gap-4">
            <span className="kicker text-gold">{tr(MAD_PAGE.capKicker)}</span>
            <span aria-hidden className="h-px w-14 bg-gold/50" />
          </motion.div>
          <motion.h2
            variants={titleVar}
            className="font-display text-3xl font-extrabold leading-[1.15] text-balance sm:text-4xl lg:text-5xl"
          >
            {titleHead}
            {titleText.includes(hlWord) && <span className="mad-cap__hl">{hlWord}</span>}
            {titleTail}
          </motion.h2>
          <motion.span variants={hlVar} aria-hidden className="mad-cap__underline" />
          <motion.p
            variants={subVar}
            className="mt-6 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9"
          >
            {tr(MAD_PAGE.capSub)}
          </motion.p>
        </div>

        {/* ── showcase: phone anchor + capability composition ── */}
        <div className="mad-cap__layout">
          {/* phone stage */}
          <div className="mad-cap__stage">
            <motion.div variants={phoneVar} className="mad-cap__device-wrap">
              <span className="mad-cap__stage-glow" aria-hidden />
              <span className="mad-cap__stage-ring" aria-hidden>
                <span className="mad-cap__orbit-dot mad-cap__orbit-dot--1" />
                <span className="mad-cap__orbit-dot mad-cap__orbit-dot--2" />
              </span>

              <div className="mad-cap__device">
                <span className="mad-cap__side-btn mad-cap__side-btn--power" aria-hidden />
                <span className="mad-cap__side-btn mad-cap__side-btn--v1" aria-hidden />
                <span className="mad-cap__side-btn mad-cap__side-btn--v2" aria-hidden />
                <div className="mad-cap__bezel">
                  <span className="mad-cap__island" aria-hidden>
                    <span className="mad-cap__island-cam" />
                  </span>
                  <div className="mad-cap__screen mad-screen">
                    <CapStatusBar />
                    <div className="mad-cap__screen-body">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={active}
                          variants={reduced ? screenReduced : screenIn}
                          initial="hidden"
                          animate="show"
                          exit="exit"
                          className="mad-cap__screen-view"
                        >
                          <ActiveScreen />
                        </motion.div>
                      </AnimatePresence>
                      <span className="mad-cap__glare" aria-hidden />
                    </div>
                    <span className="mad-cap__homebar" aria-hidden />
                  </div>
                </div>
              </div>
              <span className="mad-cap__floor" aria-hidden />
            </motion.div>

            {/* interactive-preview caption */}
            <motion.div variants={captionVar} className="mad-cap__caption" aria-live="polite">
              <span className="mad-cap__caption-label">
                <span className="mad-cap__pulse-dot" aria-hidden />
                {tr(MAD_PAGE.capPreviewLabel)}
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={active}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE }}
                  className="mad-cap__caption-title font-display"
                >
                  {tr(caps[active].title)}
                </motion.span>
              </AnimatePresence>
              <span className="mad-cap__dots" aria-hidden>
                {caps.map((_, i) => (
                  <span key={i} className={`mad-cap__dot ${i === active ? "mad-cap__dot--on" : ""}`} />
                ))}
              </span>
            </motion.div>
          </div>

          {/* capability cards panel */}
          <div className="mad-cap__panel">
            <motion.div variants={exploreVar} className="mad-cap__explore">
              <span aria-hidden className="mad-cap__explore-rule" />
              <h3 className="font-display">{tr(MAD_PAGE.capExplore)}</h3>
              <span aria-hidden className="mad-cap__explore-rule mad-cap__explore-rule--end" />
            </motion.div>

            <div className="mad-cap__grid">
              {caps.slice(0, 6).map((cap, i) => (
                <CapabilityCard
                  key={i}
                  cap={cap}
                  index={i}
                  active={active === i}
                  onSelect={() => setActive(i)}
                />
              ))}
            </div>

            <CapabilityCard
              cap={caps[6]}
              index={6}
              active={active === 6}
              onSelect={() => setActive(6)}
              wide
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
