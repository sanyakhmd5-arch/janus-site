"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, MessageCircle, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { FOOTER_NAV } from "@/data/navigation";
import { JanusLogo } from "@/components/janus/logo";
import { observeReveal } from "@/lib/reveal-observer";

export function Footer({
  whatsapp = "201284539192",
}: {
  /** Public WhatsApp number — settings-driven (admin §9.7), with the
      site-wide approved default as fallback. */
  whatsapp?: string;
}) {
  const { tr, lang } = useLang();
  const pathname = usePathname();
  const ref = useRef<HTMLElement | null>(null);

  /* §4.3 footer: calm fade-in entrance (shared reveal observer),
     no continuous animations. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeReveal(el);
  }, []);

  return (
    <footer
      ref={ref}
      data-rv
      className="footer-rv relative mt-auto border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:py-20">
        {/* Brand */}
        <div className="md:col-span-5">
          <JanusLogo className="mb-7" />
          <div aria-hidden="true" className="flex items-center gap-3">
            <span className="brand-rule h-px w-12" />
            <span className="brand-diamond size-1.5 rotate-45" />
            <span className="brand-rule brand-rule--end h-px w-12" />
          </div>
          <p
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="mt-6 max-w-sm text-pretty text-start text-sm leading-7 text-muted-foreground"
          >
            {tr({
              ar: "نجمع بين الاستراتيجية والتقنية والإبداع والتسويق لبناء علامات وتجارب رقمية مصممة للنمو.",
              en: "We bring together strategy, technology, creativity, and marketing to build brands and digital experiences designed for growth.",
            })}
          </p>

          {/* Verified contact channels only (Task 47 §11 — no invented ones) */}
          <div className="mt-6 flex flex-col items-start gap-3">
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-[#25D367]"
            >
              <MessageCircle className="size-4" strokeWidth={1.9} aria-hidden="true" />
              {tr({
                ar: "واتساب — تواصل مباشر",
                en: "WhatsApp — direct message",
              })}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              <Send className="size-4" strokeWidth={1.9} aria-hidden="true" />
              {tr({
                ar: "تواصل معنا عبر صفحة الاتصال",
                en: "Contact us through the contact page",
              })}
            </Link>
          </div>
        </div>

        {/* Columns — grouped two-up on mobile, twelve-column grid on desktop */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:contents">
        {FOOTER_NAV.map((col) => (
          <nav
            key={col.title.ar}
            aria-label={tr(col.title)}
            className="md:col-span-2"
          >
            <h3 className="kicker mb-5 text-gold">{tr(col.title)}</h3>
            <ul className="space-y-3">
              {col.links.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "link-underline text-sm text-muted-foreground transition-colors hover:text-gold",
                        active && "text-gold",
                      )}
                    >
                      {tr(link.label)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
        </div>

        <div className="md:col-span-1" />
      </div>

      {/* Legal bar */}
      <div className="border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-[12.5px] text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} JANUS.{" "}
            {tr({ ar: "جميع الحقوق محفوظة.", en: "All rights reserved." })}
          </p>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="transition-colors hover:text-gold">
                {tr({ ar: "سياسة الخصوصية", en: "Privacy Policy" })}
              </Link>
              <Link href="/terms" className="transition-colors hover:text-gold">
                {tr({ ar: "الشروط والأحكام", en: "Terms & Conditions" })}
              </Link>
              {/* Discreet dashboard entry (staged admin prompt §Phase 1).
                  Owner-only login link: generic label, nofollow, no
                  credentials, emails, or access details ever revealed.
                  Opens in a top-level tab: admin pages send
                  X-Frame-Options: DENY (anti-clickjacking), which makes
                  in-iframe navigation fail with "refused to connect". */}
              {/* plain label — the public footer carries no link or arrow
                  to the dashboard (owner review) */}
              <span className="inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground opacity-70">
                <Lock className="size-3" strokeWidth={1.9} aria-hidden="true" />
                <span>{tr({ ar: "الإدارة", en: "Admin" })}</span>
              </span>
            </div>
            {/* Authorship attribution (audit §3.3) — discreet DOM text in the
                footer, exact approved wording, readable in both themes. */}
            <span
              dir="ltr"
              lang="en"
              className="footer-credit"
              title="Designed & Developed by Eng. Marwan Mohamed Ahmed Ali"
            >
              Designed &amp; Developed by Eng. Marwan Mohamed Ahmed Ali
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
