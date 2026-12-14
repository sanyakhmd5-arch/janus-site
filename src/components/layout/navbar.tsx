"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Moon, Sun, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { NAV_ITEMS, SERVICE_GROUPS } from "@/data/navigation";
import { UI } from "@/data/ui";
import { JanusLogo } from "@/components/janus/logo";
import { MobileMenu } from "./mobile-menu";

function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle dark / light theme"
      onClick={() => {
        const el = document.documentElement;
        const isDark = el.classList.contains("dark");
        el.classList.toggle("dark", !isDark);
        try {
          localStorage.setItem("theme", !isDark ? "dark" : "light");
        } catch {}
      }}
      className="grid size-10 place-items-center rounded-sm text-foreground/80 transition-colors hover:text-gold"
    >
      <Sun className="size-[18px] hidden dark:block" strokeWidth={1.75} />
      <Moon className="size-[18px] dark:hidden" strokeWidth={1.75} />
    </button>
  );
}

/** Egypt flag — shown while the site is in ENGLISH (the language you can
 *  switch TO, per Task-52 §09: the flag advertises the NEXT language). */
function FlagEgypt() {
  return (
    <svg
      viewBox="0 0 60 40"
      className="block h-[15px] w-[22px] rounded-[1.5px] ring-1 ring-black/25"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="60" height="13.333" fill="#CE1126" />
      <rect y="13.333" width="60" height="13.334" fill="#F5F5F5" />
      <rect y="26.667" width="60" height="13.333" fill="#1A1A1A" />
      <g fill="#C09300">
        <circle cx="29.7" cy="14.1" r="1.15" />
        <path d="M30.8 13.7l1.35.42-1.35.42z" />
        <path d="M27.6 15.6h4.8l-.55 5.1q-1.85 1.55-3.7 0z" />
        <path d="M27.5 15.9q-3.1-2.15-5.7-.7 1.5.25 2.1.95-1.85.25-2.7 1.3 3.2-.7 5.35 1.1z" />
        <path d="M32.5 15.9q3.1-2.15 5.7-.7-1.5.25-2.1.95 1.85.25 2.7 1.3-3.2-.7-5.35 1.1z" />
        <path d="M29 21.2h2l.55 2.1h-3.1z" />
        <rect x="27.1" y="23.7" width="5.8" height=".85" rx=".35" />
      </g>
    </svg>
  );
}

/** UK flag — shown while the site is in ARABIC (English is available as
 *  the next language — Task-52 §09 flag-display mapping). */
function FlagUK() {
  return (
    <svg
      viewBox="0 0 60 40"
      className="block h-[15px] w-[22px] rounded-[1.5px] ring-1 ring-black/25"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="ukf-s">
          <path d="M0 0v40h60V0z" />
        </clipPath>
        <clipPath id="ukf-t">
          <path d="M30 20h30v20zM30 20v20H0zM30 20H0V0zM30 20V0h30z" />
        </clipPath>
      </defs>
      <g clipPath="url(#ukf-s)">
        <path d="M0 0v40h60V0z" fill="#012169" />
        <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="6.667" />
        <path
          d="M0 0l60 40M60 0L0 40"
          clipPath="url(#ukf-t)"
          stroke="#C8102E"
          strokeWidth="4.445"
        />
        <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13.333" />
        <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="8" />
      </g>
    </svg>
  );
}

/** Flag flip switcher — shows the flag of the language you can switch TO
 *  (AR active → UK flag; EN active → Egypt flag); clicking flips the card
 *  and switches to the other language (approved reference interaction). */
export function LangSwitcher({
  className,
  variant = "default",
}: {
  className?: string;
  /** `menu` — always-visible size used inside the mobile menu (Task 47 §6). */
  variant?: "default" | "menu";
}) {
  const { lang, setLang } = useLang();
  const [flipping, setFlipping] = useState(false);

  const toggle = () => {
    if (flipping) return;
    setFlipping(true);
    setLang(lang === "ar" ? "en" : "ar");
    window.setTimeout(() => setFlipping(false), 420);
  };

  return (
    <button
      type="button"
      aria-label={
        lang === "ar"
          ? "التبديل إلى الإنجليزية — Switch to English"
          : "Switch to Arabic — التبديل إلى العربية"
      }
      title={
        lang === "ar"
          ? "التبديل إلى الإنجليزية — Switch to English"
          : "Switch to Arabic — التبديل إلى العربية"
      }
      onClick={toggle}
      className={cn(
        "group relative items-center justify-center overflow-hidden rounded-sm border transition-all duration-300",
        "hover:border-electric/70 hover:shadow-[0_0_20px_-6px_rgba(22,140,255,0.65)]",
        variant === "menu" ? "h-11 w-[56px] flex" : "h-10 w-[52px] hidden sm:flex",
        className,
      )}
      style={{ borderColor: "var(--border)" }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{ background: "var(--card)" }}
      />
      <motion.span
        className="relative block"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipping ? 180 : 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        {lang === "ar" ? <FlagUK /> : <FlagEgypt />}
      </motion.span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[3px] start-[5px] end-[5px] h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(22,140,255,0.85), transparent)",
        }}
      />
    </button>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active =
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <Link
      href={href}
      data-active={active}
      className={cn(
        "link-underline relative py-2 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors",
        active ? "text-gold" : "text-foreground/85 hover:text-foreground",
      )}
    >
      {label}
      {/* §4.3 navbar: the active indicator MOVES between items — one
          shared layout animation, 300ms (framer layoutId). */}
      {active && (
        <motion.span
          layoutId="janus-nav-indicator"
          className="nav-active-ind"
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

export function Navbar() {
  const { tr } = useLang();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus when the route changes (render-time adjustment).
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  /* §4.3 navbar: hide on scroll down / show on scroll up (240ms,
     translateY(-100%)); after 40px the background densifies + blurs. */
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 160 && y > lastY + 4) setHidden(true);
      else if (y < lastY - 4 || y <= 160) setHidden(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openWith = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  };
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  return (
    <>
      <header
        className={cn(
          "janus-nav fixed inset-x-0 top-0 z-50 border-b",
          hidden && "nav-hidden",
          scrolled
            ? "is-scrolled border-b backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
          /* GD page only — contextual scope hook for the light-hero frosted
             header (see globals.css). Absent on every other route; dark theme
             and scrolled behavior are untouched. */
          pathname.startsWith("/services/graphic-design") && "gd-hero-scope",
        )}
        style={
          scrolled
            ? { borderColor: "var(--border)", background: "var(--navbar-bg)" }
            : undefined
        }
      >
        <nav
          aria-label="Main"
          className="container-site flex h-20 items-center justify-between"
        >
          <JanusLogo compact />

          {/* Desktop nav */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              if (!item.children) {
                return (
                  <li key={item.href}>
                    <NavLink href={item.href} label={tr(item.label)} />
                  </li>
                );
              }
              const open = openMenu === item.href;
              const isServices = item.href === "/services";
              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => openWith(item.href)}
                  onMouseLeave={closeSoon}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-haspopup="true"
                    className={cn(
                      "relative flex items-center gap-1.5 py-2 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors",
                      active || open
                        ? "text-gold"
                        : "text-foreground/85 hover:text-foreground",
                    )}
                    onClick={() => {
                      if (open) {
                        // already open (e.g. via hover) — treat click as "go to hub"
                        router.push(item.href);
                      } else {
                        setOpenMenu(item.href);
                      }
                    }}
                    onFocus={() => openWith(item.href)}
                  >
                    {tr(item.label)}
                    <ChevronDown
                      className={cn(
                        "size-3.5 transition-transform duration-300",
                        open && "rotate-180",
                      )}
                      strokeWidth={2.5}
                    />
                    {/* §4.3: shared moving active indicator (300ms layout) */}
                    {active && (
                      <motion.span
                        layoutId="janus-nav-indicator"
                        className="nav-active-ind"
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        onMouseEnter={() => openWith(item.href)}
                        onMouseLeave={closeSoon}
                        className="absolute top-full z-50 hidden lg:block"
                        style={{ insetInlineStart: 0 }}
                      >
                        {isServices ? (
                          <div
                            className="mt-2 rounded-sm border bg-popover/95 p-2 shadow-[0_40px_80px_-40px_rgba(2,8,20,0.85)] backdrop-blur-xl w-[620px]"
                            style={{ borderColor: "var(--border)" }}
                          >
                            <div className="grid grid-cols-2 gap-1.5">
                              {SERVICE_GROUPS.map((group) => (
                                <div
                                  key={tr(group.title)}
                                  className="rounded-sm p-2"
                                  style={{ background: "var(--secondary)" }}
                                >
                                  <div className="mb-1.5 px-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-gold">
                                    {tr(group.title)}
                                  </div>
                                  <ul>
                                    {group.items.map((child) => (
                                      <li key={child.href}>
                                        <Link
                                          href={child.href}
                                          className="group/svc flex items-baseline justify-between gap-3 rounded-sm px-2.5 py-2 transition-colors hover:bg-gold/[0.07]"
                                        >
                                          <span className="text-[13.5px] font-bold leading-snug">
                                            {tr(child.label)}
                                          </span>
                                          <span
                                            aria-hidden="true"
                                            className="mt-1 hidden h-px w-5 shrink-0 bg-gold/40 transition-all duration-300 group-hover/svc:w-8 group-hover/svc:bg-gold/80 max-[1279px]:hidden"
                                          />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                            <Link
                              href="/services"
                              className="flex items-center justify-between rounded-sm px-3 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-gold transition-colors hover:bg-gold/[0.07]"
                            >
                              {tr(UI.allServices)}
                              <ChevronDown
                                className="size-3.5 -rotate-90 rtl:rotate-90"
                                strokeWidth={2.5}
                              />
                            </Link>
                          </div>
                        ) : (
                          <div
                            className="mt-2 rounded-sm border bg-popover/95 p-2 shadow-[0_40px_80px_-40px_rgba(2,8,20,0.85)] backdrop-blur-xl w-[240px]"
                            style={{ borderColor: "var(--border)" }}
                          >
                            <ul>
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    className="group/about flex flex-col gap-0.5 rounded-sm px-3 py-2.5 transition-colors hover:bg-gold/[0.07]"
                                  >
                                    <span className="text-[13.5px] font-bold leading-snug">
                                      {tr(child.label)}
                                    </span>
                                    <span className="text-[12px] leading-5 text-muted-foreground">
                                      {tr(child.desc)}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-4">
            <LangSwitcher className="hidden sm:flex" />
            <ThemeToggle />
            <button
              type="button"
              aria-label={tr(UI.menu)}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="grid size-10 place-items-center rounded-sm text-foreground transition-colors hover:text-gold lg:hidden"
            >
              <Menu className="size-5" strokeWidth={2} />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
