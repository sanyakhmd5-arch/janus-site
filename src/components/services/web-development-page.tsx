"use client";

import type { ServiceContent } from "@/data/services/types";
import { ScrollManager } from "@/components/services/scroll-manager";
import { WdCursor } from "@/components/services/wd-cursor";
import { WdProgress } from "@/components/services/wd-progress";
import { WdHero } from "@/components/services/wd-hero";
import { WdShowcase } from "@/components/services/wd-showcase";
import { WdWorldMap } from "@/components/services/wd-world-map";
import { WdWhyWebsite } from "@/components/services/wd-why-website";
import { WhyJanusService } from "@/components/services/why-janus-service";
import { WhatYouGet } from "@/components/services/what-you-get";
import { WdProcess } from "@/components/services/wd-process";
import { WdLiveBuild } from "@/components/services/wd-live-build";
import { TechArchitecture } from "@/components/services/tech-architecture";
import { Consultation } from "@/components/services/consultation";
import { WdFinalCta } from "@/components/services/wd-final-cta";

/**
 * Web Development — dedicated service page.
 *
 * Approved storytelling sequence (every section renders exactly once):
 *   Hero → Showcase → Global Reach (World Map) → Why Your Website Matters →
 *   Why JANUS → What You Get → Process (01–05) → Live Build Demo →
 *   Technology Architecture → Consultation → Final CTA → (Footer from layout)
 */
export function WebDevelopmentPage({ service }: { service: ServiceContent }) {
  return (
    <div className="wd-page">
      {/* Page always enters at the very top — the Hero */}
      <ScrollManager />

      {/* reading progress bar — thin cyan line at the top (§5.1.2) */}
      <WdProgress />

      {/* Minimal premium cursor — desktop fine pointers only (spec §17) */}
      <WdCursor />

      {/* 1 — HERO: the digital build environment */}
      <WdHero />

      {/* 2 — SHOWCASE: visual capability gallery */}
      <WdShowcase />

      {/* 3 — GLOBAL REACH: the world map metaphor */}
      <WdWorldMap />

      {/* 4 — WHY YOUR WEBSITE MATTERS: central statement + pillars */}
      <WdWhyWebsite />

      {/* 5 — WHY JANUS: editorial split + principles sequence */}
      <WhyJanusService />

      {/* 6 — WHAT YOU GET: the integrated delivery architecture */}
      <WhatYouGet />

      {/* 7 — PROCESS: journey timeline 01–05 */}
      <WdProcess />

      {/* 8 — LIVE BUILD DEMO: developer console */}
      <WdLiveBuild />

      {/* 9 — TECHNOLOGY ARCHITECTURE: five groups, one core */}
      <TechArchitecture />

      {/* 10 — CONSULTATION: the image is the CTA */}
      <Consultation />

      {/* 11 — FINAL CTA (12 — Footer renders from the root layout) */}
      <WdFinalCta />
    </div>
  );
}
