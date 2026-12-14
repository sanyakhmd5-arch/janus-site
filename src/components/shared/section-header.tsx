"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { useLang } from "@/lib/i18n";
import type { L } from "@/lib/i18n";

/** Editorial section header: kicker + hairline + big headline (+ optional copy). */
export function SectionHeader({
  kicker,
  headline,
  copy,
  align = "start",
  size = "lg",
  index,
  light = false,
  inverse = false,
  className,
}: {
  kicker?: L<string>;
  headline: L<string>;
  copy?: L<string>;
  align?: "start" | "center";
  size?: "lg" | "xl";
  index?: string;
  light?: boolean;
  /** inside a section-inverse band — theme-aware foreground */
  inverse?: boolean;
  className?: string;
}) {
  const { tr } = useLang();

  return (
    <Reveal
      className={cn(
        "relative",
        align === "center" && "flex flex-col items-center text-center",
        className,
      )}
    >
      {kicker && (
        <div
          className={cn(
            "mb-6 flex items-center gap-4",
            align === "center" && "justify-center",
          )}
        >
          {index && (
            <span className="font-display text-sm font-bold text-gold">
              {index}
            </span>
          )}
          <span
            className={cn(
              "kicker",
              light ? "text-gold-soft" : "text-gold",
            )}
          >
            {tr(kicker)}
          </span>
          <span
            aria-hidden
            className={cn("h-px w-14", light ? "bg-gold-soft/50" : "bg-gold/50")}
          />
        </div>
      )}
      <h2
        className={cn(
          "font-display font-extrabold text-balance leading-[1.12]",
          size === "xl"
            ? "text-4xl sm:text-5xl lg:text-6xl"
            : "text-3xl sm:text-4xl lg:text-5xl",
        )}
      >
        {tr(headline)}
      </h2>
      {copy && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-pretty text-base leading-8 sm:text-lg sm:leading-9",
            light ? "text-ivory/75" : inverse ? "inv-fg-75" : "text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {tr(copy)}
        </p>
      )}
    </Reveal>
  );
}
