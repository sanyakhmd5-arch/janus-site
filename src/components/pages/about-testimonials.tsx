"use client";

/* =====================================================================
   /about — Client Testimonials section.
   Real, approved data only. `approvedTestimonials` starts EMPTY: we do
   not fabricate social proof (no invented names, quotes, avatars,
   ratings, or placeholder companies).

   Empty state (production today): illustrative artwork + honest note +
   "Share Your Experience" → /contact. No autoplay, no fake controls.

   Slider (activates only with real data):
   - Horizontal RTL track, real transform motion, 5s cadence.
   - 3 cards desktop / 2 tablet / 1 mobile (+ peek of the next card).
   - Pause on hover & focus & hidden tab; stop after manual touch/drag
     until the user explicitly re-enables autoplay.
   - prefers-reduced-motion: no autoplay, instant transitions, manual
     navigation stays available.
   - One card / everything fits: no timer, no controls.
   - Index is clamped (never scrolls into empty space), focus is never
     stolen, no per-slide aria-live announcements.
   - Timers / listeners are cleaned up on unmount.
   ===================================================================== */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLang, type L } from "@/lib/i18n";
import { Reveal } from "@/components/shared/reveal";
import styles from "./about-testimonials.module.css";

/** An approved testimonial. Every field must come from the customer and
 *  carry their publication consent — nothing here is generated. */
export type ApprovedTestimonial = {
  id: string; // unique, stable ID
  quote: L<string>; // exact approved customer statement
  name: L<string>; // approved public name or business name
  title?: L<string>; // job title / company (only when approved)
  avatarUrl?: string; // locally hosted, authorized image (never stock/AI)
  rating?: number; // only when explicitly supplied and approved
};

/** Real testimonials will be added here once written approvals exist.
 *  Dev-only test entries must never reach the production build. */
export const approvedTestimonials: ApprovedTestimonial[] = [];

const AUTOPLAY_MS = 5000;
const DRAG_THRESHOLD = 56;

function perViewFor(width: number): number {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
}

export function AboutTestimonials() {
  const { tr } = useLang();
  const [reduced, setReduced] = useState(false);
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const [stoppedByUser, setStoppedByUser] = useState(false); // manual stop
  /* Document direction via useSyncExternalStore — never setState-in-effect.
     The direction cannot change without a reload; at index 0 the transform
     is direction-neutral, so SSR (RTL default) is always hydration-safe. */
  const dirSign = useSyncExternalStore(
    () => () => {},
    () => (document.documentElement.dir === "rtl" ? 1 : -1),
    () => 1,
  );
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const hiddenRef = useRef(false);
  const dragRef = useRef(false);
  const startXRef = useRef<number | null>(null);
  const dragDxRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const items = approvedTestimonials.filter(
    (t) => t && t.id && t.quote?.ar && t.name?.ar,
  );
  const count = items.length;
  const maxIndex = Math.max(0, count - perView);
  const viewIndex = Math.min(index, maxIndex); // clamped — never empty space
  const needsSlider = count > perView;
  const autoRunning = needsSlider && !reduced && !stoppedByUser;

  /* deterministic reduced-motion read (project convention) */
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const apply = () => setReduced(!!mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  /* viewport → perView (rAF-scheduled; also re-checks on resize) */
  useEffect(() => {
    const apply = () => setPerView(perViewFor(window.innerWidth));
    let raf = requestAnimationFrame(apply);
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  /* autoplay tick — only when allowed; hover/focus/hidden/drag skip
     individual ticks without tearing the timer down */
  useEffect(() => {
    if (!autoRunning) return;
    const t = window.setInterval(() => {
      if (hoverRef.current || focusRef.current || hiddenRef.current || dragRef.current)
        return;
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [autoRunning, maxIndex]);

  /* tab visibility — temporary pause */
  useEffect(() => {
    const onVis = () => {
      hiddenRef.current = document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const clampIndex = (i: number) => Math.max(0, Math.min(i, maxIndex));

  const manualStop = () => {
    setStoppedByUser(true);
  };

  const go = (dir: 1 | -1) => {
    manualStop();
    setIndex((i) => clampIndex(i + dir));
  };

  const onTogglePlay = () => {
    if (!needsSlider || reduced) return;
    setStoppedByUser((s) => !s);
  };

  /* horizontal drag/swipe — threshold + snap. touch-action: pan-y keeps
     vertical page scrolling natural. */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!needsSlider) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    startXRef.current = e.clientX;
    dragDxRef.current = 0;
    dragRef.current = false; // intent confirmed only after 8px
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    const dx = e.clientX - startXRef.current;
    if (!dragRef.current && Math.abs(dx) > 8) dragRef.current = true;
    if (dragRef.current) dragDxRef.current = dx;
  };
  const onPointerUp = () => {
    if (startXRef.current === null) return;
    const dx = dragDxRef.current;
    startXRef.current = null;
    if (!dragRef.current) return;
    dragRef.current = false;
    if (Math.abs(dx) > DRAG_THRESHOLD) {
      // RTL: pointer moving right (+dx) pulls the next card in → forward.
      const forward = document.documentElement.dir === "rtl" ? dx > 0 : dx < 0;
      manualStop(); // manual drag stops autoplay until explicitly re-enabled
      setIndex((i) => clampIndex(i + (forward ? 1 : -1)));
    }
    // released without intent → autoplay (if any) simply continues
  };

  /* ---------------- empty state (production today) ---------------- */
  if (count === 0) {
    return (
      <section className={styles.section} aria-labelledby="about-testimonials-title">
        <div className={`container-site ${styles.inner}`}>
          <div className={styles.head}>
            <span className={`kicker ${styles.kicker}`}>
              {tr({ ar: "آراء عملائنا", en: "Client Testimonials" })}
            </span>
            <h2 id="about-testimonials-title" className={styles.h2}>
              {tr({ ar: "ماذا يقول عملاؤنا؟", en: "What Our Clients Say?" })}
            </h2>
          </div>

          <Reveal delay={0.08} className={styles.emptyWrap}>
            <div className={styles.empty}>
              <div className={styles.emptyFig}>
                <Image
                  src="/images/about/about-reviews-alpha.png"
                  alt={tr({
                    ar: "رمز بصري توضيحي لآراء العملاء",
                    en: "Illustrative artwork for client testimonials",
                  })}
                  width={1254}
                  height={1254}
                  sizes="(max-width: 767px) 46vw, 300px"
                  className={styles.emptyImg}
                />
              </div>
              <p className={styles.emptyLead}>
                {tr({
                  ar: "تجارب حقيقية، ننشرها بموافقة أصحابها",
                  en: "Real experiences, shared with permission.",
                })}
              </p>
              <p className={styles.emptyBody}>
                {tr({
                  ar: "سننشر هنا آراء عملائنا بعد موافقة أصحابها.",
                  en: "We will share our customers' feedback here once we receive their permission.",
                })}
              </p>
              <Link href="/contact" className={`btn-janus ${styles.emptyBtn}`}>
                {tr({ ar: "شاركنا تجربتك", en: "Share Your Experience" })}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  /* ---------------- slider (only with real data) ---------------- */
  const peek = perView === 1; // mobile shows a small preview of the next card
  const cardBasis = peek
    ? "84%"
    : `calc(${100 / perView}% - ${(perView - 1) * 18 / perView}px)`;
  /* one card-step: card width + gap — translateX moves exactly one card
     (and its gap) regardless of perView/peek */
  const stepPct = peek ? 84 : 100 / perView;
  const stepGapPx = peek ? 18 : 18 / perView;
  const transform =
    viewIndex === 0
      ? "translateX(0)"
      : `translateX(calc(${dirSign} * (${viewIndex * stepPct}% + ${(
          viewIndex * stepGapPx
        ).toFixed(2)}px)))`;

  return (
    <section className={styles.section} aria-labelledby="about-testimonials-title">
      <div className={`container-site ${styles.inner}`}>
        <div className={styles.head}>
          <span className={`kicker ${styles.kicker}`}>
            {tr({ ar: "آراء عملائنا", en: "Client Testimonials" })}
          </span>
          <h2 id="about-testimonials-title" className={styles.h2}>
            {tr({ ar: "ماذا يقول عملاؤنا؟", en: "What Our Clients Say?" })}
          </h2>
        </div>

        <div
          className={styles.slider}
          onMouseEnter={() => {
            hoverRef.current = true;
          }}
          onMouseLeave={() => {
            hoverRef.current = false;
          }}
          onFocus={() => {
            focusRef.current = true;
          }}
          onBlur={() => {
            focusRef.current = false;
          }}
        >
          <div
            ref={trackRef}
            className={styles.track}
            style={{
              transform,
              transition: reduced ? "none" : undefined,
              ["--card-basis" as string]: cardBasis,
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            aria-live="off"
          >
            {items.map((t) => (
              <figure key={t.id} className={styles.card}>
                {t.avatarUrl ? (
                  <Image
                    src={t.avatarUrl}
                    alt=""
                    width={96}
                    height={96}
                    className={styles.cardAvatar}
                  />
                ) : null}
                <blockquote className={styles.cardQuote}>{tr(t.quote)}</blockquote>
                <figcaption className={styles.cardMeta}>
                  <span className={styles.cardName}>{tr(t.name)}</span>
                  {t.title ? (
                    <span className={styles.cardTitle}>{tr(t.title)}</span>
                  ) : null}
                  {typeof t.rating === "number" && t.rating > 0 ? (
                    <span className={styles.cardRating} aria-label={`${t.rating} / 5`}>
                      {Array.from({ length: 5 }, (_, s) => (
                        <span
                          key={s}
                          className={s < Math.round(t.rating!) ? styles.starOn : styles.starOff}
                          aria-hidden
                        >
                          ★
                        </span>
                      ))}
                    </span>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {needsSlider ? (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.ctrlBtn}
              aria-label={tr({ ar: "الرأي السابق", en: "Previous testimonial" })}
              onClick={() => go(-1)}
            >
              <ChevronLeft className="size-5 rtl:rotate-180" strokeWidth={2} aria-hidden />
            </button>

            <div className={styles.dots}>
              {Array.from({ length: maxIndex + 1 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={styles.dotBtn}
                  aria-label={tr({
                    ar: `الانتقال إلى المجموعة ${i + 1}`,
                    en: `Go to group ${i + 1}`,
                  })}
                  aria-current={i === viewIndex ? "true" : undefined}
                  onClick={() => {
                    manualStop();
                    setIndex(i);
                  }}
                >
                  <span
                    className={`${styles.dot} ${i === viewIndex ? styles.dotOn : ""}`}
                    aria-hidden
                  />
                </button>
              ))}
            </div>

            {!reduced ? (
              <button
                type="button"
                className={styles.ctrlBtn}
                aria-label={
                  autoRunning
                    ? tr({ ar: "إيقاف التشغيل التلقائي", en: "Pause autoplay" })
                    : tr({ ar: "تشغيل تلقائي", en: "Play autoplay" })
                }
                onClick={onTogglePlay}
              >
                {autoRunning ? (
                  <Pause className="size-5" strokeWidth={2} aria-hidden />
                ) : (
                  <Play className="size-5" strokeWidth={2} aria-hidden />
                )}
              </button>
            ) : (
              <span className={styles.ctrlSpacer} aria-hidden />
            )}

            <button
              type="button"
              className={styles.ctrlBtn}
              aria-label={tr({ ar: "الرأي التالي", en: "Next testimonial" })}
              onClick={() => go(1)}
            >
              <ChevronRight className="size-5 rtl:rotate-180" strokeWidth={2} aria-hidden />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
