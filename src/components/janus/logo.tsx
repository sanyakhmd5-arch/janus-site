"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";

/**
 * JANUS logo — the official approved transparent master mark (two faces + J)
 * with the typographic wordmark and bilingual tagline.
 *
 * The mark is served from /brand/logo-mark.png in BOTH themes: the official
 * PNG keeps its genuine alpha channel and floats directly on the navbar
 * surface (light or dark) — never a tile, frame or container behind it.
 * The wordmark is typeset (Alexandria) — never re-drawn or distorted.
 */

function Mark({ className }: { className?: string }) {
  return (
    <span className={cn("relative flex shrink-0 items-center", className)}>
      <Image
        src="/brand/logo-mark.png"
        alt=""
        width={585}
        height={640}
        className="block h-[94%] w-auto"
        priority
      />
    </span>
  );
}

export function JanusLogo({
  className,
  variant = "lockup",
  href = "/",
  compact = false,
}: {
  className?: string;
  variant?: "mark" | "wordmark" | "lockup";
  href?: string | null;
  compact?: boolean;
}) {
  const { lang } = useLang();

  const content = (
    <span
      className={cn(
        "group inline-flex select-none items-center leading-none",
        compact ? "gap-3.5" : "gap-4",
        className,
      )}
    >
      {variant !== "wordmark" && (
        <Mark
          className={cn(
            "transition-transform duration-700 ease-out group-hover:scale-[1.05]",
            compact ? "h-11" : "h-14",
          )}
        />
      )}
      {variant !== "mark" && (
        <span
          dir={lang === "ar" ? "rtl" : "ltr"}
          className={cn(
            "flex min-w-0 flex-col items-start leading-none",
            compact ? "gap-[5px]" : "gap-2",
          )}
        >
          <span
            dir="ltr"
            className={cn(
              "select-none font-display font-extrabold uppercase text-[#0B3A78] dark:text-[#F5F2EA]",
              compact
                ? "-me-[0.3em] text-[20px] tracking-[0.3em]"
                : "-me-[0.24em] text-[31px] tracking-[0.24em]",
            )}
          >
            JANUS
          </span>
          {lang === "ar" ? (
            <span
              className={cn(
                "font-display font-bold text-[#168CFF] dark:text-[#20CFFF]",
                compact ? "text-[10.5px]" : "text-[15px]",
              )}
            >
              منظوران. اتجاه واحد.
            </span>
          ) : (
            <span
              className={cn(
                "font-sans font-semibold uppercase tracking-[0.16em] text-[#168CFF] dark:text-[#20CFFF]",
                compact ? "flex flex-col gap-[2px] text-[8px]" : "text-[10.5px]",
              )}
            >
              {compact ? (
                <>
                  <span>TWO PERSPECTIVES.</span>
                  <span>ONE DIRECTION.</span>
                </>
              ) : (
                "TWO PERSPECTIVES. ONE DIRECTION."
              )}
            </span>
          )}
        </span>
      )}
    </span>
  );

  if (href === null) return content;
  return (
    <Link
      href={href}
      aria-label="JANUS — Home"
      className="rounded-sm focus-visible:outline-2"
    >
      {content}
    </Link>
  );
}
