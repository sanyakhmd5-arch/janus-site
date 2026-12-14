"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Boxes,
  Calendar,
  Check,
  Cloud,
  Cpu,
  Database,
  Handshake,
  KeyRound,
  LayoutDashboard,
  Layers,
  LifeBuoy,
  Lock,
  Network,
  RefreshCw,
  Search,
  ScanSearch,
  Send,
  Settings,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  TrendingUp,
  User,
  UserCheck,
  Users,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import type { L } from "@/lib/i18n";
import type { ComponentType } from "react";
import { DS_PAGE } from "@/data/services/ds-page";
import {
  Icon3DCart,
  Icon3DBoxes,
  Icon3DClients,
  Icon3DCalendar,
  Icon3DChart,
  Icon3DFlow,
} from "@/components/services/ds-3d-icons";
import { TECH_LOGOS } from "@/data/services/tech-logos";
import { Reveal } from "@/components/shared/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JanusEmblem } from "@/components/janus/emblem";
import { DsHero } from "@/components/services/ds-hero";
import { DsCrystal } from "@/components/services/ds-crystal";
import {
  ValueIconChart,
  ValueIconEye,
  ValueIconGauge,
  ValueIconNodes,
} from "@/components/services/ds-value-icons";

/* ============================================================
   Digital Systems — full service page (Task 29).
   One Business. One Connected System.
   All sections are namespaced under `.ds-page` / `.ds-*` —
   no other page or global component is affected.
   ============================================================ */

const easeOut = [0.22, 1, 0.36, 1] as const;

/* Deterministic reduced-motion read for this section — framer's
   useReducedMotion can capture a stale value during hydration, which
   would run this section's entrance/float animations for reduced-motion
   users. Reading the media query post-mount keeps the section settled. */
function useReducedMotionFixed() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = typeof window !== "undefined" ? window.matchMedia?.("(prefers-reduced-motion: reduce)") : undefined;
    if (!mq) return;
    const apply = () => setReduced(!!mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  return reduced;
}

/* ── shared header: electric-blue kicker (page accent language) ── */
function DsHead({
  kicker,
  headline,
  sub,
  center = false,
}: {
  kicker: L<string>;
  headline: L<string>;
  sub?: L<string>;
  center?: boolean;
}) {
  const { tr } = useLang();
  return (
    <Reveal className={center ? "flex flex-col items-center text-center" : undefined}>
      <div className={`mb-6 flex items-center gap-4 ${center ? "justify-center" : ""}`}>
        <span className="kicker text-electric">{tr(kicker)}</span>
        <span aria-hidden className="h-px w-14 bg-electric/40" />
      </div>
      <h2 className="font-display font-extrabold text-balance leading-[1.14] text-3xl sm:text-4xl lg:text-[2.6rem]">
        {tr(headline)}
      </h2>
      {sub && (
        <p className={`mt-6 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9 ${center ? "mx-auto" : ""}`}>
          {tr(sub)}
        </p>
      )}
    </Reveal>
  );
}

/* ════════════════ 1 — Trust / value strip ════════════════ */
const TRUST_ICONS: Record<string, LucideIcon> = {
  custom: SlidersHorizontal,
  integrated: Network,
  scalable: TrendingUp,
  support: LifeBuoy,
};

function DsTrustStrip() {
  const { tr } = useLang();
  return (
    <section aria-label={tr({ ar: "خصائص الخدمة", en: "Service traits" })} className="border-y" style={{ borderColor: "var(--border)" }}>
      <div className="container-site">
        <ul className="grid grid-cols-2 gap-px lg:grid-cols-4" style={{ background: "var(--border)" }}>
          {DS_PAGE.trust.map((t, i) => {
            const Icon = TRUST_ICONS[t.key] ?? Layers;
            return (
              <li key={t.key} className="flex items-center gap-3.5 bg-background px-5 py-5 sm:px-7 sm:py-6">
                <span className="ds-ico" aria-hidden>
                  <Icon className="size-4 sm:size-[18px]" strokeWidth={2} />
                </span>
                <span className="text-pretty text-[12.5px] font-bold leading-5 sm:text-sm">{tr(t.label)}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ════════════════ 2 — Problem ↔ Solution (reference-scale composition) ════════════════
   Task 32: wide horizontal two-panel composition per the approved reference.
   Solution panel LEFT in AR RTL (~60%): a large landscape laptop dashboard —
   the section's visual anchor — surrounded by six standalone 3D system icons
   on measured electric-blue paths. Problem panel RIGHT (~36%): four large,
   recognizable floating software windows joined only by broken amber
   fragments. All interface text is illustrative sample data, real HTML;
   decorative stages are aria-hidden. */

/* geometry helpers — same ray-exit technique as the hero stage (ds-hero.tsx);
   duplicated locally so the hero file stays untouched */
type Box = { l: number; t: number; r: number; b: number; cx: number; cy: number };

function boxIn(parent: DOMRect, rect: DOMRect): Box {
  return {
    l: rect.left - parent.left,
    t: rect.top - parent.top,
    r: rect.right - parent.left,
    b: rect.bottom - parent.top,
    cx: rect.left + rect.width / 2 - parent.left,
    cy: rect.top + rect.height / 2 - parent.top,
  };
}

/** point where a ray from inside `box` (direction tx,ty) exits its border */
function rayExit(px: number, py: number, tx: number, ty: number, b: Box): { x: number; y: number } | null {
  let tmin = -Infinity;
  let tmax = Infinity;
  if (tx !== 0) {
    const t1 = (b.l - px) / tx;
    const t2 = (b.r - px) / tx;
    tmin = Math.max(tmin, Math.min(t1, t2));
    tmax = Math.min(tmax, Math.max(t1, t2));
  } else if (px < b.l || px > b.r) return null;
  if (ty !== 0) {
    const t1 = (b.t - py) / ty;
    const t2 = (b.b - py) / ty;
    tmin = Math.max(tmin, Math.min(t1, t2));
    tmax = Math.min(tmax, Math.max(t1, t2));
  } else if (py < b.t || py > b.b) return null;
  if (tmax <= Math.max(0, tmin)) return null;
  return { x: px + tx * tmax, y: py + ty * tmax };
}

type Connector = { d: string; me: { x: number; y: number }; de: { x: number; y: number } };

/* ── BEFORE — the four isolated software windows (large, recognizable) ── */
const PROB_WINDOWS: {
  id: string;
  title: L<string>;
  cls: string;
  tilt: string;
}[] = [
  { id: "sheet", title: { ar: "جداول البيانات", en: "Spreadsheets" } as L<string>, cls: "start-[2%] top-0 w-[90%]", tilt: "-rotate-[1.6deg]" },
  { id: "chat", title: { ar: "المحادثات", en: "Team chats" } as L<string>, cls: "end-[2%] top-[25.8%] w-[90%]", tilt: "rotate-[1.5deg]" },
  { id: "orders", title: { ar: "الطلبات والمخزون", en: "Orders & stock" } as L<string>, cls: "start-[2%] top-[54.5%] w-[90%]", tilt: "rotate-[1.2deg]" },
  { id: "pos", title: { ar: "نقطة البيع", en: "POS terminal" } as L<string>, cls: "end-[2%] top-[78.6%] w-[88%]", tilt: "-rotate-[1.5deg]" },
];

/* broken amber fragments between the isolated windows — placed in the
   zigzag corner lanes so they stay visible beside the window edges */
const FRAG_BREAK_DASHES = [
  "M 8 22.4 L 4.4 24.8", "M 2.9 26.6 L 2 28.6",
  "M 92 51.2 L 95.4 53.4", "M 96.8 55.2 L 97.9 56.9",
  "M 8 74.6 L 4.4 76.9", "M 2.9 78.4 L 2.2 80.2",
];
const FRAG_BREAK_DOTS: [number, number][] = [
  [2.4, 25.9], [96.6, 55], [2.4, 79],
  [7, 20.9], [93, 49.6], [7, 73.1],
];

/* spreadsheet window content — visible rows, columns and layout */
const SHEET = {
  fx: { ar: "A2 · كمية المنتج", en: "A2 · product quantity" } as L<string>,
  foot: { ar: "3 أوراق · 128 صفًا", en: "3 sheets · 128 rows" } as L<string>,
  rows: [
    ["SKU-12", "12", "3", "480"],
    ["SKU-04", "8", "2", "320"],
    ["SKU-21", "15", "5", "750"],
  ] as string[][],
  amber: { r: 1, c: 1 },
};

/* chat window content — message bubbles and conversation structure */
const CHAT = {
  group: { ar: "فريق المتجر", en: "Store team" } as L<string>,
  msgs: [
    { dir: "in", text: { ar: "وصل طلب جديد #1041", en: "New order #1041" } as L<string>, time: "09:41" },
    { dir: "in", text: { ar: "الكمية غير محدثة في الجدول", en: "Quantity not updated in the sheet" } as L<string>, time: "09:42" },
    { dir: "out", text: { ar: "سأدخلها مرة أخرى", en: "I will re-enter it" } as L<string>, time: "09:42" },
  ],
  input: { ar: "اكتب رسالة…", en: "Type a message…" } as L<string>,
};

/* orders & inventory window — product rows, quantities, order status */
const ORDERS = {
  cols: [
    { ar: "المنتج", en: "Item" } as L<string>,
    { ar: "الكمية", en: "Qty" } as L<string>,
    { ar: "الحالة", en: "Status" } as L<string>,
  ],
  rows: [
    { name: { ar: "قميص قطن", en: "Cotton shirt" } as L<string>, qty: "×3", state: { ar: "مكتمل", en: "Done" } as L<string>, tone: "blue" },
    { name: { ar: "حزام جلد", en: "Leather belt" } as L<string>, qty: "×5", state: { ar: "قيد الانتظار", en: "Pending" } as L<string>, tone: "amber" },
    { name: { ar: "ساعة يد", en: "Wrist watch" } as L<string>, qty: "×2", state: { ar: "ناقص", en: "Short" } as L<string>, tone: "amber" },
  ],
  foot: { ar: "آخر مزامنة 09:12", en: "Last sync 09:12" } as L<string>,
};

/* POS window — transaction information and checkout */
const POS = {
  lines: [
    { name: { ar: "قميص قطن", en: "Cotton shirt" } as L<string>, qty: "×2", price: "180.00" },
    { name: { ar: "حقيبة جلد", en: "Leather bag" } as L<string>, qty: "×1", price: "450.00" },
  ],
  total: { ar: "الإجمالي", en: "Total" } as L<string>,
  pay: { ar: "إتمام البيع", en: "Complete sale" } as L<string>,
};

function ProbWindowBody({ id }: { id: string }) {
  const { tr } = useLang();

  if (id === "sheet") {
    return (
      <div>
        {/* formula bar */}
        <div className="flex items-center gap-1.5 rounded-md border px-2 py-[2.5px]" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--muted) 35%, transparent)" }}>
          <span className="font-mono text-[7px] font-bold italic text-muted-foreground">fx</span>
          <span className="truncate text-[7.5px] font-semibold text-muted-foreground">{tr(SHEET.fx)}</span>
        </div>
        {/* column letters */}
        <div className="mt-[4px] grid grid-cols-[24px_repeat(4,1fr)] gap-[2.5px]">
          <span />
          {["A", "B", "C", "D"].map((c) => (
            <span key={c} className="rounded-[3px] text-center font-mono text-[7px] font-bold text-muted-foreground" style={{ background: "color-mix(in srgb, var(--foreground) 7%, transparent)" }}>{c}</span>
          ))}
        </div>
        {/* data rows */}
        {SHEET.rows.map((row, ri) => (
          <div key={ri} className="mt-[2.5px] grid grid-cols-[24px_repeat(4,1fr)] gap-[2.5px]">
            <span className="rounded-[3px] text-center font-mono text-[7px] font-bold text-muted-foreground" style={{ background: "color-mix(in srgb, var(--foreground) 7%, transparent)" }}>{ri + 2}</span>
            {row.map((cell, ci) => {
              const hot = SHEET.amber.r === ri && SHEET.amber.c === ci;
              return (
                <span
                  key={ci}
                  className={`truncate rounded-[3px] border px-1 py-[1.5px] text-center font-mono text-[7.5px] font-semibold ${hot ? "" : "text-foreground/75"}`}
                  style={hot ? { borderColor: "rgba(200,146,46,0.45)", background: "rgba(200,146,46,0.10)", color: "#C8922E" } : { borderColor: "var(--border)" }}
                >
                  {cell}
                </span>
              );
            })}
          </div>
        ))}
        <p className="mt-[5px] border-t pt-[3px] font-mono text-[7px] font-semibold text-muted-foreground/75" style={{ borderColor: "var(--border)" }}>
          {tr(SHEET.foot)}
        </p>
      </div>
    );
  }

  if (id === "chat") {
    return (
      <div>
        {/* conversation header */}
        <div className="flex items-center gap-2 border-b pb-[5px]" style={{ borderColor: "var(--border)" }}>
          <span className="flex items-center gap-1" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[13px] rounded-full border" style={{ background: i === 0 ? "linear-gradient(135deg,#168CFF,#0B3A78)" : "color-mix(in srgb, var(--foreground) 14%, transparent)", borderColor: "var(--border)" }} />
            ))}
          </span>
          <span className="text-[8px] font-bold text-foreground/80">{tr(CHAT.group)}</span>
          <span className="ms-auto font-mono text-[7px] text-muted-foreground/70">09:42</span>
        </div>
        {/* message bubbles */}
        <div className="mt-[6px] space-y-[5px]">
          {CHAT.msgs.map((m, i) => (
            <div key={i} className={`flex ${m.dir === "in" ? "justify-start" : "justify-end"}`}>
              <div
                className="max-w-[78%] rounded-[10px] px-2.5 py-[3px]"
                style={m.dir === "in"
                  ? { background: "color-mix(in srgb, var(--muted) 52%, transparent)" }
                  : { background: "rgba(22,140,255,0.13)", border: "1px solid rgba(22,140,255,0.32)" }}
              >
                <p className={`text-[8px] font-semibold leading-[1.4] ${m.dir === "in" ? "text-foreground/75" : "text-[#168CFF]"}`}>
                  {tr(m.text)}
                  <span className="ms-1.5 font-mono text-[6px] font-normal text-muted-foreground/70">{m.time}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* input bar */}
        <div className="mt-[6px] flex items-center gap-1.5 rounded-full border px-2.5 py-[3.5px]" style={{ borderColor: "var(--border)" }}>
          <span className="min-w-0 flex-1 truncate text-[7.5px] font-semibold text-muted-foreground/85">{tr(CHAT.input)}</span>
          <span className="grid size-[15px] shrink-0 place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#168CFF,#0B3A78)" }}>
            <Send className="size-[8px]" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    );
  }

  if (id === "orders") {
    return (
      <div>
        <div className="grid grid-cols-[1fr_32px_58px] gap-1 border-b pb-[4px]" style={{ borderColor: "var(--border)" }}>
          {ORDERS.cols.map((c) => (
            <span key={c.en} className="text-[7px] font-bold text-muted-foreground/85">{tr(c)}</span>
          ))}
        </div>
        <div className="mt-[3px] space-y-[4px]">
          {ORDERS.rows.map((r) => (
            <div key={r.name.en} className="grid grid-cols-[1fr_32px_58px] items-center gap-1">
              <span className="truncate text-[8px] font-semibold text-foreground/80">{tr(r.name)}</span>
              <span className="font-mono text-[8px] font-bold text-foreground/70">{r.qty}</span>
              <span
                className="truncate rounded-full border px-1 py-[1.5px] text-center text-[6.5px] font-bold"
                style={r.tone === "amber"
                  ? { borderColor: "rgba(200,146,46,0.45)", background: "rgba(200,146,46,0.10)", color: "#C8922E" }
                  : { borderColor: "rgba(22,140,255,0.4)", background: "rgba(22,140,255,0.10)", color: "#168CFF" }}
              >
                {tr(r.state)}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-[5px] border-t pt-[3px] font-mono text-[6.5px] font-semibold text-muted-foreground/75" style={{ borderColor: "var(--border)" }}>
          {tr(ORDERS.foot)}
        </p>
      </div>
    );
  }

  /* POS */
  return (
    <div>
      <div className="space-y-[5px]">
        {POS.lines.map((l) => (
          <div key={l.name.en} className="flex items-center gap-2">
            <span className="truncate text-[8.5px] font-semibold text-foreground/85">{tr(l.name)}</span>
            <span className="font-mono text-[7.5px] font-bold text-muted-foreground">{l.qty}</span>
            <span className="ms-auto font-mono text-[8.5px] font-bold text-foreground/85">{l.price}</span>
          </div>
        ))}
      </div>
      <div className="mt-[6px] flex items-center gap-2 border-t pt-[5px]" style={{ borderColor: "var(--border)" }}>
        <span className="text-[8.5px] font-bold text-foreground/90">{tr(POS.total)}</span>
        <span className="ms-auto font-mono text-[11px] font-bold text-[#168CFF]">810.00</span>
      </div>
      <div className="mt-[7px] flex items-center justify-center gap-1.5 rounded-lg py-[5px] text-white" style={{ background: "linear-gradient(135deg,#168CFF,#0B3A78)" }}>
        <ShoppingCart className="size-[11px]" strokeWidth={2.2} />
        <span className="text-[8.5px] font-bold">{tr(POS.pay)}</span>
      </div>
    </div>
  );
}

function ProbWindow({ w }: { w: (typeof PROB_WINDOWS)[number] }) {
  const { tr } = useLang();
  return (
    <div className="ds-fwin">
      <div className="ds-fwin__bar">
        <span className="flex items-center gap-[4px]">
          <span className="ds-fwin__dot" />
          <span className="ds-fwin__dot" />
          <span className="ds-fwin__dot ds-fwin__dot--amber" />
        </span>
        <span className="ds-fwin__title">{tr(w.title)}</span>
      </div>
      <div className="ds-fwin__body">
        <ProbWindowBody id={w.id} />
      </div>
    </div>
  );
}

function FragStage() {
  const { lang } = useLang();
  const reduced = useReducedMotionFixed();
  return (
    <div aria-hidden className="ds-ps__stage relative mx-auto w-full max-w-[560px] xl:mx-0 xl:-mx-3 xl:max-w-none">
      {/* broken amber fragments — the only connections that exist */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full ${lang === "en" ? "-scale-x-100" : ""}`} fill="none">
        {FRAG_BREAK_DASHES.map((d, i) => (
          <path key={i} d={d} className="ds-brk" strokeWidth={2.4} vectorEffect="non-scaling-stroke" strokeDasharray="6 7" strokeLinecap="round" />
        ))}
        {FRAG_BREAK_DOTS.map(([cx, cy], i) => (
          <circle key={`d-${i}`} cx={cx} cy={cy} r={1.3} className="ds-brk__dot" />
        ))}
      </svg>
      {/* a subtle warning marker — supporting, never the main visual */}
      <span className="absolute start-[0.5%] top-[43%] z-30 grid size-7 place-items-center rounded-full" style={{ background: "rgba(200,146,46,0.10)", border: "1px solid rgba(200,146,46,0.35)" }}>
        <AlertTriangle className="size-3 text-[#C8922E]/85" strokeWidth={2} />
      </span>
      {/* the four isolated tools — each floats independently */}
      {PROB_WINDOWS.map((w, i) => (
        <div key={w.id} className={`absolute ${w.cls} ${w.tilt}`}>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.08 + i * 0.13, ease: easeOut }}
          >
            <motion.div
              animate={reduced ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 4.6 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
            >
              <ProbWindow w={w} />
            </motion.div>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

/* ── AFTER — the connected platform: one large landscape laptop dashboard ── */
const SOL = {
  title: { ar: "لوحة تحكم JANUS", en: "JANUS Control" } as L<string>,
  search: { ar: "بحث…", en: "Search…" } as L<string>,
  nav: [
    { icon: LayoutDashboard, label: { ar: "الرئيسية", en: "Home" } as L<string>, active: true },
    { icon: ShoppingCart, label: { ar: "المبيعات", en: "Sales" } as L<string> },
    { icon: Boxes, label: { ar: "المخزون", en: "Stock" } as L<string> },
    { icon: Users, label: { ar: "العملاء", en: "Clients" } as L<string> },
    { icon: Calendar, label: { ar: "الحجوزات", en: "Bookings" } as L<string> },
    { icon: BarChart3, label: { ar: "التقارير", en: "Reports" } as L<string> },
  ] as { icon: LucideIcon; label: L<string>; active?: boolean }[],
  settingsLabel: { ar: "الإعدادات", en: "Settings" } as L<string>,
  overview: { ar: "نظرة عامة على العمليات", en: "Operations overview" } as L<string>,
  live: { ar: "مباشر", en: "LIVE" } as L<string>,
  kpis: [
    { label: { ar: "مبيعات اليوم", en: "Sales today" } as L<string>, value: "48,250", delta: "+8.4%" },
    { label: { ar: "طلبات نشطة", en: "Active orders" } as L<string>, value: "312", delta: "+5.2%" },
    { label: { ar: "أصناف بالمخزون", en: "Stock items" } as L<string>, value: "1,248", delta: "+24" },
    { label: { ar: "عملاء جدد", en: "New clients" } as L<string>, value: "36", delta: "+9.1%" },
  ],
  chartTitle: { ar: "حركة المبيعات — آخر 7 أيام", en: "Sales movement — last 7 days" } as L<string>,
  days: ["13", "14", "15", "16", "17", "18", "19"],
  ordersTitle: { ar: "أحدث الطلبات والعملاء", en: "Latest orders & clients" } as L<string>,
  orders: [
    { id: "1042", who: { ar: "أحمد م.", en: "Ahmed M." } as L<string>, tone: "blue" },
    { id: "1041", who: { ar: "سارة ك.", en: "Sara K." } as L<string>, tone: "cyan" },
    { id: "1040", who: { ar: "محمد ع.", en: "Mohammed A." } as L<string>, tone: "blue" },
  ],
  stockTitle: { ar: "حالة المخزون", en: "Inventory status" } as L<string>,
  stock: [
    { name: "A-12", pct: 72 },
    { name: "B-04", pct: 46 },
    { name: "C-09", pct: 18 },
  ],
};

function SolutionDashboard() {
  const { tr, lang } = useLang();
  const reduced = useReducedMotionFixed();

  const pts = [22, 30, 26, 38, 33, 46, 56];
  const chart = (() => {
    const w = 300;
    const h = 66;
    const max = 64;
    const step = w / (pts.length - 1);
    const coords = pts.map((v, i) => [i * step, h - (v / max) * (h - 8) - 4] as const);
    const line = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
    const area = `${line} L ${w} ${h} L 0 ${h} Z`;
    return { line, area, coords, w, h };
  })();

  return (
    <div className="ds-dash">
      {/* titlebar — JANUS branding lives subtly inside the interface */}
      <div className="flex h-[23px] shrink-0 items-center gap-2 border-b px-2.5" style={{ borderColor: "var(--border)" }}>
        <span aria-hidden className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#168CFF]" />
          <span className="size-2 rounded-full bg-[#20CFFF]/70" />
          <span className="size-2 rounded-full bg-[#0B3A78]/60" />
        </span>
        <span className="truncate text-[9px] font-bold text-foreground/85">{tr(SOL.title)}</span>
        <span className="ms-auto hidden items-center gap-1 rounded-full border px-1.5 py-[2px] text-[7.5px] font-semibold text-muted-foreground sm:flex" style={{ borderColor: "var(--border)" }}>
          <Search className="size-2.5" strokeWidth={2.2} />
          {tr(SOL.search)}
        </span>
        <span aria-hidden className="relative grid size-5 place-items-center rounded-full text-foreground/70">
          <Bell className="size-3" strokeWidth={2} />
          <span className="absolute end-[2.5px] top-[2.5px] size-1 rounded-full bg-[#20CFFF]" />
        </span>
        <span aria-hidden className="grid size-5 place-items-center rounded-full text-[8px] font-bold text-white" style={{ background: "linear-gradient(135deg,#168CFF,#0B3A78)" }}>
          {lang === "ar" ? "ج" : "J"}
        </span>
      </div>

      <div className="flex">
        {/* sidebar navigation */}
        <div className="flex w-[42px] shrink-0 flex-col items-center gap-[4px] border-e py-[7px]" style={{ borderColor: "var(--border)" }}>
          <span className="mb-[2px] grid size-6 place-items-center p-[5px]">
            <JanusEmblem variant="mono" className="h-auto w-full" />
          </span>
          {SOL.nav.map((n) => {
            const NIcon = n.icon;
            return (
              <span
                key={n.label.en}
                title={tr(n.label)}
                className={`grid size-[28px] place-items-center rounded-lg ${n.active ? "bg-[rgba(22,140,255,0.16)] text-[#168CFF]" : "text-muted-foreground"}`}
              >
                <NIcon className="size-[15px]" strokeWidth={n.active ? 2.2 : 1.9} />
              </span>
            );
          })}
          <span title={tr(SOL.settingsLabel)} className="mt-auto grid size-[28px] place-items-center rounded-lg text-muted-foreground">
            <Settings className="size-[15px]" strokeWidth={1.9} />
          </span>
        </div>

        {/* main panel */}
        <div className="flex min-w-0 flex-1 flex-col justify-between p-[8px]">
          {/* overview header */}
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[9px] font-bold leading-tight text-foreground">{tr(SOL.overview)}</span>
            <span className="ms-auto flex shrink-0 items-center gap-1 rounded-full border px-1.5 py-[1.5px] text-[7px] font-bold text-[#168CFF]" style={{ borderColor: "rgba(22,140,255,0.45)", background: "rgba(22,140,255,0.1)" }}>
              <span className="size-1 animate-pulse rounded-full bg-[#20CFFF]" />
              {tr(SOL.live)}
            </span>
          </div>

          {/* KPI row: sales / orders / inventory / customers */}
          <div className="mt-[6px] grid grid-cols-4 gap-1.5">
            {SOL.kpis.map((k) => (
              <div key={k.label.en} className="min-w-0 rounded-lg border p-[6px]" style={{ borderColor: "var(--border)" }}>
                <p className="truncate text-[7px] font-semibold leading-none text-muted-foreground">{tr(k.label)}</p>
                <p className="mt-[3px] font-mono text-[11.5px] font-bold leading-none text-foreground">{k.value}</p>
                <p className="mt-[3px] flex items-center gap-0.5 font-mono text-[6px] font-bold leading-none text-[#20CFFF]">
                  <TrendingUp className="size-2" />
                  {k.delta}
                </p>
              </div>
            ))}
          </div>

          {/* analytics chart + orders & clients */}
          <div className="mt-[6px] flex gap-1.5">
            <div className="min-w-0 flex-[1.55] rounded-lg border p-[8px]" style={{ borderColor: "var(--border)" }}>
              <p className="truncate text-[8px] font-bold text-foreground/90">{tr(SOL.chartTitle)}</p>
              <svg viewBox={`0 0 ${chart.w} ${chart.h + 12}`} className="mt-1 w-full" aria-hidden>
                {[0.25, 0.5, 0.75, 1].map((f) => (
                  <line key={f} x1="0" x2={chart.w} y1={chart.h * f} y2={chart.h * f} stroke="currentColor" className="text-foreground/10" strokeWidth="0.7" strokeDasharray="2 4" />
                ))}
                <defs>
                  <linearGradient id="dspsChartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#168CFF" stopOpacity="0.30" />
                    <stop offset="100%" stopColor="#168CFF" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <motion.path
                  d={chart.area}
                  fill="url(#dspsChartFill)"
                  stroke="none"
                  initial={reduced ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.9 }}
                />
                <motion.path
                  d={chart.line}
                  fill="none"
                  stroke="#168CFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  initial={reduced ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.7, ease: "easeOut" }}
                />
                {chart.coords.map(([x, y], i) => (
                  <motion.circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="2.2"
                    fill="#20CFFF"
                    initial={reduced ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + i * 0.09 }}
                  />
                ))}
                {chart.coords.map(([x], i) => (
                  <text key={i} x={x} y={chart.h + 9} textAnchor="middle" fontSize="6" fill="currentColor" className="font-mono text-foreground/45">
                    {SOL.days[i]}
                  </text>
                ))}
              </svg>
            </div>
            <div className="hidden min-w-0 flex-1 rounded-lg border p-[8px] sm:block" style={{ borderColor: "var(--border)" }}>
              <p className="truncate text-[8px] font-bold text-foreground/90">{tr(SOL.ordersTitle)}</p>
              <ul className="mt-1 space-y-[5px]">
                {SOL.orders.map((o) => (
                  <li key={o.id} className="flex items-center gap-1.5">
                    <span className={`size-1.5 shrink-0 rounded-full ${o.tone === "cyan" ? "bg-[#20CFFF]" : "bg-[#168CFF]"}`} />
                    <span className="min-w-0 flex-1 truncate text-[8px] font-bold leading-none text-foreground/85">{tr(o.who)}</span>
                    <span className="font-mono text-[7px] font-bold text-foreground/55">#{o.id}</span>
                    <span className="shrink-0 font-mono text-[7px] font-bold text-[#20CFFF]">✓</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* inventory status strip */}
          <div className="mt-[6px] rounded-lg border p-[9px]" style={{ borderColor: "var(--border)" }}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <p className="shrink-0 truncate text-[8px] font-bold text-foreground/90">{tr(SOL.stockTitle)}</p>
              {SOL.stock.map((s) => (
                <span key={s.name} className="flex min-w-[64px] flex-1 items-center gap-1.5">
                  <span className="font-mono text-[7px] font-bold text-foreground/60">{s.name}</span>
                  <span className="h-[4px] min-w-[34px] flex-1 overflow-hidden rounded-full bg-[rgba(125,140,160,0.18)]">
                    <span className="block h-full rounded-full" style={{ width: `${s.pct}%`, background: "linear-gradient(90deg,#168CFF,#20CFFF)" }} />
                  </span>
                  <span className="font-mono text-[6.5px] font-bold text-foreground/50">{s.pct}%</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* the six standalone 3D modules — premium icon objects around the laptop */
type SolIcon3D = ComponentType<{ className?: string }>;
const SOL_MODULE_META: Record<string, { icon: SolIcon3D; value: L<string>; pos: string }> = {
  sales: { icon: Icon3DCart, value: { ar: "312 طلبًا اليوم", en: "312 orders today" } as L<string>, pos: "start-[0%] top-[1%]" },
  stock: { icon: Icon3DBoxes, value: { ar: "1,248 صنفًا", en: "1,248 items" } as L<string>, pos: "start-[0%] top-[37%]" },
  reports: { icon: Icon3DChart, value: { ar: "تقرير جاهز", en: "Report ready" } as L<string>, pos: "start-[0%] bottom-[2%]" },
  bookings: { icon: Icon3DCalendar, value: { ar: "96 حجزًا اليوم", en: "96 today" } as L<string>, pos: "end-[0%] top-[1%]" },
  clients: { icon: Icon3DClients, value: { ar: "8,410 ملفات", en: "8,410 profiles" } as L<string>, pos: "end-[0%] top-[37%]" },
  teams: { icon: Icon3DFlow, value: { ar: "سير عمل متصل", en: "Connected flow" } as L<string>, pos: "end-[0%] bottom-[2%]" },
};

function ConnectedStage() {
  const { tr, lang } = useLang();
  const reduced = useReducedMotionFixed();
  const nodes = DS_PAGE.solutionNodes;

  const stageRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<HTMLDivElement>(null);
  const modRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [links, setLinks] = useState<Connector[]>([]);
  const tilt = lang === "ar" ? 5 : -5;

  const measure = useCallback(() => {
    const stage = stageRef.current;
    const lid = lidRef.current;
    if (!stage || !lid) return;
    const sr = stage.getBoundingClientRect();
    if (sr.width < 10) return;
    const D = boxIn(sr, lid.getBoundingClientRect());
    const next: Connector[] = [];
    modRefs.current.forEach((m, i) => {
      if (!m) return;
      const r = m.getBoundingClientRect();
      if (r.width < 4) return; /* hidden at this breakpoint */
      const M = boxIn(sr, r);
      /* Port map: each module plugs into its own port on the lid's side
         edge, spread along the lid height so every cable is a deliberate
         60-90px diagonal (top row → upper side, bottom row → lower side,
         middle row sweeps away from its own band). */
      const leftSide = M.cx < D.cx;
      const row = M.cy < D.t + 40 ? "top" : M.cy > D.b - 40 ? "bottom" : "mid";
      const H = D.b - D.t;
      const ayF = row === "top" ? 0.3 : row === "bottom" ? 0.7 : leftSide ? 0.06 : 0.94;
      const ax = leftSide ? D.l : D.r;
      const ay = D.t + H * ayF;
      const dx = ax - M.cx;
      const dy = ay - M.cy;
      const alen = Math.hypot(dx, dy) || 1;
      const tx = dx / alen;
      const ty = dy / alen;
      const meBorder = rayExit(M.cx, M.cy, tx, ty, M);
      if (!meBorder) return;
      const me = { x: meBorder.x + tx * 4, y: meBorder.y + ty * 4 };
      const deIn = { x: ax, y: ay };
      const midx = (me.x + deIn.x) / 2;
      const midy = (me.y + deIn.y) / 2;
      /* gentle outward bow keeps the cable clear of the module label */
      const ox = M.cx - D.cx;
      const oy = M.cy - D.cy;
      const ol = Math.hypot(ox, oy) || 1;
      const bow = Math.min(14, Math.max(8, alen * 0.12));
      const cxq = midx + (ox / ol) * bow;
      const cyq = midy + (oy / ol) * bow;
      next.push({ d: `M ${me.x.toFixed(1)} ${me.y.toFixed(1)} Q ${cxq.toFixed(1)} ${cyq.toFixed(1)} ${deIn.x.toFixed(1)} ${deIn.y.toFixed(1)}`, me, de: deIn });
    });
    setLinks((prev) => {
      const a = JSON.stringify(prev);
      const b = JSON.stringify(next);
      if (a === b) return prev;
      return next;
    });
  }, []);

  useEffect(() => {
    measure();
    const timers = [140, 480, 1050, 1750, 2600, 3600].map((d) => window.setTimeout(measure, d));
    let ro: ResizeObserver | null = null;
    if (stageRef.current && "ResizeObserver" in window) {
      ro = new ResizeObserver(() => measure());
      ro.observe(stageRef.current);
      if (lidRef.current) ro.observe(lidRef.current);
      modRefs.current.forEach((m) => { if (m) ro.observe(m); });
    }
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      ro?.disconnect();
    };
  }, [lang, measure]);

  return (
    <div ref={stageRef} className="relative mt-9 xl:h-[632px] xl:-mx-4">
      {/* connector layer — measured after layout, beneath the laptop (xl) */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full overflow-visible xl:block" fill="none">
        {links.map((l, i) => (
          <g key={i} className="ds-conn" style={{ animationDelay: `${i * 90}ms` }}>
            <path d={l.d} className="ds-conn__halo" fill="none" strokeWidth={8} />
            <path d={l.d} className="ds-conn__line" fill="none" strokeWidth={3.6} />
            {!reduced && <path d={l.d} className="ds-conn__trail" fill="none" strokeWidth={3.2} />}
            <circle cx={l.me.x} cy={l.me.y} r={4} className="ds-conn__node" />
            <circle cx={l.de.x} cy={l.de.y} r={3.4} className="ds-conn__port" />
          </g>
        ))}
      </svg>

      {/* the laptop centerpiece — centered anchor (xl) / full width (below) */}
      <div className="relative z-10 mx-auto w-full max-w-[440px] xl:absolute xl:left-1/2 xl:top-[46%] xl:max-w-none xl:w-[440px] xl:-translate-x-1/2 xl:-translate-y-1/2 2xl:w-[470px]">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 40, rotateX: 15, rotateY: tilt * 1.4, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 6, rotateY: tilt, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.1, delay: 0.15, ease: easeOut }}
          style={{ transformPerspective: 1500 }}
          className="ds-lap"
        >
          <div ref={lidRef} className="ds-lap__lid">
            <span className="ds-lap__cam" aria-hidden />
            <div className="ds-lap__screen">
              <SolutionDashboard />
            </div>
          </div>
          <div className="ds-lap__base" aria-hidden>
            <span className="ds-lap__keys" />
            <span className="ds-lap__pad" />
          </div>
          <span className="ds-lap__glow" aria-hidden />
        </motion.div>
      </div>

      {/* the six standalone 3D modules — desktop surround */}
      {nodes.map((n, i) => {
        const meta = SOL_MODULE_META[n.key];
        const Icon = meta.icon;
        return (
          <motion.div
            key={n.key}
            ref={(el) => { modRefs.current[i] = el; }}
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.5 + i * 0.1, ease: easeOut }}
            className={`absolute z-20 hidden flex-col items-center text-center xl:flex ${meta.pos}`}
          >
            <motion.div
              animate={reduced ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 4.8 + (i % 3) * 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
              className="flex w-[96px] flex-col items-center gap-1.5"
            >
              <Icon className="ds-3dl ds-3dl--lg" />
              <span className="text-pretty text-[11px] font-bold leading-[1.4] text-foreground">{tr(n.label)}</span>
              <span className="font-mono text-[9.5px] font-bold leading-none text-muted-foreground">{tr(meta.value)}</span>
            </motion.div>
          </motion.div>
        );
      })}

      {/* compact composition (below xl): laptop + distribution bus + module grid */}
      <div className="mt-9 xl:hidden">
        <div className="mx-auto flex max-w-[440px] flex-col items-center" aria-hidden>
          <span className="ds-bus__stem" />
          <span className="ds-bus__dot" />
          <span className="ds-bus__line" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
          {nodes.map((n, i) => {
            const meta = SOL_MODULE_META[n.key];
            const Icon = meta.icon;
            return (
              <motion.div
                key={n.key}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.07, ease: easeOut }}
                className="flex flex-col items-center"
              >
                <span aria-hidden className="ds-chip__tick" />
                <Icon className="ds-3dl" />
                <span className="mt-1.5 text-pretty text-center text-[11px] font-bold leading-[1.4] text-foreground">{tr(n.label)}</span>
                <span className="mt-1 font-mono text-[9px] font-bold leading-none text-muted-foreground">{tr(meta.value)}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DsProblem() {
  const { tr } = useLang();
  return (
    <section className="section-pad">
      <div className="container-site">
        <DsHead kicker={DS_PAGE.problemKicker} headline={DS_PAGE.problemHeadline} sub={DS_PAGE.problemSub} />

        {/* BEFORE (RIGHT in AR, ~36%) · AFTER (LEFT in AR, ~60% — visually dominant) */}
        <div className="mt-12 grid items-stretch gap-8 xl:grid-cols-[minmax(0,36fr)_minmax(0,60fr)] xl:gap-12">
          {/* BEFORE — disconnected operations */}
          <Reveal className="min-w-0">
            <div className="ds-panel ds-panel--before h-full p-5 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-[#C8922E]" aria-hidden />
                <span className="text-[13px] font-bold text-foreground/60">{tr(DS_PAGE.challengeLabel)}</span>
              </div>
              <FragStage />
              <ul className="mt-7 divide-y" style={{ borderColor: "var(--border)" }}>
                {DS_PAGE.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                    <AlertTriangle className="mt-1 size-4 shrink-0 text-[#C8922E]/85" strokeWidth={2} aria-hidden />
                    <span className="text-pretty text-[13px] font-semibold leading-7 text-foreground/85 sm:text-sm sm:leading-7">{tr(c)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* AFTER — the JANUS connected system */}
          <Reveal className="min-w-0" delay={0.12}>
            <div className="ds-panel ds-panel--solution relative h-full overflow-hidden p-5 sm:p-6 xl:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-[var(--cyan-blue)]" aria-hidden />
                <span className="kicker text-electric">{tr(DS_PAGE.solutionKicker)}</span>
              </div>
              <h3 className="max-w-lg font-display text-2xl font-extrabold leading-snug text-balance sm:text-3xl">
                {tr(DS_PAGE.solutionTitle)}
              </h3>
              <p className="mt-3.5 max-w-xl text-pretty text-sm leading-8 text-muted-foreground sm:text-[15px]">
                {tr(DS_PAGE.solutionText)}
              </p>
              <ConnectedStage />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ════════════════ 3 — Systems showcase: six custom 3D illustrations (Task 33) ════════════════
   Premium card grid — title + approved description + the user-supplied transparent
   3D artwork as the dominant visual (object-contain, native aspect, no cropping).
   No decorative numbering, no competing mini icons; DOM order in RTL flows
   right→left so the top row reads: inventory, POS, bookings. */
function DsSystems() {
  const { tr } = useLang();
  return (
    <section id="ds-systems" className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site">
        <DsHead kicker={DS_PAGE.systemsKicker} headline={DS_PAGE.systemsHeadline} sub={DS_PAGE.systemsSub} />

        {/* the platform bus — shared connection line above the modules */}
        <div aria-hidden className="mt-14 mb-7 h-px w-full bg-gradient-to-r from-transparent via-electric/30 to-transparent" />

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DS_PAGE.systems.map((s, i) => (
            <Reveal key={s.key} delay={0.08 + i * 0.05} className="h-full">
              <article className="ds-show group h-full">
                {i < 3 && <span aria-hidden className="ds-show__tick" />}
                <div className="ds-show__body">
                  <h3 className="font-display text-xl font-bold leading-snug">{tr(s.title)}</h3>
                  <p className="mt-3 text-pretty text-sm leading-7 text-muted-foreground">{tr(s.desc)}</p>
                </div>
                <div className="ds-show__media">
                  <span aria-hidden className="ds-show__halo" />
                  <div className="ds-show__frame">
                    <Image
                      src={s.img}
                      alt={tr(s.alt)}
                      fill
                      sizes="(min-width: 1024px) 370px, (min-width: 768px) 45vw, 92vw"
                      className="ds-show__art object-contain"
                      draggable={false}
                    />
                  </div>
                </div>
                <span aria-hidden className="ds-show__link" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════ 4 — System capabilities — connected digital architecture ════════════════
   One central digital core — a faceted 3D crystal (DsCrystal) — orbited by
   seven floating glass panels: four core capabilities at the corners and
   three architecture panels framing the core. Curved SVG data streams with
   fine parallel strands, glowing endpoint nodes and travelling pulses
   connect every panel to the crystal. Desktop = full ring composition;
   tablet = condensed constellation; mobile = the same connected network
   rebased onto a tall two-column canvas — compact crystal at the top
   centre, seven floating glass panels in staggered pairs around and
   beneath it, curved strands branching from the crystal to every panel.
   Bottom — compact supporting value strip. */

/* panel identity: primary icon + mini overlay badge */
const NET_ICONS: Record<string, { primary: LucideIcon; mini: LucideIcon }> = {
  control: { primary: ShieldCheck, mini: User },
  visibility: { primary: BarChart3, mini: TrendingUp },
  automation: { primary: Workflow, mini: RefreshCw },
  integration: { primary: Webhook, mini: Database },
  "arch-access": { primary: Users, mini: ShieldCheck },
  "arch-operations": { primary: Network, mini: Cpu },
  "arch-data": { primary: Database, mini: Cloud },
};

/* — desktop ring geometry (viewBox 1140×720; crystal centre 570,350) —
   Each stream: main strand + two fine parallel echoes + source/endpoint
   nodes + a travelling pulse (SMIL, gated by reduced motion). */
const NET_PATHS_LG: { d: string; echoA: string; echoB: string; s: [number, number]; e: [number, number] }[] = [
  /* upper-left corner → control (inner-edge mid approach) */
  { d: "M436,258 C414,238 404,196 398,152", echoA: "translate(6,5)", echoB: "translate(-6,-5)", s: [436, 258], e: [398, 152] },
  /* upper-right corner → visibility */
  { d: "M704,258 C726,238 736,196 742,152", echoA: "translate(-6,5)", echoB: "translate(6,-5)", s: [704, 258], e: [742, 152] },
  /* left flank → access & permissions */
  { d: "M432,348 C390,330 348,354 298,346", echoA: "translate(0,6.5)", echoB: "translate(0,-6.5)", s: [432, 348], e: [298, 346] },
  /* right flank → operations layer */
  { d: "M708,348 C750,330 792,354 842,346", echoA: "translate(0,6.5)", echoB: "translate(0,-6.5)", s: [708, 348], e: [842, 346] },
  /* lower-left corner → automation (top-edge centre approach) */
  { d: "M446,446 C400,464 340,470 278,478", echoA: "translate(6,-5)", echoB: "translate(-6,5)", s: [446, 446], e: [278, 478] },
  /* lower-right corner → integration */
  { d: "M694,446 C740,464 800,470 862,478", echoA: "translate(-6,-5)", echoB: "translate(6,5)", s: [694, 446], e: [862, 478] },
  /* culet → data & integrations foundation */
  { d: "M570,520 C570,534 570,548 570,566", echoA: "translate(6.5,0)", echoB: "translate(-6.5,0)", s: [570, 520], e: [570, 566] },
];

/* — tablet constellation geometry (viewBox 768×820; crystal 384,197) — */
const NET_PATHS_MD: { d: string; s: [number, number]; e: [number, number] }[] = [
  { d: "M289,198 C260,188 240,194 219,198", s: [289, 198], e: [219, 198] },
  { d: "M479,198 C508,188 528,194 549,198", s: [479, 198], e: [549, 198] },
  { d: "M300,238 C252,280 240,350 230,404", s: [300, 238], e: [230, 404] },
  { d: "M468,238 C516,280 528,350 538,404", s: [468, 238], e: [538, 404] },
  { d: "M289,232 C170,310 122,470 134,660", s: [289, 232], e: [134, 660] },
  { d: "M384,318 C384,420 384,540 384,660", s: [384, 318], e: [384, 660] },
  { d: "M479,232 C598,310 646,470 634,660", s: [479, 232], e: [634, 660] },
];

/* — mobile constellation geometry (viewBox 390×760; crystal gem centre 195,75) —
   The desktop ring adapted to a tall canvas: the compact crystal sits at
   the top centre, the first pair of glass panels flanks it, two further
   pairs stagger down the two columns, and the seventh panel closes the
   network as a centred foundation node. Every strand leaves the crystal's
   surface (crown arcs / lower flanks / culet streams) and lands on the
   edge of a real panel — curved, luminous, with parallel echo filaments. */
const NET_PATHS_SM: { d: string; echoA: string; echoB: string; s: [number, number]; e: [number, number] }[] = [
  /* crown arc → row-1 left panel top edge (control, LTR base) */
  { d: "M184,34 C152,10 112,22 100,64", echoA: "translate(5,-3)", echoB: "translate(-5,3)", s: [184, 34], e: [100, 64] },
  /* crown arc → row-1 right panel top edge (visibility, LTR base) */
  { d: "M206,34 C238,10 278,24 290,70", echoA: "translate(-5,-3)", echoB: "translate(5,3)", s: [206, 34], e: [290, 70] },
  /* lower-left flank → row-2 left panel inner edge (arch-access) */
  { d: "M176,110 C172,175 168,240 163,284", echoA: "translate(4.5,0)", echoB: "translate(-4.5,0)", s: [176, 110], e: [163, 284] },
  /* lower-right flank → row-2 right panel inner edge (arch-operations) */
  { d: "M214,110 C218,175 222,246 227,290", echoA: "translate(-4.5,0)", echoB: "translate(4.5,0)", s: [214, 110], e: [227, 290] },
  /* culet-left stream → row-3 left panel inner edge (automation) */
  { d: "M188,128 C176,215 172,330 170,400 C168,436 163,452 159,476", echoA: "translate(3.5,0)", echoB: "translate(-3.5,0)", s: [188, 128], e: [159, 476] },
  /* culet-right stream → row-3 right panel inner edge (integration) */
  { d: "M202,128 C214,215 218,330 220,400 C222,436 228,466 231,470", echoA: "translate(-3.5,0)", echoB: "translate(3.5,0)", s: [202, 128], e: [231, 470] },
  /* culet centre stream → centred foundation node (arch-data) */
  { d: "M195,137 C189,250 202,460 195,640", echoA: "translate(4.5,0)", echoB: "translate(-4.5,0)", s: [195, 137], e: [195, 640] },
];

/* — one floating glass panel (icon + title + description) — */
function DsNetPanel({ panel, index }: { panel: (typeof DS_PAGE.capabilitiesNetwork)[number]; index: number }) {
  const { tr } = useLang();
  const icons = NET_ICONS[panel.key] ?? { primary: Network, mini: Cpu };
  const Primary = icons.primary;
  const Mini = icons.mini;
  return (
    <li className={`dsnet__slot dsnetp--${panel.key}`} data-kind={panel.kind}>
      <Reveal as="div" className={`dsnet__panel dsnet__panel--${panel.kind}`} delay={0.1 + index * 0.055}>
        <span className="dsnet__pico" aria-hidden>
          <Primary className="dsnet__pico-main" strokeWidth={2} />
          <span className="dsnet__pico-mini">
            <Mini className="size-[11px]" strokeWidth={2.4} />
          </span>
        </span>
        <h4 className="dsnet__ptitle">{tr(panel.title)}</h4>
        <p className="dsnet__pdesc">{tr(panel.desc)}</p>
      </Reveal>
    </li>
  );
}

/* — the connected network stage: crystal core + streams + panels — */
function DsNetwork() {
  const reduced = useReducedMotionFixed();
  const uid = useId().replace(/:/g, "");
  const strand = `dsn-strand${uid}`;
  const amb = `dsn-amb${uid}`;
  return (
    <div className="dsnet">
      {/* desktop ring — ambient environment + connection streams */}
      <svg className="dsnet__net dsnet__net--lg" viewBox="0 0 1140 720" preserveAspectRatio="none" aria-hidden>
        <defs>
          <radialGradient id={strand} gradientUnits="userSpaceOnUse" cx="570" cy="350" r="340">
            <stop offset="0%" className="dsn-strand-a" />
            <stop offset="52%" className="dsn-strand-b" />
            <stop offset="100%" className="dsn-strand-c" />
          </radialGradient>
          <radialGradient id={amb} cx="50%" cy="50%" r="50%">
            <stop offset="0%" className="dsn-amb-a" />
            <stop offset="100%" className="dsn-amb-b" />
          </radialGradient>
        </defs>
        {/* atmospheric technical environment: orbital guides + core ambience */}
        <ellipse className="dsnet__ring" cx="570" cy="350" rx="336" ry="176" />
        <ellipse className="dsnet__ring dsnet__ring--outer" cx="570" cy="350" rx="402" ry="212" />
        <ellipse cx="570" cy="350" rx="252" ry="206" fill={`url(#${amb})`} />
        {NET_PATHS_LG.map((p, i) => (
          <g key={i} className="dsnet__conn">
            <path className="dsnet__strand dsnet__strand--echo" d={p.d} transform={p.echoA} stroke={`url(#${strand})`} />
            <path className="dsnet__strand dsnet__strand--echo" d={p.d} transform={p.echoB} stroke={`url(#${strand})`} />
            <path className="dsnet__strand" d={p.d} stroke={`url(#${strand})`} />
            <circle className="dsnet__node dsnet__node--src" cx={p.s[0]} cy={p.s[1]} r="2.4" />
            <circle className="dsnet__node" cx={p.e[0]} cy={p.e[1]} r="3" />
            {!reduced && (
              <circle className="dsnet__pulse" r="2.7">
                <animateMotion dur={`${5.2 + (i % 3) * 1.35}s`} begin={`${-i * 1.15}s`} repeatCount="indefinite" path={p.d} />
              </circle>
            )}
          </g>
        ))}
      </svg>

      {/* mobile constellation — two-column network around the crystal */}
      <svg className="dsnet__net dsnet__net--sm" viewBox="0 0 390 796" preserveAspectRatio="none" aria-hidden>
        <defs>
          <radialGradient id={`sm${strand}`} gradientUnits="userSpaceOnUse" cx="195" cy="80" r="300">
            <stop offset="0%" className="dsn-strand-a" />
            <stop offset="52%" className="dsn-strand-b" />
            <stop offset="100%" className="dsn-strand-c" />
          </radialGradient>
          <radialGradient id={`sm${amb}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" className="dsn-amb-a" />
            <stop offset="100%" className="dsn-amb-b" />
          </radialGradient>
        </defs>
        {/* atmosphere: gem orbit guide + core ambience */}
        <ellipse className="dsnet__ring" cx="195" cy="76" rx="36" ry="72" />
        <ellipse cx="195" cy="92" rx="118" ry="95" fill={`url(#sm${amb})`} />
        {NET_PATHS_SM.map((p, i) => (
          <g key={i} className="dsnet__conn">
            <path className="dsnet__strand dsnet__strand--echo" d={p.d} transform={p.echoA} stroke={`url(#sm${strand})`} />
            <path className="dsnet__strand dsnet__strand--echo" d={p.d} transform={p.echoB} stroke={`url(#sm${strand})`} />
            <path className="dsnet__strand" d={p.d} stroke={`url(#sm${strand})`} />
            <circle className="dsnet__node dsnet__node--src" cx={p.s[0]} cy={p.s[1]} r="2.1" />
            <circle className="dsnet__node" cx={p.e[0]} cy={p.e[1]} r="2.6" />
            {!reduced && (
              <circle className="dsnet__pulse" r="2.4">
                <animateMotion dur={`${5 + (i % 3) * 1.3}s`} begin={`${-i * 0.85}s`} repeatCount="indefinite" path={p.d} />
              </circle>
            )}
          </g>
        ))}
      </svg>

      {/* tablet constellation — simplified streams */}
      <svg className="dsnet__net dsnet__net--md" viewBox="0 0 768 820" preserveAspectRatio="none" aria-hidden>
        <defs>
          <radialGradient id={`md${strand}`} gradientUnits="userSpaceOnUse" cx="384" cy="200" r="330">
            <stop offset="0%" className="dsn-strand-a" />
            <stop offset="52%" className="dsn-strand-b" />
            <stop offset="100%" className="dsn-strand-c" />
          </radialGradient>
          <radialGradient id={`md${amb}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" className="dsn-amb-a" />
            <stop offset="100%" className="dsn-amb-b" />
          </radialGradient>
        </defs>
        <ellipse cx="384" cy="200" rx="196" ry="150" fill={`url(#md${amb})`} />
        {NET_PATHS_MD.map((p, i) => (
          <g key={i} className="dsnet__conn">
            <path className="dsnet__strand dsnet__strand--echo" d={p.d} transform="translate(0,5.5)" stroke={`url(#md${strand})`} />
            <path className="dsnet__strand" d={p.d} stroke={`url(#md${strand})`} />
            <circle className="dsnet__node dsnet__node--src" cx={p.s[0]} cy={p.s[1]} r="2.2" />
            <circle className="dsnet__node" cx={p.e[0]} cy={p.e[1]} r="2.8" />
            {!reduced && (
              <circle className="dsnet__pulse" r="2.5">
                <animateMotion dur={`${5.4 + (i % 3) * 1.2}s`} begin={`${-i * 0.9}s`} repeatCount="indefinite" path={p.d} />
              </circle>
            )}
          </g>
        ))}
      </svg>

      {/* ambient luminous motes drifting through the network */}
      <span className="dsnet__motes" aria-hidden>
        <i /><i /><i /><i /><i /><i />
      </span>

      {/* the central digital core */}
      <div className="dsnet__core">
        <Reveal as="div" className="dsnet__corewrap" delay={0.14} y={34}>
          <DsCrystal />
        </Reveal>
      </div>

      {/* seven connected capability + architecture panels */}
      <ol className="dsnet__slots">
        {DS_PAGE.capabilitiesNetwork.map((p, i) => (
          <DsNetPanel key={p.key} panel={p} index={i} />
        ))}
      </ol>
    </div>
  );
}

function DsCapabilities() {
  const { tr } = useLang();
  return (
    <section className="ds-caps section-pad">
      <div className="container-site">
        <DsHead
          kicker={DS_PAGE.capabilitiesKicker}
          headline={DS_PAGE.capabilitiesHeadline}
          sub={DS_PAGE.capabilitiesSub}
          center
        />

        <Reveal delay={0.06} className="mt-14 lg:mt-16">
          <DsNetwork />
        </Reveal>

        {/* compact supporting value strip */}
        <Reveal delay={0.1} className="mt-12 lg:mt-14">
          <ul className="ds-capstrip">
            {DS_PAGE.capabilitiesValueStrip.map((v) => (
              <li key={v.key} className="ds-capstrip__item">
                <span className="ds-capstrip__check" aria-hidden>
                  <Check className="size-[13px]" strokeWidth={2.8} />
                </span>
                {tr(v.label)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════ 5 — Benefits / value (glassmorphism) ════════════════ */

/* premium duotone marks — one per approved benefit */
const BENE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  efficiency: ValueIconGauge,
  decisions: ValueIconChart,
  control: ValueIconEye,
  flexibility: ValueIconNodes,
};

/* Layered JANUS technical backdrop — connected nodes, circuit
   traces, fine flowing data lines and a soft radial blue bloom
   behind the glass cards. Pure inline SVG + CSS classes: the
   theme-aware stroke tints live in globals.css (.ds-value__net
   .* groups), so this stays one lightweight decorative layer
   fully independent from the cards. Direction-neutral for
   RTL/LTR. Decorative only — aria-hidden at the wrapper. */
function DsValueBg() {
  return (
    <div className="ds-value__bg" aria-hidden>
      <svg className="ds-value__net" viewBox="0 0 1440 920" preserveAspectRatio="xMidYMid slice" focusable="false">
        {/* A · subtle technical grid */}
        <defs>
          <pattern id="ds-value-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path className="vgrid-line" d="M56 0 H0 V56" fill="none" strokeWidth="1" />
          </pattern>
        </defs>
        <rect className="vgrid" x="0" y="0" width="1440" height="920" fill="url(#ds-value-grid)" />

        {/* B · circuit language — refined traces with terminal pads */}
        <g className="vtraces" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-20 118 H186 L232 164 H318" />
          <path d="M186 164 L214 192 H288" />
          <path d="M1460 96 H1218 L1174 140 H1086" />
          <path d="M1218 140 L1246 168 H1318" />
          <path d="M-20 806 H150 L192 764 H286" />
          <path d="M1460 852 H1236 L1194 810 H1120" />
          <path d="M74 268 V452 L106 484 V588" />
          <path d="M1366 268 V452 L1334 484 V588" />
        </g>
        <g className="vpads">
          <rect x="312" y="158" width="12" height="12" rx="3" />
          <rect x="282" y="186" width="12" height="12" rx="3" />
          <rect x="1074" y="134" width="12" height="12" rx="3" />
          <rect x="1312" y="162" width="12" height="12" rx="3" />
          <rect x="280" y="758" width="12" height="12" rx="3" />
          <rect x="1114" y="804" width="12" height="12" rx="3" />
          <circle cx="74" cy="268" r="5" />
          <circle cx="106" cy="588" r="5" />
          <circle cx="1366" cy="268" r="5" />
          <circle cx="1334" cy="588" r="5" />
        </g>

        {/* C · connected digital network — nodes + fine links,
            kept toward the flanks so the card field stays clean */}
        <g className="vnets">
          {/* left cluster */}
          <path d="M74 180 L152 122 L226 212 L96 336 L184 428 L244 562 L74 664 L152 762 L244 562" />
          <path d="M74 180 L96 336 L74 664" />
          {/* right cluster */}
          <path d="M1368 172 L1296 122 L1218 220 L1346 342 L1256 432 L1198 570 L1368 682 L1290 772 L1198 570" />
          <path d="M1368 172 L1346 342 L1368 682" />
          {/* top constellations above the heading zone */}
          <path d="M498 92 L662 152 L834 96 L990 162 L1152 110 L990 162" />
          <path d="M498 92 L834 96 L1152 110" />
          {/* sparse whisper links across the card field */}
          <path d="M244 562 L420 660 M1198 570 L1020 660" />
          <path d="M74 664 L152 762 M1368 682 L1290 772" />
        </g>
        <g className="vnodes">
          <circle cx="74" cy="180" r="3.4" />
          <circle cx="152" cy="122" r="4.4" />
          <circle cx="226" cy="212" r="2.6" />
          <circle cx="96" cy="336" r="3" />
          <circle cx="184" cy="428" r="4.6" />
          <circle cx="244" cy="562" r="3.2" />
          <circle cx="74" cy="664" r="4.2" />
          <circle cx="152" cy="762" r="2.6" />
          <circle cx="1368" cy="172" r="3.4" />
          <circle cx="1296" cy="122" r="4.4" />
          <circle cx="1218" cy="220" r="2.6" />
          <circle cx="1346" cy="342" r="3" />
          <circle cx="1256" cy="432" r="4.6" />
          <circle cx="1198" cy="570" r="3.2" />
          <circle cx="1368" cy="682" r="4.2" />
          <circle cx="1290" cy="772" r="2.6" />
          <circle cx="498" cy="92" r="2.4" />
          <circle cx="662" cy="152" r="3.4" />
          <circle cx="834" cy="96" r="2.4" />
          <circle cx="990" cy="162" r="3.2" />
          <circle cx="1152" cy="110" r="2.4" />
        </g>

        {/* D · thin flowing data lines (drift gated by reduced-motion) */}
        <g className="vflows" fill="none">
          <path d="M-20 96 C300 58 700 132 1460 84" />
          <path d="M-20 252 C360 208 900 304 1460 228" />
          <path d="M-20 716 C400 668 900 764 1460 700" />
          <path d="M-20 876 C300 834 800 906 1460 852" />
        </g>

        {/* E · small illuminated connection points */}
        <g className="vdots">
          <circle cx="318" cy="164" r="2.2" />
          <circle cx="1086" cy="140" r="2.2" />
          <circle cx="286" cy="764" r="2.2" />
          <circle cx="1120" cy="810" r="2.2" />
          <circle cx="662" cy="152" r="2.2" />
          <circle cx="226" cy="212" r="2" />
          <circle cx="1256" cy="432" r="2" />
          <circle cx="834" cy="96" r="2" />
        </g>
        <g className="vdots-twinkle">
          <circle cx="152" cy="122" r="2.6" />
          <circle cx="1296" cy="122" r="2.6" />
          <circle cx="990" cy="162" r="2.4" />
          <circle cx="184" cy="428" r="2.6" />
          <circle cx="1256" cy="432" r="2.6" />
          <circle cx="74" cy="664" r="2.6" />
        </g>
      </svg>
    </div>
  );
}

function DsBenefits() {
  const { tr } = useLang();
  return (
    <section className="ds-value section-pad border-t" style={{ borderColor: "var(--border)" }}>
      <DsValueBg />
      <div className="container-site">
        <DsHead kicker={DS_PAGE.benefitsKicker} headline={DS_PAGE.benefitsHeadline} center />

        <div className="ds-value__grid">
          {DS_PAGE.benefits.map((b, i) => {
            const Icon = BENE_ICONS[b.key] ?? Layers;
            return (
              <Reveal key={b.key} delay={i * 0.08} className="h-full">
                <article className="ds-value__card">
                  <span className="ds-value__icon" aria-hidden>
                    <Icon className="ds-value__glyph" />
                  </span>
                  <h3 className="ds-value__title font-display text-lg font-bold leading-snug">{tr(b.title)}</h3>
                  <p className="ds-value__desc text-pretty text-sm leading-7 text-muted-foreground">{tr(b.desc)}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ════════════════ 6 — How we build your system (journey) ════════════════ */

/** Task 38 — ONE unified premium glass card holds all six stages. The old
 *  duplicated desktop/mobile markup (two <ol>s) is collapsed into ONE
 *  semantic list; cyan-blue checkmarks in translucent circular glass chips
 *  replace the numbered steps (no 01–06 anywhere). Responsive 3×2 → 2×3 →
 *  1×6 grid lives INSIDE the single container, separated by fine hairlines. */
function DsJourney() {
  const { tr } = useLang();
  const stages = DS_PAGE.journey;
  return (
    <section className="ds-journey section-pad">
      <div className="container-site">
        <DsHead kicker={DS_PAGE.journeyKicker} headline={DS_PAGE.journeyHeadline} sub={DS_PAGE.journeySub} />

        <Reveal delay={0.1} className="mt-14 lg:mt-16">
          <ol className="ds-proc">
            {stages.map((st, i) => (
              <Reveal as="li" key={st.title.en} delay={0.12 + i * 0.07} className="ds-proc__item">
                <div className="ds-proc__row">
                  <span className="ds-proc__check" aria-hidden>
                    <Check className="ds-proc__tick" strokeWidth={2.6} />
                  </span>
                  <h3 className="font-display text-[15.5px] font-bold leading-snug">{tr(st.title)}</h3>
                </div>
                <p className="ds-proc__desc text-pretty text-[13px] leading-7 text-muted-foreground">{tr(st.desc)}</p>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════ 7 — Technology stack (marquee) ════════════════ */

/** Task 38 — authentic brand-mark renderer for TECH_LOGOS entries
 *  (simple / multi / gradient). `light` marks (near-black originals such as
 *  Next.js, GitHub, MariaDB) take currentColor so the surrounding token
 *  flips them navy on the light theme / ivory on the dark theme; colored
 *  brands keep their official brand fills. No invented artwork. */
function DsLogoMark({ name, className }: { name: string; className?: string }) {
  const gid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const logo = TECH_LOGOS[name];
  if (!logo) return null;
  if (logo.kind === "simple") {
    return (
      <svg viewBox="0 0 24 24" role="img" aria-hidden className={className}>
        <path d={logo.path} fill={logo.light ? "currentColor" : `#${logo.hex}`} />
      </svg>
    );
  }
  if (logo.kind === "multi") {
    return (
      <svg viewBox={logo.viewBox} role="img" aria-hidden className={className}>
        {logo.paths.map((p, i) => (
          <path
            key={i}
            d={p.d}
            fill={p.light ? "currentColor" : p.fill}
            stroke={p.stroke}
            strokeWidth={p.strokeWidth}
            strokeLinecap={p.linecap}
            strokeLinejoin={p.linejoin}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox={logo.viewBox} role="img" aria-hidden className={className}>
      {logo.paths.map((p, i) => (
        <linearGradient key={i} id={`${gid}-g${i}`} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2}>
          <stop offset="0%" stopColor={p.from} />
          <stop offset="100%" stopColor={p.to} />
        </linearGradient>
      ))}
      {logo.paths.map((p, i) => (
        <path key={i} d={p.d} fill={`url(#${gid}-g${i})`} />
      ))}
    </svg>
  );
}

type MarqueeItem = { label: string; mark: string };

/** Curated ecosystem, organized in two balanced lanes (frontend/UI +
 *  backend/servers, then databases/APIs/tools). XAMPP appears as what it
 *  is — a local development environment. REST APIs is an architecture
 *  concept, not a brand: rendered with the established neutral connectivity
 *  glyph (no official logo exists and none is invented). */
const MARQUEE_LANES: { dur: number; items: MarqueeItem[] }[] = [
  {
    dur: 52,
    items: [
      { label: "Next.js", mark: "Next.js" },
      { label: "React", mark: "React" },
      { label: "TypeScript", mark: "TypeScript" },
      { label: "JavaScript", mark: "JavaScript" },
      { label: "Tailwind CSS", mark: "Tailwind CSS" },
      { label: "HTML5", mark: "HTML" },
      { label: "CSS3", mark: "CSS" },
      { label: "Vite", mark: "Vite" },
      { label: "Node.js", mark: "Node.js" },
      { label: "PHP", mark: "PHP" },
      { label: "Laravel", mark: "Laravel" },
      { label: "Apache HTTP Server", mark: "Apache HTTP Server" },
      { label: "XAMPP", mark: "XAMPP" },
    ],
  },
  {
    dur: 76,
    items: [
      { label: "PostgreSQL", mark: "PostgreSQL" },
      { label: "MySQL", mark: "MySQL" },
      { label: "MariaDB", mark: "MariaDB" },
      { label: "SQLite", mark: "SQLite" },
      { label: "MongoDB", mark: "MongoDB" },
      { label: "Redis", mark: "Redis" },
      { label: "REST APIs", mark: "" },
      { label: "GraphQL", mark: "GraphQL" },
      { label: "Git", mark: "Git" },
      { label: "GitHub", mark: "GitHub" },
      { label: "Docker", mark: "Docker" },
      { label: "Postman", mark: "Postman" },
      { label: "VS Code", mark: "VS Code" },
      { label: "npm", mark: "npm" },
      { label: "Composer", mark: "Composer" },
    ],
  },
];

function MarqueeTile({ item }: { item: MarqueeItem }) {
  return (
    <li className="ds-marq__tile">
      <span className="ds-marq__mark" aria-hidden>
        {item.mark ? (
          <DsLogoMark name={item.mark} className="ds-marq__svg" />
        ) : (
          <Webhook className="ds-marq__svg ds-marq__svg--glyph" strokeWidth={1.7} />
        )}
      </span>
      <span className="ds-marq__name">{item.label}</span>
    </li>
  );
}

/** Continuous right-to-left marquee lane. Each track carries a duplicated
 *  set (aria-hidden) so the CSS translateX(0 → -50%) loop is seamless —
 *  no gaps, no jumps, no pauses. The viewport pins direction to ltr: the
 *  physical motion is right-to-left in BOTH language modes, matching the
 *  approved direction, while Latin technology labels keep natural flow.
 *  Under prefers-reduced-motion the lanes become a static, wrapped grid. */
function MarqueeLane({ lane }: { lane: { dur: number; items: MarqueeItem[] } }) {
  return (
    <div className="ds-marq__viewport">
      <div className="ds-marq__track" style={{ ["--ds-marq-dur"]: `${lane.dur}s` } as CSSProperties}>
        <ul className="ds-marq__set">
          {lane.items.map((item) => (
            <MarqueeTile key={item.label} item={item} />
          ))}
        </ul>
        <ul className="ds-marq__set ds-marq__set--dup" aria-hidden="true">
          {lane.items.map((item) => (
            <MarqueeTile key={item.label} item={item} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function DsTech() {
  const { tr } = useLang();
  return (
    <section className="ds-techsec section-pad border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site">
        <DsHead kicker={DS_PAGE.techKicker} headline={DS_PAGE.techHeadline} sub={DS_PAGE.techSub} center />

        <Reveal delay={0.12}>
          <div className="ds-marq mt-14 lg:mt-16">
            {MARQUEE_LANES.map((lane, i) => (
              <MarqueeLane key={i} lane={lane} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-[12.5px] font-medium leading-6 text-muted-foreground">
            {tr(DS_PAGE.techNote)}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════ 8 — Why JANUS ════════════════ */

/** Task 38 — larger, centered, visually strong icons: each differentiator
 *  carries its meaning in a glass tile (≈50px glyph) centered above the
 *  title, with centered heading + description below. No numbered cards. */
const WHY_ICONS: Record<string, LucideIcon> = {
  first: ScanSearch,
  tailored: SlidersHorizontal,
  scalable: Network,
  partner: Handshake,
};

function DsWhy() {
  const { tr } = useLang();
  return (
    <section className="section-pad">
      <div className="container-site">
        <DsHead kicker={DS_PAGE.whyKicker} headline={DS_PAGE.whyHeadline} sub={DS_PAGE.whySub} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16">
          {DS_PAGE.why.map((w, i) => {
            const Icon = WHY_ICONS[w.key] ?? Network;
            return (
              <Reveal key={w.key} delay={0.1 + i * 0.08} className="h-full">
                <article className="ds-whyc group">
                  <span className="ds-whyc__tile" aria-hidden>
                    <Icon className="ds-whyc__glyph" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold leading-snug">{tr(w.title)}</h3>
                  <p className="mt-3 text-pretty text-sm leading-7 text-muted-foreground">{tr(w.desc)}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ════════════════ 9 — FAQ ════════════════ */
function DsFaq() {
  const { tr } = useLang();
  return (
    <section className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site mx-auto max-w-3xl">
        <Reveal>
          <div className="mb-7 flex items-center gap-4">
            <span className="kicker text-electric">{tr(DS_PAGE.faqKicker)}</span>
            <span aria-hidden className="h-px w-14 bg-electric/40" />
          </div>
          <h2 className="font-display font-extrabold text-balance text-3xl sm:text-4xl">{tr(DS_PAGE.faqHeadline)}</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <Accordion type="single" collapsible className="mt-10">
            {DS_PAGE.faq.map((item, i) => (
              <AccordionItem key={i} value={`ds-item-${i}`} className="border-b" style={{ borderColor: "var(--border)" }}>
                <AccordionTrigger className="py-6 text-start font-display text-lg font-bold leading-snug transition-colors hover:text-electric hover:no-underline sm:text-xl [&[data-state=open]]:text-electric">
                  {tr(item.q)}
                </AccordionTrigger>
                <AccordionContent className="pb-7 text-pretty text-[15px] leading-8 text-muted-foreground">
                  {tr(item.a)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════ 10 — Final CTA ════════════════ */
function DsFinalCta() {
  const { tr } = useLang();
  const reduced = useReducedMotion();
  return (
    <section className="ds-cta relative overflow-hidden">
      <div className="container-site relative z-[2] flex flex-col items-center gap-7 py-20 text-center sm:py-24 lg:py-28">
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.86 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="ds-cta__emblem"
          aria-hidden
        >
          <JanusEmblem variant="duo" className="w-16 sm:w-[72px]" />
        </motion.div>
        <Reveal>
          <span className="kicker text-electric">{tr(DS_PAGE.ctaKicker)}</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="max-w-3xl font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
            {tr(DS_PAGE.ctaHeadline)}
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="max-w-xl text-pretty text-base leading-8 opacity-80 sm:text-lg sm:leading-9">
            {tr(DS_PAGE.ctaSub)}
          </p>
        </Reveal>
        <Reveal delay={0.22}>
          <Link href="/contact" className="btn-janus active:scale-[0.98]">
            <span className="sweep" aria-hidden />
            {tr(DS_PAGE.ctaBtn)}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════ page composition ════════════════ */
export function DsPage() {
  return (
    <div className="ds-page">
      <DsHero />
      <DsTrustStrip />
      <DsProblem />
      <DsSystems />
      <DsCapabilities />
      <DsBenefits />
      <DsJourney />
      <DsTech />
      <DsWhy />
      <DsFaq />
      <DsFinalCta />
    </div>
  );
}
