"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { useLang } from "@/lib/i18n";
import {
  TESTIMONIALS,
  TESTIMONIALS_V2_UI,
  TESTIMONIALS_APPROVED_UI,
  APPROVED_TESTIMONIALS,
  AVATAR_DIR,
} from "@/data/testimonials";
import { observeReveal, prefersReducedMotion } from "@/lib/reveal-observer";
import { cn } from "@/lib/utils";

/* ============================================================
   Customer testimonials — final homepage section (janus-contact-v2).

   · Real horizontal sliding carousel: single track, translateX only,
     will-change: transform, 3000ms autoplay, 650ms slide,
     cubic-bezier(.22,.61,.36,1).
   · RTL: advances in Arabic reading direction (right → left).
   · Continuous loop with cloned edge items + no-transition snap —
     no visible jump at the wrap point.
   · Pauses on hover / focus / drag / hidden page / off-screen;
     autoplay never starts under prefers-reduced-motion (manual
     navigation always remains).
   · content-visibility: auto on cards (browser skips offscreen).
   ============================================================ */

const SLIDE_MS = 650;
const AUTO_MS = 3000;
const EASE = "cubic-bezier(.22,.61,.36,1)";

export function TestimonialsV2({ avatarsReady }: { avatarsReady: boolean }) {
  const { tr, isAr } = useLang();
  /* The gate: owner-approved reviews win; while there are none the
     section shows the illustrative samples with every sample label on.
     Adding one approved record removes the samples and the labels. */
  const approved = APPROVED_TESTIMONIALS.length > 0;
  const items = approved ? APPROVED_TESTIMONIALS : TESTIMONIALS;
  const ui = approved ? TESTIMONIALS_APPROVED_UI : TESTIMONIALS_V2_UI;
  const base = items.length;

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [step, setStep] = useState(364);
  const [viewW, setViewW] = useState(0);
  const [pad, setPad] = useState(4); /* clones each side (K) */
  const [phys, setPhys] = useState(4); /* physical index into extended list */
  const [snap, setSnap] = useState(false); /* disable transition for wrap */
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  const dragRef = useRef<{ startX: number; basePhys: number } | null>(null);
  const snapTimer = useRef<number | null>(null);
  const autoTimer = useRef<number | null>(null);

  /* ---- responsive measurement (card width, viewport, clone count) ---- */
  const measure = useCallback(() => {
    const vp = viewportRef.current;
    const card = vp?.querySelector<HTMLElement>("[data-tv-card]");
    if (vp && card) {
      const gap = parseFloat(getComputedStyle(vp).columnGap || "0") || 0;
      setStep(card.offsetWidth + gap);
    }
    const w = vp?.offsetWidth ?? 0;
    setViewW(w);
    if (vp && card) {
      const gap = parseFloat(getComputedStyle(vp).columnGap || "0") || 0;
      const st = card.offsetWidth + gap;
      setPad(Math.ceil(w / (2 * Math.max(st, 1))) + 1);
    }
  }, []);

  useEffect(() => {
    setReduced(prefersReducedMotion());
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const r = !!mq?.matches;
      setReduced(r);
      if (r) setPlaying(false);
    };
    apply();
    mq?.addEventListener?.("change", apply);
    measure();
    window.addEventListener("resize", measure);
    return () => {
      mq?.removeEventListener?.("change", apply);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  /* ---- shared reveal (§4.2) + on-screen gating for autoplay ---- */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rvEls = Array.from(el.querySelectorAll<HTMLElement>("[data-rv]"));
    const cleanups = [observeReveal(el), ...rvEls.map(observeReveal)];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setOnScreen(e.isIntersecting)),
      { threshold: 0.2 },
    );
    io.observe(el);
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cleanups.forEach((c) => c());
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  /* start position: first real card centred */
  useEffect(() => {
    setPhys(pad);
  }, [pad]);

  /* ---- normalize physical position after a wrap animation ---- */
  const normalize = useCallback(() => {
    if (snapTimer.current) window.clearTimeout(snapTimer.current);
    snapTimer.current = window.setTimeout(() => {
      setPhys((p) => {
        if (p >= pad + base) {
          setSnap(true);
          return p - base;
        }
        if (p < pad) {
          setSnap(true);
          return p + base;
        }
        return p;
      });
    }, SLIDE_MS + 80);
  }, [pad, base]);

  /* restore transitions one frame after a snap */
  useLayoutEffect(() => {
    if (!snap) return;
    const t = window.setTimeout(() => setSnap(false), 40);
    return () => window.clearTimeout(t);
  }, [snap, phys]);

  const go = useCallback(
    (delta: number) => {
      setPhys((p) => Math.max(0, Math.min(pad + base + pad - 1, p + delta)));
      normalize();
    },
    [pad, base, normalize],
  );

  /* ---- autoplay: exactly 3000ms, gated ---- */
  useEffect(() => {
    if (!playing || paused || reduced || !onScreen || base <= 1) return;
    autoTimer.current = window.setInterval(() => go(1), AUTO_MS);
    return () => {
      if (autoTimer.current) window.clearInterval(autoTimer.current);
    };
  }, [playing, paused, reduced, onScreen, go, base]);

  /* cleanup */
  useEffect(
    () => () => {
      if (snapTimer.current) window.clearTimeout(snapTimer.current);
      if (autoTimer.current) window.clearInterval(autoTimer.current);
    },
    [],
  );

  /* ---- extended list with cloned edge items ---- */
  const head = TESTIMONIALS.slice(base - pad);
  const tail = TESTIMONIALS.slice(0, pad);
  const extended = [...head, ...items, ...tail];
  const total = extended.length;

  /* centre the active card (direction-aware, §3.3) */
  const dirSign = isAr ? 1 : -1;
  const x =
    viewW > 0
      ? dirSign * (phys * step + step / 2 - viewW / 2)
      : 0;

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(isAr ? 1 : -1);
    if (e.key === "ArrowRight") go(isAr ? -1 : 1);
  };

  return (
    <section
      ref={sectionRef}
      className="tv-section grain"
      aria-labelledby="tv-title"
    >
      <span className="tv-section__light" aria-hidden="true" />
      <span className="tv-section__corner tv-section__corner--tl" aria-hidden="true" />
      <span className="tv-section__corner tv-section__corner--br" aria-hidden="true" />

      <div className="container-site tv-head">
        <p className="tv-badge-row">
          <span className="tv-badge__line" aria-hidden="true" />
          <span className="tv-badge">
            <Quote className="tv-badge__icon" strokeWidth={2} aria-hidden="true" />
            <span>{tr(ui.badge)}</span>
          </span>
          <span className="tv-badge__line" aria-hidden="true" />
        </p>
        <h2 id="tv-title" className="tv-title" data-rv style={{ ["--rv-delay" as string]: "70ms" }}>
          {tr(ui.title)}
        </h2>
        <p className="tv-subtitle" data-rv style={{ ["--rv-delay" as string]: "140ms" }}>
          {tr(ui.subtitle)}
        </p>
      </div>

      <div
        className="tv-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label={tr(ui.carouselLabel)}
        tabIndex={0}
        onKeyDown={onKey}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        onPointerDown={(e) => {
          /* never hijack pointer events on the control buttons — the
             stage-level capture would steal their clicks */
          if ((e.target as HTMLElement).closest(".tv-controls")) return;
          dragRef.current = { startX: e.clientX, basePhys: phys };
          setPaused(true);
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerUp={(e) => {
          const d = dragRef.current;
          dragRef.current = null;
          setPaused(false);
          if (!d) return;
          const dx = e.clientX - d.startX;
          const steps = Math.round((-dirSign * dx) / Math.max(step, 1));
          if (steps !== 0) go(steps);
        }}
        onPointerCancel={() => {
          dragRef.current = null;
          setPaused(false);
        }}
      >
        <div ref={viewportRef} className="tv-viewport">
          <div
            ref={trackRef}
            className="tv-track"
            style={{
              transform: `translateX(${x}px)`,
              transition: snap ? "none" : `transform ${SLIDE_MS}ms ${EASE}`,
            }}
          >
            {extended.map((t, i) => {
              const active = i === phys;
              /* clones stay out of the accessibility tree — the 18 real
                 records exist exactly once for AT (site doctrine) */
              const isClone = i < pad || i >= pad + base;
              return (
                <figure
                  key={`${t.name}-${i}`}
                  data-tv-card
                  aria-hidden={isClone || undefined}
                  className={cn("tv-card", active && "tv-card--active")}
                >
                  <div className="tv-card__top">
                    {/* RTL: first DOM child renders on the RIGHT — spec wants
                        the five stars on the right, the quote glyph on the
                        left, so stars come first in DOM order. */}
                    <span className="tv-card__rating">
                      <span
                        className="tv-card__stars"
                        role="img"
                        aria-label={tr(ui.starsLabel)}
                      >
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star
                            key={s}
                            className="tv-card__star"
                            strokeWidth={0}
                            fill="currentColor"
                            aria-hidden="true"
                          />
                        ))}
                      </span>
                      {/* sample marker: sits on the stars row so a screenshot
                          of a single card can never pass as a real review */}
                      {!approved && (
                        <span className="tv-card__sample">{tr(ui.sampleChip)}</span>
                      )}
                    </span>
                    <Quote className="tv-card__quote" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <blockquote className="tv-card__quote-text">{isAr ? t.quote : t.quoteEn}</blockquote>
                  <figcaption className="tv-card__who">
                    {avatarsReady ? (
                      <Image
                        src={`${AVATAR_DIR}/${t.avatar}`}
                        alt={`${tr(ui.photoAlt)} — ${isAr ? t.name : t.nameEn}`}
                        width={512}
                        height={512}
                        loading="lazy"
                        className="tv-card__avatar"
                      />
                    ) : (
                      <span
                        className="tv-card__avatar tv-card__avatar--ph"
                        aria-hidden="true"
                      >
                        {(isAr ? t.name : t.nameEn).trim().charAt(0)}
                      </span>
                    )}
                    <span className="tv-card__id">
                      <span className="tv-card__name">{isAr ? t.name : t.nameEn}</span>
                      <span className="tv-card__role">{isAr ? t.role : t.roleEn}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        <div className="tv-controls container-site">
          <button
            type="button"
            className="tv-ctrl"
            aria-label={tr(ui.prev)}
            onClick={() => go(-1)}
          >
            <PrevIcon className="size-5" strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="tv-ctrl"
            aria-pressed={playing && !reduced}
            aria-label={
              playing && !reduced
                ? tr(ui.pause)
                : tr(ui.play)
            }
            onClick={() => setPlaying((p) => !p)}
          >
            {playing && !reduced ? (
              <Pause className="size-5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play className="size-5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className="tv-ctrl"
            aria-label={tr(ui.next)}
            onClick={() => go(1)}
          >
            <NextIcon className="size-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* pagination dots — one per real testimonial (round-two §3.3);
            the active dot tracks the centred card */}
        <div className="tv-dots container-site" role="tablist" aria-label={tr(ui.carouselLabel)}>
          {items.map((t, i) => {
            const on = ((phys - pad) % base + base) % base === i;
            return (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={`${tr(ui.dotLabel)} ${i + 1}`}
                className={cn("tv-dot", on && "tv-dot--on")}
                onClick={() => {
                  go(i - (((phys - pad) % base + base) % base));
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
