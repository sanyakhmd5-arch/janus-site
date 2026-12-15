import type { L } from "@/lib/i18n";

/** One service row inside the hub. */
export interface HubService {
  href: string;
  title: L<string>;
  desc: L<string>;
}

/** One category group. */
export interface HubGroup {
  id: string;
  icon: "code" | "trend" | "pen" | "clapper";
  /** one-word verb label that sits with the group numeral */
  kicker: L<string>;
  title: L<string>;
  desc: L<string>;
  services: HubService[];
  overview?: L<string>;
  overviewHref?: string;
}

export const SERVICES_HUB_COPY = {
  kicker: { ar: "خدماتنا", en: "Our Services" } as L<string>,
  title: {
    ar: "منظومة متكاملة، في اتجاه واحد.",
    en: "One integrated system, one direction.",
  } as L<string>,
  sub: {
    ar: "أربع فئات تعمل معًا كمنظومة واحدة — التقنية والتسويق والتصميم والإنتاج الإعلامي.",
    en: "Four categories working together as one system — technology, marketing, design and media production.",
  } as L<string>,
  /** label above the in-hero category index */
  index: { ar: "الفهرس", en: "Index" } as L<string>,
  /** «3 خدمات» — the count under each category in the index */
  count: { ar: "خدمات", en: "services" } as L<string>,
  countOne: { ar: "خدمة", en: "service" } as L<string>,
} as const;

export const SERVICE_GROUPS: HubGroup[] = [
  {
    id: "cat-0",
    icon: "code",
    kicker: { ar: "نبني", en: "We build" } as L<string>,
        title: { ar: "حلول تقنية", en: "Technology Solutions" } as L<string>,
    desc: {
      ar: "المواقع والتطبيقات والأنظمة — الأصول الرقمية التي يقوم عليها كل شيء.",
      en: "Websites, apps and systems — the digital assets everything stands on.",
    } as L<string>,
    services: [
      {
        href: "/services/web-development",
        title: { ar: "تطوير مواقع الويب", en: "Web Development" } as L<string>,
        desc: {
          ar: "تجارب رقمية مصمّمة حول أهداف العمل وسهولة الاستخدام والأداء.",
          en: "Digital experiences designed around business goals, usability and performance.",
        } as L<string>,
      },
      {
        href: "/services/mobile-app-development",
        title: { ar: "تطوير تطبيقات الهاتف", en: "Mobile App Development" } as L<string>,
        desc: {
          ar: "تجارب هاتف حديثة مصمّمة حول المستخدم واحتياجات العمل.",
          en: "Modern mobile experiences designed around users and business needs.",
        } as L<string>,
      },
      {
        href: "/services/digital-systems",
        title: { ar: "تطوير الأنظمة الرقمية", en: "Digital Systems Development" } as L<string>,
        desc: {
          ar: "أنظمة رقمية مخصّصة تُبسّط العمليات وتحسّن سير العمل.",
          en: "Custom digital systems that simplify operations and improve workflows.",
        } as L<string>,
      },
    ],
  },
  {
    id: "cat-1",
    icon: "trend",
    kicker: { ar: "نُنمّي", en: "We grow" } as L<string>,
        title: { ar: "تسويق ونمو", en: "Marketing & Growth" } as L<string>,
    desc: {
      ar: "من الاستراتيجية إلى الانتشار المستدام — نمو يُقاس بأرقامه.",
      en: "An integrated growth system — from strategy to sustainable reach.",
    } as L<string>,
    services: [
      {
        href: "/marketing/digital-marketing",
        title: { ar: "التسويق الرقمي", en: "Digital Marketing" } as L<string>,
        desc: {
          ar: "حملات رقمية مدروسة تحوّل الاهتمام إلى نتائج قابلة للقياس.",
          en: "Considered digital campaigns that turn attention into measurable results.",
        } as L<string>,
      },
      {
        href: "/marketing/marketing-strategy",
        title: { ar: "الاستراتيجية التسويقية", en: "Marketing Strategy" } as L<string>,
        desc: {
          ar: "تموضع واضح وخطة مبنية على فهم الجمهور قبل إنفاق أي ميزانية.",
          en: "Clear positioning and an audience-first plan — before any budget is spent.",
        } as L<string>,
      },
      {
        href: "/services/seo",
        title: { ar: "تحسين محركات البحث", en: "SEO" } as L<string>,
        desc: {
          ar: "ظهورٌ في البحث يُبنى على أساس تقني ومحتوى نافع وتحسين مستدام.",
          en: "Search visibility built on technical foundations, useful content and sustainable optimization.",
        } as L<string>,
      },
      {
        href: "/services/social-media-management",
        title: { ar: "إدارة منصات التواصل الاجتماعي", en: "Social Media Management" } as L<string>,
        desc: {
          ar: "محتوى متسق وإدارة إبداعية وحضور اجتماعي استراتيجي.",
          en: "Consistent content, creative direction and strategic social presence.",
        } as L<string>,
      },
    ],
    overview: {
      ar: "نظرة عامة على منظومة التسويق والنمو",
      en: "Marketing & Growth overview",
    } as L<string>,
    overviewHref: "/marketing",
  },
  {
    id: "cat-2",
    icon: "pen",
    kicker: { ar: "نُصمّم", en: "We design" } as L<string>,
        title: { ar: "تصميم وهوية بصرية", en: "Graphic Design & Branding" } as L<string>,
    desc: {
      ar: "هوية بصرية تتحدث بوضوح في كل نقطة تواصل.",
      en: "A visual identity that speaks clearly at every touchpoint.",
    } as L<string>,
    services: [
      {
        href: "/services/graphic-design",
        title: { ar: "التصميم الجرافيكي", en: "Graphic Design" } as L<string>,
        desc: {
          ar: "تواصل بصري يُقوّي علامتك في كل نقطة تواصل رقمية ومطبوعة.",
          en: "Visual communication that strengthens your brand at every digital and printed touchpoint.",
        } as L<string>,
      },
    ],
  },
  {
    id: "cat-3",
    icon: "clapper",
    kicker: { ar: "نُنتج", en: "We produce" } as L<string>,
        title: { ar: "إنتاج إعلامي", en: "Media Production" } as L<string>,
    desc: {
      ar: "تصوير وفيديو وموشن جرافيك تحت سقف واحد.",
      en: "Original visual content, produced with care.",
    } as L<string>,
    services: [
      {
        href: "/marketing/media-production",
        title: { ar: "الإنتاج الإعلامي", en: "Media Production" } as L<string>,
        desc: {
          ar: "محتوى بصري أصيل يُنتَج بعناية — تصويرًا وفيديو وموشن جرافيك.",
          en: "Authentic visual content produced with care — photography, video and motion graphics.",
        } as L<string>,
      },
    ],
  },
];
