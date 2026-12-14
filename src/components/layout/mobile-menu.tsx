"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { NAV_ITEMS } from "@/data/navigation";
import { LangSwitcher as FlagLangSwitcher } from "./navbar";
import { UI } from "@/data/ui";
import { JanusLogo } from "@/components/janus/logo";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { tr, lang, setLang } = useLang();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          /* §4.3 mobile menu: slides in from the right, items stagger
             (kept below). 260ms, site ease. */
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.26, ease: easeOut }}
          className="fixed inset-0 z-[60] flex flex-col bg-background lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={tr(UI.menu)}
        >
          {/* Header */}
          <div className="container-site flex h-20 items-center justify-between">
            <JanusLogo compact />
            <button
              type="button"
              aria-label={tr(UI.close)}
              onClick={onClose}
              className="grid size-10 place-items-center rounded-sm text-foreground transition-colors hover:text-gold"
            >
              <X className="size-5" strokeWidth={2} />
            </button>
          </div>

          {/* Links */}
          <nav
            aria-label="Mobile"
            className="container-site flex-1 overflow-y-auto pb-10 pt-6"
          >
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: lang === "ar" ? -24 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: easeOut }}
                  className="border-b"
                  style={{ borderColor: "var(--border)" }}
                >
                  {item.children ? (
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded(expanded === item.href ? null : item.href)
                        }
                        aria-expanded={expanded === item.href}
                        className="flex w-full items-center justify-between py-5 text-start"
                      >
                        <span className="font-display text-2xl font-bold">
                          {tr(item.label)}
                        </span>
                        <ChevronDown
                          className={cn(
                            "size-5 text-gold transition-transform duration-300",
                            expanded === item.href && "rotate-180",
                          )}
                          strokeWidth={2}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === item.href && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: easeOut }}
                            className="overflow-hidden"
                          >
                            {item.children
                              .filter((child) => child.href !== "/marketing")
                              .map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={onClose}
                                  className="block py-3 text-[15px] font-semibold text-muted-foreground transition-colors hover:text-gold"
                                >
                                  {tr(child.label)}
                                </Link>
                              </li>
                            ))}
                            {item.href === "/about" && (
                              <li>
                                <Link
                                  href={item.href}
                                  onClick={onClose}
                                  className="mt-1 inline-block py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-gold"
                                >
                                  {tr(UI.about)}
                                </Link>
                              </li>
                            )}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="block py-5 font-display text-2xl font-bold transition-colors hover:text-gold"
                    >
                      {tr(item.label)}
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Bottom controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5, ease: easeOut }}
            className="container-site flex items-center justify-between border-t py-6"
            style={{ borderColor: "var(--border)" }}
          >
            <FlagLangSwitcher variant="menu" />

            <button
              type="button"
              aria-label={tr(UI.theme)}
              onClick={() => {
                const el = document.documentElement;
                const isDark = el.classList.contains("dark");
                el.classList.toggle("dark", !isDark);
              }}
              className="grid size-11 place-items-center rounded-sm border text-foreground transition-colors hover:text-gold"
              style={{ borderColor: "var(--border)" }}
            >
              <Sun className="size-5 dark:hidden" strokeWidth={1.75} />
              <Moon className="hidden size-5 dark:block" strokeWidth={1.75} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
