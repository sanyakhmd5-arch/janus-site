import type { L } from "@/lib/i18n";

export type Bilingual = L<string>;

/** Full detail content for a service or marketing page. */
export interface ServiceContent {
  slug: string;
  num: string;
  kind: "build" | "grow";
  name: L<string>;
  shortName: L<string>;
  tagline: L<string>;
  heroTitle: L<string>;
  intro: L<string[]>;
  provides: L<{ title: string; desc: string }[]>;
  capabilities: L<string[]>;
  useCases: L<{ title: string; desc: string }[]>;
  process: L<{ title: string; desc: string }[]>;
  tech: L<string[]> | null;
  benefits: L<{ title: string; desc: string }[]>;
  faq: L<{ q: string; a: string }[]>;
  visual: string;
}
