import type { ServiceContent } from "./types";
import { webDevelopment } from "./web-development";
import { seo } from "./seo";
import { mobileAppDevelopment } from "./mobile-app-development";
import { digitalSystems } from "./digital-systems";
import { graphicDesign } from "./graphic-design";
import { socialMediaManagement } from "./social-media-management";

export type { ServiceContent } from "./types";
export { webDevelopment, seo, mobileAppDevelopment, digitalSystems, graphicDesign, socialMediaManagement };

/** The six core BUILD services. */
export const SERVICES: ServiceContent[] = [
  webDevelopment,
  seo,
  mobileAppDevelopment,
  digitalSystems,
  graphicDesign,
  socialMediaManagement,
];

export function getService(slug: string): ServiceContent | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
