import type { ServiceContent } from "@/data/services/types";
import { digitalMarketing } from "./digital-marketing";
import { marketingStrategy } from "./marketing-strategy";
import { mediaProduction } from "./media-production";

export type { ServiceContent } from "@/data/services/types";
export { digitalMarketing, marketingStrategy, mediaProduction };

/** The three GROW marketing services. */
export const MARKETING_SERVICES: ServiceContent[] = [
  digitalMarketing,
  marketingStrategy,
  mediaProduction,
];

export function getMarketingService(slug: string): ServiceContent | undefined {
  return MARKETING_SERVICES.find((s) => s.slug === slug);
}
