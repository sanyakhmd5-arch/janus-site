"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shapes, Palette, Languages, Printer, Layers, BookOpen, Package, Share2, Presentation, FileOutput,
  Maximize2, Info,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { GD_PAGE, type GdCapability, type GdWork } from "@/data/services/gd-page";
import { Reveal, staggerParent, staggerChild } from "@/components/shared/reveal";
import styles from "./gd-page.module.css";

/* ==================================================================
   Section 3 — Creative Services: six premium visual cards.
   Each card = photographic stage (4:3) + title + description.
   The image IS the visual (no generic icon placeholders).
   Staggered reveal; hover = lift + border glow + image scale.
   ================================================================== */
export function GdServices() {
  const { tr } = useLang();
  return (
    <section className="section-pad" aria-labelledby="gd-services-title">
      <div className="container-site">
        <div className={styles.gdSecHead}>
          <span className={`kicker ${styles.gdKicker}`}>{tr(GD_PAGE.servicesKicker)}</span>
          <h2 id="gd-services-title" className={styles.gdH2}>{tr(GD_PAGE.servicesTitle)}</h2>
          <p className={styles.gdSecDesc}>{tr(GD_PAGE.servicesDesc)}</p>
        </div>
        <motion.div
          className={styles.gdSvc__grid}
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {GD_PAGE.services.map((svc) => (
            <motion.article key={svc.id} variants={staggerChild} className={styles.gdSvc__card} data-gd="svc-card">
              <div className={styles.gdSvc__stage}>
                <Image
                  src={svc.image}
                  alt={tr(svc.imageAlt)}
                  width={1024}
                  height={768}
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 30vw"
                />
                <span className={styles.gdSvc__bar} aria-hidden><span /><span /><span /></span>
              </div>
              <div className={styles.gdSvc__body}>
                <h3 className={styles.gdSvc__title}>{tr(svc.title)}</h3>
                <p className={styles.gdSvc__desc}>{tr(svc.desc)}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ==================================================================
   Section 4 — Creative Portfolio: asymmetric editorial grid,
   FUNCTIONAL category filters, hover overlays and a lightbox.
   Content integrity: every piece is a CONCEPT DESIGN SAMPLE —
   labeled as such, never presented as client work.
   ================================================================== */

function PortfolioCard({ work, onOpen }: { work: GdWork; onOpen: (w: GdWork) => void }) {
  const { tr } = useLang();
  return (
    <motion.button
      layout
      type="button"
      data-gd="pf-item"
      className={`${styles.gdPf__item} ${work.wide ? styles.gdPf__itemWide : ""}`}
      onClick={() => onOpen(work)}
      aria-label={`${tr(work.title)} — ${tr(GD_PAGE.portfolioLabel)}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image
        src={work.image}
        alt={tr(work.imageAlt)}
        width={1448}
        height={1086}
        sizes={work.wide
          ? "(max-width: 639px) 92vw, (max-width: 1023px) 92vw, 46vw"
          : "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 22vw"}
      />
      <span className={styles.gdPf__concept}>{tr(GD_PAGE.portfolioLabel)}</span>
      <span className={styles.gdPf__overlay}>
        <span className={styles.gdPf__overlayCat}>{tr(work.category)}</span>
        <span className={styles.gdPf__overlayTitle}>{tr(work.title)}</span>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: "rgba(245,242,234,0.8)" }}>
          <Maximize2 className="size-3.5" strokeWidth={1.75} aria-hidden />
          {tr({ ar: "عرض الصورة", en: "View image" })}
        </span>
      </span>
    </motion.button>
  );
}

export function GdPortfolio() {
  const { tr } = useLang();
  const [filter, setFilter] = useState("all");
  const [openWork, setOpenWork] = useState<GdWork | null>(null);

  const items = GD_PAGE.portfolio.filter((w) => filter === "all" || w.categoryKey === filter);

  /* Keyboard accessibility: Escape closes the lightbox (works alongside
     the close button + backdrop click). */
  useEffect(() => {
    if (!openWork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenWork(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openWork]);

  return (
    <section className="section-pad" aria-labelledby="gd-portfolio-title">
      <div className="container-site">
        <div className={styles.gdSecHead}>
          <span className={`kicker ${styles.gdKicker}`}>{tr(GD_PAGE.portfolioKicker)}</span>
          <h2 id="gd-portfolio-title" className={styles.gdH2}>{tr(GD_PAGE.portfolioTitle)}</h2>
          <p className={styles.gdSecDesc}>{tr(GD_PAGE.portfolioDesc)}</p>
        </div>

        <div className={styles.gdPf__filters} role="group" aria-label={tr({ ar: "تصفية المعرض", en: "Filter the showcase" })}>
          {GD_PAGE.portfolioFilters.map((f) => (
            <button
              key={f.key}
              type="button"
              className={styles.gdPf__filter}
              data-gd="pf-filter"
              data-active={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {tr(f.label)}
            </button>
          ))}
        </div>

        <motion.div layout className={styles.gdPf__grid}>
          <AnimatePresence mode="popLayout">
            {items.map((w) => (
              <PortfolioCard key={w.id} work={w} onOpen={setOpenWork} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex justify-center">
          <span className={styles.gdPf__note}>
            <Info className="size-3.5" strokeWidth={1.75} aria-hidden />
            {tr(GD_PAGE.portfolioNote)}
          </span>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {openWork && (
            <motion.div
              key="gd-lightbox"
              className="fixed inset-0 z-[70] grid place-items-center bg-[rgba(3,10,22,0.82)] p-4 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenWork(null)}
              role="dialog"
              aria-modal="true"
              aria-label={tr(openWork.title)}
            >
              <motion.div
                className={styles.gdPf__lightbox}
                initial={{ scale: 0.94, opacity: 0, y: 14 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={openWork.image}
                  alt={tr(openWork.imageAlt)}
                  width={1448}
                  height={1086}
                  sizes="92vw"
                  style={{ width: "100%", height: "auto" }}
                />
                <div className={styles.gdPf__lightboxBar}>
                  <span className={styles.gdPf__lightboxTitle}>{tr(openWork.title)}</span>
                  <span className={styles.gdPf__lightboxCat}>
                    {tr(openWork.category)} · {tr(GD_PAGE.portfolioLabel)}
                  </span>
                </div>
              </motion.div>
              <button
                type="button"
                onClick={() => setOpenWork(null)}
                className="absolute top-5 grid size-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
                style={{ insetInlineEnd: 20 }}
                aria-label={tr({ ar: "إغلاق", en: "Close" })}
                autoFocus
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ==================================================================
   Section 5 — Creative Capabilities: ten modular studio tiles.
   Each tile: line icon chip + title + a miniature specimen strip
   (tiny brand-application preview). No plain text bullets.
   ================================================================== */

const CAP_ICONS: Record<GdCapability["icon"], typeof Shapes> = {
  mark: Shapes,
  palette: Palette,
  bilingual: Languages,
  print: Printer,
  layers: Layers,
  book: BookOpen,
  cover: Package,
  share: Share2,
  slides: Presentation,
  export: FileOutput,
};

export function GdCapabilities() {
  const { tr } = useLang();
  return (
    <section className="section-pad" aria-labelledby="gd-caps-title">
      <div className="container-site">
        <div className={styles.gdSecHead}>
          <span className={`kicker ${styles.gdKicker}`}>{tr(GD_PAGE.capsKicker)}</span>
          <h2 id="gd-caps-title" className={styles.gdH2}>{tr(GD_PAGE.capsTitle)}</h2>
          <p className={styles.gdSecDesc}>{tr(GD_PAGE.capsDesc)}</p>
        </div>
        <motion.div
          className={styles.gdCaps__grid}
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {GD_PAGE.capabilities.map((cap, i) => {
            const Icon = CAP_ICONS[cap.icon];
            return (
              <motion.div key={cap.id} variants={staggerChild} className={styles.gdCaps__tile} data-gd="cap">
                <span className={styles.gdCaps__iconChip}>
                  <Icon className="size-5" strokeWidth={1.6} aria-hidden />
                </span>
                <h3 className={styles.gdCaps__tileTitle}>{tr(cap.title)}</h3>
                <span className={styles.gdCaps__spec} aria-hidden>
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
