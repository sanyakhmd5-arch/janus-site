"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

type EmblemVariant = "duo" | "mono" | "outline";

/**
 * The JANUS emblem — the official approved transparent master logo
 * (/brand/logo-mark-transparent.png, 585×640 RGBA) rendered as a plain
 * image element.
 *
 * Brand-identity rule (GD-55): the master raster is the ONLY JANUS mark.
 * It is displayed exactly as supplied — original alpha channel preserved,
 * natural aspect ratio, directly on the page background. No background,
 * tile, frame, border or container is ever placed behind it, and it is
 * never redrawn, recolored, masked or distorted. The legacy vector
 * approximation was removed; the `variant` prop is kept for API
 * compatibility and no longer changes the artwork.
 */
export function JanusEmblem({
  variant = "duo",
  className,
  title,
}: {
  variant?: EmblemVariant;
  className?: string;
  title?: string;
}) {
  void variant; /* single approved artwork for every application */
  return (
    <Image
      src="/brand/logo-mark-transparent.png"
      alt={title ?? "JANUS emblem"}
      width={585}
      height={640}
      draggable={false}
      className={cn("janus-emblem block object-contain", className)}
      style={{ background: "transparent", border: "none", boxShadow: "none", filter: "none" }}
    />
  );
}
