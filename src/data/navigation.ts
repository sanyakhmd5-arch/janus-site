import type { L } from "@/lib/i18n";

export interface NavChild {
  href: string;
  label: L<string>;
  desc: L<string>;
  num?: string;
}

/** A grouped block inside the Services dropdown panel. */
export interface NavGroup {
  title: L<string>;
  items: NavChild[];
}

export interface NavItem {
  href: string;
  label: L<string>;
  children?: NavChild[];
}

const ABOUT_CHILDREN: NavChild[] = [
  {
    href: "/about/story",
    label: { ar: "قصتنا", en: "Our Story" },
    desc: {
      ar: "لماذا وُجدت JANUS، والفكرة التي نُبنى عليها.",
      en: "Why JANUS exists and the idea we are built on.",
    },
  },
  {
    href: "/about/mission",
    label: { ar: "رسالتنا", en: "Our Mission" },
    desc: {
      ar: "ما نلتزم به في كل مشروع نلمسه.",
      en: "What we commit to in every project we touch.",
    },
  },
  {
    href: "/about/goals",
    label: { ar: "أهدافنا", en: "Our Goals" },
    desc: {
      ar: "إلى أين نتجه، وكيف نقيس الطريق.",
      en: "Where we are heading and how we measure the way.",
    },
  },
];

const SERVICE_CHILDREN: NavChild[] = [
  {
    href: "/services/web-development",
    label: { ar: "تطوير مواقع الويب", en: "Website Development" },
    desc: {
      ar: "مواقع وتجارب رقمية تُبنى حول الأهداف.",
      en: "Websites and experiences built around goals.",
    },
  },
  {
    href: "/services/mobile-app-development",
    label: { ar: "تطوير تطبيقات الهاتف", en: "Mobile App Development" },
    desc: {
      ar: "تطبيقات حديثة مصممة حول المستخدم.",
      en: "Modern apps designed around users.",
    },
  },
  {
    href: "/services/digital-systems",
    label: { ar: "الأنظمة الرقمية والحلول البرمجية", en: "Digital Systems & Software" },
    desc: {
      ar: "أنظمة تُبسّط العمليات وتحسّن سير العمل.",
      en: "Systems that simplify operations and workflows.",
    },
  },
  {
    href: "/marketing/digital-marketing",
    label: { ar: "التسويق الرقمي", en: "Digital Marketing" },
    desc: {
      ar: "حملات مدروسة تحوّل الاهتمام إلى نتائج.",
      en: "Considered campaigns that turn attention into results.",
    },
  },
  {
    href: "/marketing/marketing-strategy",
    label: { ar: "الاستراتيجية التسويقية", en: "Marketing Strategy" },
    desc: {
      ar: "تموضع واضح وخطط مبنية على فهم الجمهور.",
      en: "Clear positioning and audience-first plans.",
    },
  },
  {
    href: "/services/seo",
    label: { ar: "تحسين محركات البحث", en: "Search Engine Optimization" },
    desc: {
      ar: "ظهور مستدام مبني على أساس تقني متين.",
      en: "Sustainable visibility on a solid technical base.",
    },
  },
  {
    href: "/services/social-media-management",
    label: { ar: "إدارة منصات التواصل", en: "Social Media Management" },
    desc: {
      ar: "حضور اجتماعي استراتيجي ومحتوى متسق.",
      en: "Strategic presence and consistent content.",
    },
  },
  {
    href: "/marketing",
    label: { ar: "نظرة عامة على التسويق", en: "Marketing Overview" },
    desc: {
      ar: "منظومة التسويق والنمو ككل واحد.",
      en: "The marketing & growth system as one.",
    },
  },
  {
    href: "/services/graphic-design",
    label: { ar: "التصميم الجرافيكي والهوية البصرية", en: "Graphic Design & Brand Identity" },
    desc: {
      ar: "هوية بصرية تتحدث بوضوح في كل نقطة تواصل.",
      en: "Visual identity that speaks clearly everywhere.",
    },
  },
  {
    href: "/marketing/media-production",
    label: { ar: "الإنتاج الإعلامي", en: "Media Production" },
    desc: {
      ar: "محتوى بصري أصيل يُنتج بعناية.",
      en: "Original visual content, carefully produced.",
    },
  },
];

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: { ar: "الرئيسية", en: "Home" } },
  {
    href: "/about",
    label: { ar: "عن JANUS", en: "About" },
    children: ABOUT_CHILDREN,
  },
  {
    href: "/services",
    label: { ar: "الخدمات", en: "Services" },
    children: SERVICE_CHILDREN,
  },
  { href: "/packages", label: { ar: "الباقات", en: "Packages" } },
  { href: "/contact", label: { ar: "تواصل", en: "Contact" } },
];

/** Grouped rendering of the Services dropdown (approved reference structure). */
export const SERVICE_GROUPS: NavGroup[] = [
  {
    title: { ar: "حلول تقنية", en: "Technology Solutions" },
    items: SERVICE_CHILDREN.slice(0, 3),
  },
  {
    title: { ar: "تسويق ونمو", en: "Marketing & Growth" },
    items: SERVICE_CHILDREN.slice(3, 8),
  },
  {
    title: { ar: "تصميم وهوية بصرية", en: "Design & Branding" },
    items: SERVICE_CHILDREN.slice(8, 9),
  },
  {
    title: { ar: "إنتاج إعلامي", en: "Media Production" },
    items: SERVICE_CHILDREN.slice(9, 10),
  },
];

export const FOOTER_NAV = [
  {
    title: { ar: "الشركة", en: "Company" } as L<string>,
    links: [
      { href: "/about", label: { ar: "عن JANUS", en: "About JANUS" } },
      { href: "/about/story", label: { ar: "قصتنا", en: "Our Story" } },
      { href: "/about/mission", label: { ar: "رسالتنا", en: "Our Mission" } },
      { href: "/about/goals", label: { ar: "أهدافنا", en: "Our Goals" } },
      { href: "/contact", label: { ar: "تواصل", en: "Contact" } },
      /* Task-53 §07 (verified): /packages is a top-level, cross-service page
         (Launch/Growth/Scale) — it was miscategorized under Design &
         Identity; moved here per the navbar's top-level structure. */
      { href: "/packages", label: { ar: "الباقات", en: "Packages" } },
    ],
  },
  {
    title: { ar: "حلول تقنية", en: "Technology Solutions" } as L<string>,
    links: [
      { href: "/services/web-development", label: { ar: "تطوير مواقع الويب", en: "Website Development" } },
      { href: "/services/mobile-app-development", label: { ar: "تطبيقات الهاتف", en: "Mobile Apps" } },
      { href: "/services/digital-systems", label: { ar: "الأنظمة الرقمية", en: "Digital Systems" } },
    ],
  },
  {
    title: { ar: "تسويق ونمو", en: "Marketing & Growth" } as L<string>,
    links: [
      { href: "/marketing/digital-marketing", label: { ar: "التسويق الرقمي", en: "Digital Marketing" } },
      { href: "/marketing/marketing-strategy", label: { ar: "الاستراتيجية التسويقية", en: "Marketing Strategy" } },
      { href: "/services/seo", label: { ar: "تحسين محركات البحث", en: "SEO" } },
      { href: "/services/social-media-management", label: { ar: "إدارة المنصات", en: "Social Media" } },
      { href: "/marketing/media-production", label: { ar: "الإنتاج الإعلامي", en: "Media Production" } },
    ],
  },
  {
    title: { ar: "تصميم وهوية", en: "Design & Identity" } as L<string>,
    links: [
      { href: "/services/graphic-design", label: { ar: "التصميم الجرافيكي", en: "Graphic Design" } },
    ],
  },
];
