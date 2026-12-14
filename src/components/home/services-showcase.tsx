"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Image, { getImageProps } from "next/image";
import {
  motion,
  useReducedMotion,
  useTransform,
  useMotionValue,
  animate,
  type MotionValue,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { SHOWCASE_BLUR } from "@/data/showcase-blur";
import {
  SHOWCASE_SECTION,
  SHOWCASE_SERVICES,
  type ShowcaseService,
} from "@/data/showcase";

const easeOut = [0.22, 1, 0.36, 1] as const;
const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/* The rendered artwork width per breakpoint — artwork is 72–74% of the
   panel (mobile 76vw / sm 62vw / lg clamp(480px,46vw,780px)). Used by
   the <Image> sizes attr AND the neighbour prefetch so both request the
   exact same optimizer URLs — a prefetched variant is a cache hit. */
const SHOWCASE_SIZES =
  "(max-width: 640px) 58vw, (max-width: 1023px) 46vw, min(34vw, 570px)";

/* ────────────────────────────────────────────────────────────────────────────
   One gallery panel — a large navy stage carrying a smaller, deliberately
   positioned artwork with generous margins on every side.

   All carousel motion is derived from a single shared MotionValue `pos`
   (a continuous float index — 2.0 = third item centred). Every panel
   derives its x / scale / depth / dim / glow / title reveal from its
   distance to `pos`, so nothing re-renders while the gallery moves —
   the browser only composites transforms and opacities.

   The horizontal offset is expressed as a calc() string so it stays
   responsive (it re-resolves --showcase-card-w / --showcase-step-factor
   from CSS) and renders correctly even in the server HTML.

   Artwork sizing (the "poster inside the panel"):
     mobile  → 74% of the panel width, anchored 5% from the top
     desktop → 72% of the panel width, anchored 4.5% from the top
   The 3:2 wrapper matches the source images, so the full composition
   is preserved — nothing is cropped, zoomed or edge-to-edge.
   ──────────────────────────────────────────────────────────────────────────── */
function ShowcasePanel({
  service,
  index,
  pos,
  rtl,
  reduced,
  active,
  onFocusCard,
}: {
  service: ShowcaseService;
  index: number;
  pos: MotionValue<number>;
  rtl: boolean;
  reduced: boolean;
  active: boolean;
  onFocusCard: (i: number) => void;
}) {
  const { tr, lang } = useLang();
  const dir = rtl ? -1 : 1;
  /* hovered/focused — drives the artwork hover treatment via state so the
     behaviour is identical on every device (CSS :hover media gating varies) */
  const [hot, setHot] = useState(false);

  /* x — horizontal offset from centre, in CSS-variable units (responsive) */
  const x = useTransform(pos, (p) =>
    reduced
      ? "0px"
      : `calc(${((index - p) * dir).toFixed(4)} * var(--showcase-card-w) * var(--showcase-step-factor))`,
  );
  /* depth — subtle only: active 1.00, first ring 0.90, rest settle 0.87 */
  const scale = useTransform(pos, (p) => {
    if (reduced) return 1;
    const d = Math.abs(index - p);
    return 1 - 0.1 * Math.min(d, 1) - 0.03 * clamp(d - 1, 0, 1);
  });
  /* receded panels sink slightly — a physical depth cue */
  const y = useTransform(pos, (p) =>
    reduced ? 0 : 10 * Math.min(Math.abs(index - p), 1.6),
  );
  /* navy tint over inactive panels — they stay colourful, never gray */
  const dim = useTransform(pos, (p) => {
    if (reduced) return 0;
    const d = Math.abs(index - p);
    return 0.03 + 0.2 * Math.min(d, 1.05);
  });
  /* active glow / ring intensity */
  const glow = useTransform(pos, (p) =>
    Math.max(0, 1 - Math.abs(index - p) * 1.45),
  );
  /* title reveal — stays readable on near neighbours */
  const titleOpacity = useTransform(pos, (p) =>
    clamp(1.15 - 0.8 * Math.abs(index - p), 0.35, 1),
  );
  const titleY = useTransform(pos, (p) =>
    8 * Math.min(Math.abs(index - p), 1),
  );
  /* stacking order */
  const zIndex = useTransform(pos, (p) =>
    100 - Math.round(Math.abs(index - p) * 10),
  );
  /* gentle counter-parallax — the artwork lags slightly behind the panel */
  const artX = useTransform(pos, (p) => {
    if (reduced) return 0;
    const d = clamp(index - p, -1.4, 1.4);
    return -d * 12 * dir;
  });

  const blur = SHOWCASE_BLUR[service.slug];

  return (
    <motion.div
      style={{ zIndex }}
      initial={reduced ? false : { opacity: 0, y: 48 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: 1,
        delay: Math.min(index * 0.05, 0.4),
        ease: easeOut,
      }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      <motion.a
        href={service.href}
        onMouseEnter={() => setHot(true)}
        onMouseLeave={() => setHot(false)}
        onFocus={() => {
          onFocusCard(index);
          setHot(true);
        }}
        onBlur={() => setHot(false)}
        aria-label={`${tr(service.name)} — JANUS`}
        style={{ x, y, scale }}
        className="block aspect-[4/3] w-[var(--showcase-card-w)] rounded-[1.25rem] outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:aspect-[3/2] sm:rounded-[1.5rem]"
      >
        {/* active aura — accent-tinted light bleeding from behind the panel */}
        <motion.span
          aria-hidden
          style={{ opacity: glow }}
          className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] blur-2xl"
        >
          <span
            className="block h-full w-full"
            style={{
              borderRadius: "inherit",
              background: `radial-gradient(50% 50% at 50% 50%, ${service.accent}26 0%, transparent 72%)`,
            }}
          />
        </motion.span>

        <article
          className="relative h-full w-full overflow-hidden rounded-[1.25rem] border border-white/[0.08] shadow-[0_30px_80px_-36px_rgba(2,8,20,0.75)] sm:rounded-[1.5rem]"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 0%, #182d50 0%, #0d2038 46%, #081628 100%)",
          }}
        >
          {/* top sheen hairline */}
          <span
            aria-hidden
            className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.13] to-transparent"
          />

          {/* accent aura behind the artwork — personality inside one brand,
              quietly brightening on hover / focus */}
          <span
            aria-hidden
            className={cn(
              "absolute inset-0 opacity-60 transition-opacity duration-700 ease-out motion-reduce:transition-none",
              hot && "opacity-100",
            )}
            style={{
              background: `radial-gradient(56% 42% at 50% 32%, ${service.accent}1a 0%, transparent 70%)`,
            }}
          />

          {/* ── the artwork — a controlled poster inside a large panel ──
                full composition preserved, clear margin on every side,
                never edge-to-edge */}
          <motion.div
            style={{ x: artX }}
            className="absolute left-1/2 top-[5%] aspect-[3/2] w-[74%] -translate-x-1/2 sm:top-[4.5%] sm:w-[72%]"
          >
            <div
              className={cn(
                "relative h-full w-full transition-transform duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none",
                hot && "scale-[1.02]",
                active && !reduced && "showcase-float",
              )}
            >
              <Image
                src={service.image}
                alt={tr(service.name)}
                fill
                sizes={SHOWCASE_SIZES}
                quality={75}
                placeholder={blur ? "blur" : "empty"}
                blurDataURL={blur}
                draggable={false}
                className="object-contain select-none"
              />
            </div>
          </motion.div>

          {/* readability scrim for the title zone */}
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#040b16]/90 via-[#040b16]/35 to-transparent"
          />

          {/* navy tint over inactive panels (colourful — never gray/dead) */}
          <motion.span
            aria-hidden
            style={{ opacity: dim }}
            className="pointer-events-none absolute inset-0 bg-[#050e1c]"
          />

          {/* active ring — quietly stronger on the centred panel */}
          <motion.span
            aria-hidden
            style={{ opacity: glow }}
            className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-inset ring-gold/40 sm:rounded-[1.5rem]"
          />

          {/* title — one strong name, integrated into the bottom of the
              visual. No numbers, no extra small text. */}
          <motion.div
            style={{ opacity: titleOpacity, y: titleY }}
            className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-8"
          >
            <span className="flex items-center gap-3">
              <span
                aria-hidden
                className="size-1.5 shrink-0 rounded-full"
                style={{
                  backgroundColor: service.accent,
                  boxShadow: `0 0 10px ${service.accent}`,
                }}
              />
              <h3
                className={cn(
                  "text-xl leading-snug text-ivory drop-shadow-[0_2px_16px_rgba(2,8,20,0.95)] sm:text-2xl",
                  lang === "ar" ? "font-display font-bold" : "font-sans font-bold",
                )}
              >
                {tr(service.name)}
              </h3>
            </span>
          </motion.div>
        </article>
      </motion.a>
    </motion.div>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
   JanusServicesShowcase — the premium visual gallery directly under the
   homepage hero.

   Desktop : a large, spacious centre-focused composition — the active
             panel is slightly sharper and brighter while its neighbours
             stay partially visible, a touch smaller, never gray. Drag,
             trackpad, thin chevrons at the far edges and the keyboard
             are all supported; motion is spring-driven and cinematic.
   Mobile  : a touch-first horizontal gallery — one dominant card with
             the neighbours peeking from behind, swipe + snap, no
             on-screen controls at all.

   No numbers, no counters, no circular buttons — the images are the
   interface. The whole panel is the link. Below the gallery, a quiet
   row of pagination dots — one per service, gold active pill — floats
   centred in the calm band between this section and the next; it is
   purely additive (absolutely positioned inside the stage's existing
   bottom padding), so the gallery layout is untouched.
   Data lives in /src/data/showcase.ts.
   ──────────────────────────────────────────────────────────────────────────── */
export function JanusServicesShowcase() {
  const { tr, lang } = useLang();
  const reduced = useReducedMotion();
  const rtl = lang === "ar";
  const n = SHOWCASE_SERVICES.length;

  const pos = useMotionValue(0);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  /* stage / chevron hover — state-driven (not CSS :hover) so the reveal
     behaves identically in every environment and is testable */
  const [stageHover, setStageHover] = useState(false);
  const [chevHover, setChevHover] = useState<-1 | 1 | 0>(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  /* the index we are animating TOWARD — lets rapid chevron / keyboard
     steps chain from the destination instead of the mid-flight position */
  const targetRef = useRef(0);
  const drag = useRef({
    down: false,
    moved: false,
    startX: 0,
    startPos: 0,
    samples: [] as { x: number; t: number }[],
  });
  const wheelLock = useRef(0);

  /* ── active index follows the continuous position ── */
  useEffect(() => {
    const unsub = pos.on("change", (v) => {
      const i = clamp(Math.round(v), 0, n - 1);
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
      }
    });
    return unsub;
  }, [pos, n]);

  /* ── keep transforms fresh when the reading direction flips ── */
  useEffect(() => {
    pos.set(pos.get());
  }, [lang, pos]);

  /* ── current step in px (card width × factor) — measured on demand ── */
  const stepPx = useCallback(() => {
    const ghost = ghostRef.current;
    const stage = stageRef.current;
    if (!ghost || !stage) return 400;
    const w = ghost.getBoundingClientRect().width;
    const factor = parseFloat(
      getComputedStyle(stage).getPropertyValue("--showcase-step-factor"),
    );
    return w * (Number.isFinite(factor) ? factor : 1);
  }, []);

  /* ── animated travel to an index ── */
  const goTo = useCallback(
    (i: number) => {
      const target = clamp(i, 0, n - 1);
      targetRef.current = target;
      if (reduced) {
        pos.set(target);
        return;
      }
      animate(pos, target, {
        type: "spring",
        stiffness: 190,
        damping: 27,
        mass: 0.9,
      });
    },
    [n, reduced, pos],
  );

  const go = useCallback(
    (dir: 1 | -1) => goTo(targetRef.current + dir),
    [goTo],
  );

  const onFocusCard = useCallback(
    (i: number) => {
      if (!drag.current.down) goTo(i);
    },
    [goTo],
  );

  /* ── drag / swipe (mouse + touch + pen) ── */
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = {
      down: true,
      moved: false,
      startX: e.clientX,
      startPos: pos.get(),
      samples: [{ x: e.clientX, t: performance.now() }],
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 8) {
      d.moved = true;
      setDragging(true);
      try {
        stageRef.current?.setPointerCapture(e.pointerId);
      } catch {}
    }
    if (!d.moved) return;
    const step = stepPx();
    let p = d.startPos + (rtl ? dx : -dx) / step;
    /* soft rubber-band beyond the ends */
    const cl = clamp(p, 0, n - 1);
    p = cl + (p - cl) * 0.28;
    pos.set(clamp(p, -0.6, n - 0.4));
    const now = performance.now();
    d.samples.push({ x: e.clientX, t: now });
    while (d.samples.length > 2 && now - d.samples[0].t > 90) d.samples.shift();
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    setDragging(false);
    if (!d.moved) return;
    /* project with the recent pointer velocity, then snap */
    const step = stepPx();
    const s = d.samples;
    let vx = 0;
    if (s.length >= 2) {
      const a = s[0];
      const b = s[s.length - 1];
      const dt = Math.max(b.t - a.t, 1);
      vx = (b.x - a.x) / dt; // px per ms
    }
    const projected =
      pos.get() + ((rtl ? vx : -vx) * 140) / Math.max(step, 1);
    goTo(Math.round(projected));
    try {
      stageRef.current?.releasePointerCapture(e.pointerId);
    } catch {}
  };

  /* swallow the click that ends a drag so the link doesn't fire */
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  /* ── trackpad / shift+wheel — horizontal intent only (never hijacks
        vertical page scrolling) ── */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      const horizontal =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.15 && Math.abs(e.deltaX) > 6;
      const shift = e.shiftKey && Math.abs(e.deltaY) > 8;
      if (!horizontal && !shift) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelLock.current < 170) return;
      wheelLock.current = now;
      const delta = horizontal ? e.deltaX : e.deltaY;
      const forward = rtl ? delta < 0 : delta > 0;
      go(forward ? 1 : -1);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [go, rtl]);

  /* ── keyboard — works wherever the focus sits inside the section ── */
  const onKeyDown = (e: React.KeyboardEvent) => {
    const nextKey = rtl ? "ArrowLeft" : "ArrowRight";
    const prevKey = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === nextKey) {
      e.preventDefault();
      go(1);
    } else if (e.key === prevKey) {
      e.preventDefault();
      go(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(n - 1);
    }
  };

  /* ── prefetch the neighbours of the active card — the next swipe
        must feel instant. Resolves the framework's responsive srcset
        for the two cards ahead and one behind at exactly the size the
        <Image> tags will request, so the browser caches the very URLs
        the carousel is about to need. Nothing is prefetched at a size
        the current viewport would never ask for. ── */
  useEffect(() => {
    const prefetch = (i: number) => {
      const s = SHOWCASE_SERVICES[i];
      if (!s) return;
      const { props } = getImageProps({
        src: s.image,
        alt: "",
        fill: true,
        sizes: SHOWCASE_SIZES,
        quality: 75,
      });
      const img = new window.Image();
      img.decoding = "async";
      img.src = props.src;
      if (props.srcSet) img.srcset = props.srcSet;
      if (props.sizes) img.sizes = props.sizes;
    };
    [active + 1, active + 2, active - 1].forEach(prefetch);
  }, [active]);

  /* ── minimal thin-line chevrons — far edges of the showcase, no
        containers, no circles. Subtle at rest, alive on hover; the
        artwork is never covered on touch devices (hidden below lg). ── */
  const chevron = (dir: 1 | -1) => {
    const isPrev = dir === -1;
    const disabled = isPrev ? active === 0 : active === n - 1;
    const Icon = isPrev
      ? rtl
        ? ChevronRight
        : ChevronLeft
      : rtl
        ? ChevronLeft
        : ChevronRight;
    /* nudge in the physical direction the chevron navigates toward */
    const nudgeLeft = isPrev ? !rtl : rtl;
    const lit = (stageHover || dragging) && !disabled;
    return (
      <button
        key={dir}
        type="button"
        onClick={() => go(dir)}
        disabled={disabled}
        onMouseEnter={() => setChevHover(dir)}
        onMouseLeave={() => setChevHover(0)}
        aria-label={tr(
          isPrev
            ? { ar: "الخدمة السابقة", en: "Previous service" }
            : { ar: "الخدمة التالية", en: "Next service" },
        )}
        className={cn(
          "absolute top-1/2 z-[130] hidden size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-foreground opacity-25 transition-all duration-500 ease-out focus-visible:opacity-100 focus-visible:text-gold focus-visible:outline-none lg:grid",
          isPrev ? "start-4 xl:start-7" : "end-4 xl:end-7",
          "disabled:pointer-events-none disabled:opacity-0",
          lit && "opacity-90",
          chevHover === dir && !disabled && "opacity-100 text-gold",
        )}
      >
        <Icon
          strokeWidth={1.25}
          className={cn(
            "size-8 transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none",
            chevHover === dir &&
              !disabled &&
              (nudgeLeft ? "-translate-x-0.5" : "translate-x-0.5"),
          )}
        />
      </button>
    );
  };

  return (
    <section
      aria-labelledby="services-showcase-title"
      onMouseEnter={() => setStageHover(true)}
      onMouseLeave={() => {
        setStageHover(false);
        setChevHover(0);
      }}
      className="relative overflow-hidden border-t"
      style={{ borderColor: "var(--border)" }}
      onKeyDown={onKeyDown}
    >
      {/* ambient — a calm navy continuation of the hero atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-20 dark:opacity-50"
        style={{
          background:
            "radial-gradient(58% 100% at 50% 0%, rgba(26,58,102,0.5) 0%, transparent 70%)",
        }}
      />

      {/* header — minimal and centred, so the gallery stays the hero */}
      <div className="container-site relative pt-16 sm:pt-20 lg:pt-24">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: easeOut }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold/50" />
            <span className="kicker text-gold">{tr(SHOWCASE_SECTION.kicker)}</span>
            <span aria-hidden className="h-px w-10 bg-gold/50" />
          </div>
          <h2
            id="services-showcase-title"
            className={cn(
              "text-balance text-4xl leading-[1.15] font-bold sm:text-5xl",
              lang === "ar" ? "font-display" : "font-sans",
            )}
          >
            {tr(SHOWCASE_SECTION.headline)}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-[15px] leading-8 text-muted-foreground sm:text-base">
            {tr(SHOWCASE_SECTION.copy)}
          </p>
        </motion.div>
      </div>

      {/* gallery stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={tr({
          ar: "معرض خدمات JANUS — اسحب للتنقل بين الخدمات",
          en: "JANUS services gallery — drag to browse the services",
        })}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStartCapture={(e) => e.preventDefault()}
        onClickCapture={onClickCapture}
        className={cn(
          "showcase-stage relative w-full cursor-grab touch-pan-y select-none py-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold/60 sm:py-16 lg:py-24",
          dragging && "cursor-grabbing",
        )}
      >
        {/* in-flow spacer — defines the stage height (card + breathing room) */}
        <div
          ref={ghostRef}
          aria-hidden
          className="mx-auto aspect-[4/3] w-[var(--showcase-card-w)] sm:aspect-[3/2]"
        />

        {SHOWCASE_SERVICES.map((s, i) => (
          <ShowcasePanel
            key={s.slug}
            service={s}
            index={i}
            pos={pos}
            rtl={rtl}
            reduced={!!reduced}
            active={active === i}
            onFocusCard={onFocusCard}
          />
        ))}

        {/* minimal chevrons — desktop only, far left & right */}
        {chevron(-1)}
        {chevron(1)}

        {/* pagination — one quiet dot per service (the count follows the
            data automatically), centred horizontally and floating in the
            calm ivory/navy band between the gallery and the next section.
            Additive only: the strip is absolutely positioned inside the
            stage's existing bottom padding (48 / 64 / 96 px), so panels,
            chevrons and layout are untouched. bottom = band/2 − half of
            the 24 px hit height, keeping the 6 px dot vertically centred
            in the band at every breakpoint (12 / 20 / 36 px). Clicking a
            dot jumps the gallery; the active dot follows `pos` on every
            drag / swipe / keyboard change. No numbers, no rings, no
            chrome — it must never compete with the artwork. */}
        <motion.div
          role="group"
          aria-label={tr({
            ar: "التنقل بين الخدمات",
            en: "Browse the services",
          })}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay: 0.35, ease: easeOut }}
          className="showcase-dots pointer-events-none absolute inset-x-0 bottom-3 z-[140] flex items-center justify-center sm:bottom-5 lg:bottom-9"
        >
          {SHOWCASE_SERVICES.map((s, i) => {
            const isActive = active === i;
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-current={isActive ? "true" : undefined}
                aria-label={`${tr({ ar: "عرض", en: "Show" })} ${tr(s.name)}`}
                className="group pointer-events-auto flex h-6 w-6 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--showcase-dot-ring)]"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-500 ease-out motion-reduce:transition-none",
                    isActive
                      ? "w-5 bg-[var(--showcase-dot-active)] shadow-[var(--showcase-dot-glow)]"
                      : "w-1.5 bg-[var(--showcase-dot)] group-hover:bg-[var(--showcase-dot-hover)]",
                  )}
                />
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* screen-reader announcement — the service name, nothing else */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {tr(SHOWCASE_SERVICES[active].name)}
      </div>
    </section>
  );
}
