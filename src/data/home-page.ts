import type { L } from "@/lib/i18n";

/* ============================================================================
 * JANUS homepage — bilingual content (2026-11-27 complete redesign).
 *
 * Arabic copy is the owner-approved verbatim text from the master brief.
 * English mirrors are the site's standard bilingual translation layer.
 *
 * HONESTY GATES (brief «قواعد الصدق والبيانات»):
 *  - No partners section, no stats/numbers section, no client logos.
 *  - Testimonials: the section renders ONLY when approved, real entries
 *    exist in HOME_TESTIMONIALS below. It ships EMPTY and hidden — never
 *    with sample names, avatars, or star ratings.
 *  - Process step numbers (01–05) and service index numbers are ordinals,
 *    not statistics (explicitly allowed by the brief).
 * ========================================================================== */

/** One approved testimonial. Every field must come from the owner. */
export type JhTestimonial = {
  id: string;
  /** Approved quote text. */
  quote: L<string>;
  /** Approved display name. */
  name: L<string>;
  /** Optional role/company — only with explicit approval. */
  role?: L<string>;
  /** Optional approved avatar image (never a generated face). */
  avatar?: string;
  /** Optional rating — ONLY if the client actually provided one. */
  rating?: number;
};

/**
 * TESTIMONIALS GATE — add owner-approved entries here to publish the
 * «آراء العملاء» section. With an empty array the section is completely
 * hidden from the DOM (brief: no empty cards, no dummy reviewers).
 */
export const HOME_TESTIMONIALS: JhTestimonial[] = [];

/* --------------------------------------------------------------------- hero */

export const JH_HERO = {
  kicker: {
    ar: "وكالة JANUS الرقمية المتكاملة",
    en: "JANUS — Integrated Digital Agency",
  } as L<string>,
  titleLine1: {
    ar: "نحو حضور رقمي أقوى",
    en: "Toward a stronger digital presence",
  } as L<string>,
  titleLine2: {
    ar: "ونمو حقيقي لأعمالك",
    en: "and real growth for your business",
  } as L<string>,
  desc: {
    ar: "نقدم حلولًا متكاملة تجمع بين التقنية، التسويق، والإبداع، لبناء علامتك التجارية، زيادة انتشارك، وتحقيق نمو مستدام.",
    en: "We deliver integrated solutions that combine technology, marketing, and creativity to build your brand, expand your reach, and achieve sustainable growth.",
  } as L<string>,
  ctaPrimary: {
    ar: "ابدأ مشروعك الآن",
    en: "Start Your Project Now",
  } as L<string>,
  ctaSecondary: {
    ar: "استكشف خدماتنا",
    en: "Explore Our Services",
  } as L<string>,
} as const;

/* ------------------------------------------------------------------ pillars */

export const JH_PILLARS = [
  {
    icon: "cpu",
    title: { ar: "التقنية", en: "Technology" } as L<string>,
    desc: {
      ar: "تصميم وتطوير المواقع والأنظمة.",
      en: "Website and system design & development.",
    } as L<string>,
  },
  {
    icon: "trend",
    title: { ar: "التسويق", en: "Marketing" } as L<string>,
    desc: {
      ar: "التسويق الرقمي ونمو الأعمال.",
      en: "Digital marketing and business growth.",
    } as L<string>,
  },
  {
    icon: "sparkles",
    title: { ar: "الإبداع", en: "Creativity" } as L<string>,
    desc: {
      ar: "صناعة المحتوى والإنتاج الإعلامي.",
      en: "Content creation and media production.",
    } as L<string>,
  },
] as const;

/* ----------------------------------------------------------------- services */

export const JH_SERVICES = {
  kicker: { ar: "خدماتنا", en: "Our Services" } as L<string>,
  title: {
    ar: "حلول رقمية متكاملة لتنمية أعمالك",
    en: "Integrated digital solutions to grow your business",
  } as L<string>,
  desc: {
    ar: "من بناء الحضور الرقمي إلى التسويق والنمو، كل ما يحتاجه مشروعك في مكان واحد.",
    en: "From building your digital presence to marketing and growth — everything your project needs in one place.",
  } as L<string>,
  cta: { ar: "اكتشف الخدمة", en: "Explore the service" } as L<string>,
  /** Alt text describes the illustrative artwork — never claims real work. */
  items: [
    {
      title: {
        ar: "تصميم وتطوير المواقع والتطبيقات",
        en: "Website & App Design and Development",
      } as L<string>,
      desc: {
        ar: "مواقع وتطبيقات وأنظمة رقمية تناسب طبيعة مشروعك.",
        en: "Websites, apps, and digital systems tailored to your project.",
      } as L<string>,
      image: "/images/home/service-web.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لتطوير المواقع والتطبيقات",
        en: "Illustrative 3D artwork for website and app development",
      } as L<string>,
      width: 1536,
      height: 1024,
      href: "/services/web-development",
    },
    {
      title: {
        ar: "تصميم الهوية البصرية",
        en: "Visual Identity Design",
      } as L<string>,
      desc: {
        ar: "هوية وتصميمات تعكس شخصية علامتك بوضوح.",
        en: "Identity and designs that clearly reflect your brand’s character.",
      } as L<string>,
      image: "/images/home/home-brand-design-alpha.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لأدوات تصميم الهوية البصرية",
        en: "Illustrative 3D artwork of visual identity design tools",
      } as L<string>,
      width: 1536,
      height: 1024,
      href: "/services/graphic-design",
    },
    {
      title: {
        ar: "التسويق الرقمي",
        en: "Digital Marketing",
      } as L<string>,
      desc: {
        ar: "تخطيط وحملات ومحتوى يدعم أهدافك التسويقية.",
        en: "Planning, campaigns, and content that support your marketing goals.",
      } as L<string>,
      image: "/images/home/service-marketing.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لمكبر صوت يرمز للتسويق الرقمي",
        en: "Illustrative 3D megaphone artwork symbolizing digital marketing",
      } as L<string>,
      width: 1091,
      height: 920,
      href: "/marketing/digital-marketing",
    },
    {
      title: {
        ar: "إدارة التواصل الاجتماعي",
        en: "Social Media Management",
      } as L<string>,
      desc: {
        ar: "تخطيط المحتوى والنشر وإدارة التفاعل على منصاتك.",
        en: "Content planning, publishing, and engagement management across your platforms.",
      } as L<string>,
      image: "/images/home/service-social.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لتقويم محتوى وأدوات النشر",
        en: "Illustrative 3D artwork of a content calendar and publishing tools",
      } as L<string>,
      width: 1147,
      height: 1010,
      href: "/services/social-media-management",
    },
    {
      title: {
        ar: "الإنتاج الإعلامي وصناعة المحتوى",
        en: "Media Production & Content Creation",
      } as L<string>,
      desc: {
        ar: "فيديو وتصوير ومحتوى بصري يروي قصة علامتك.",
        en: "Video, photography, and visual content that tells your brand’s story.",
      } as L<string>,
      image: "/images/home/service-media.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لكاميرا إنتاج إعلامي",
        en: "Illustrative 3D artwork of a media production camera",
      } as L<string>,
      width: 1149,
      height: 902,
      href: "/marketing/media-production",
    },
  ],
} as const;

/* ------------------------------------------------------------------- about */

export const JH_ABOUT = {
  kicker: { ar: "عن JANUS", en: "About JANUS" } as L<string>,
  title: {
    ar: "نوحوّل الأفكار إلى حلول رقمية تصنع قيمة حقيقية.",
    en: "We turn ideas into digital solutions that create real value.",
  } as L<string>,
  desc: {
    ar: "JANUS وكالة رقمية متكاملة تجمع بين التقنية والتسويق والإبداع، لمساعدة العلامات التجارية والمشروعات على بناء حضور رقمي قوي، وتطوير هويتها، والوصول إلى جمهورها بطريقة أكثر وضوحًا وفاعلية.",
    en: "JANUS is a full-service digital agency that brings together technology, marketing, and creativity to help brands and projects build a strong digital presence, develop their identity, and reach their audience more clearly and effectively.",
  } as L<string>,
  cta: { ar: "تعرّف علينا", en: "Get to Know Us" } as L<string>,
  imgAlt: {
    ar: "رسم توضيحي لمساحة عمل رقمي بأسلوب ثلاثي الأبعاد",
    en: "Illustrative 3D-style digital workspace artwork",
  } as L<string>,
  /** Floating glass chips around the artwork (thematic, no metrics). */
  chips: [
    { ar: "تقنية", en: "Technology" } as L<string>,
    { ar: "تسويق", en: "Marketing" } as L<string>,
    { ar: "إبداع", en: "Creativity" } as L<string>,
  ],
} as const;

/* --------------------------------------------------------------- why janus */

export const JH_WHY = {
  kicker: { ar: "لماذا JANUS", en: "Why JANUS" } as L<string>,
  title: { ar: "لماذا تختار JANUS؟", en: "Why Choose JANUS?" } as L<string>,
  desc: {
    ar: "نجمع بين الرؤية الاستراتيجية والتنفيذ الإبداعي والتقني لنقدم حلولًا متكاملة تناسب أهداف مشروعك.",
    en: "We combine strategic vision with creative and technical execution to deliver integrated solutions that fit your project’s goals.",
  } as L<string>,
  items: [
    {
      title: {
        ar: "فريق متخصص ومتكامل",
        en: "A specialized, complete team",
      } as L<string>,
      desc: {
        ar: "تعاون بين الخبرات التقنية والإبداعية والتسويقية لتقديم حلول مترابطة.",
        en: "Collaboration between technical, creative, and marketing expertise to deliver cohesive solutions.",
      } as L<string>,
      image: "/images/home/why-team.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لفريق عمل متكامل",
        en: "Illustrative 3D artwork of a complete team",
      } as L<string>,
      width: 1088,
      height: 774,
    },
    {
      title: {
        ar: "رؤية استراتيجية مبنية على الأهداف",
        en: "Goal-driven strategic vision",
      } as L<string>,
      desc: {
        ar: "نبدأ بفهم مشروعك واحتياجاته، ثم نحدد الحلول المناسبة لطبيعة نشاطك.",
        en: "We start by understanding your project and its needs, then define the solutions that fit your activity.",
      } as L<string>,
      image: "/images/home/why-strategy.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لهدف استراتيجي",
        en: "Illustrative 3D artwork of a strategic target",
      } as L<string>,
      width: 1107,
      height: 1105,
    },
    {
      title: {
        ar: "تنفيذ منظم وسرعة في الإنجاز",
        en: "Organized execution and delivery speed",
      } as L<string>,
      desc: {
        ar: "نعمل بخطوات واضحة تساعد على تنظيم التنفيذ والالتزام بنطاق المشروع.",
        en: "We work in clear steps that keep execution organized and committed to the project scope.",
      } as L<string>,
      image: "/images/home/why-speed.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لصاروخ ينطلق",
        en: "Illustrative 3D artwork of a launching rocket",
      } as L<string>,
      width: 712,
      height: 1204,
    },
    {
      title: {
        ar: "جودة واحترافية في التنفيذ",
        en: "Quality and professionalism in execution",
      } as L<string>,
      desc: {
        ar: "نهتم بالتفاصيل وجودة التصميم والتطوير، مع التركيز على تجربة المستخدم.",
        en: "We care about detail and the quality of design and development, with a focus on user experience.",
      } as L<string>,
      image: "/images/home/why-quality.png",
      imgAlt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لترس يرمز للجودة",
        en: "Illustrative 3D gear artwork symbolizing quality",
      } as L<string>,
      width: 794,
      height: 817,
    },
  ],
} as const;

/* ------------------------------------------------------------ global reach */

export const JH_REACH = {
  kicker: { ar: "الوصول الرقمي", en: "Digital Reach" } as L<string>,
  title: {
    ar: "من مشروعك المحلي إلى حضور عالمي",
    en: "From your local project to a global presence",
  } as L<string>,
  desc: {
    ar: "نساعدك على الوصول إلى عملاء جدد في مختلف الأسواق وبناء شبكة علاقات توسع نطاق أعمالك.",
    en: "We help you reach new customers across different markets and build a network of relationships that expands the scope of your business.",
  } as L<string>,
  /** Abstract node labels are intentionally non-geographic (brief rule). */
  imgAlt: {
    ar: "كرة أرضية رقمية مضيئة مع خطوط اتصال متحركة",
    en: "Glowing digital globe with animated connection lines",
  } as L<string>,
} as const;

/* ----------------------------------------------------------------- process */

export const JH_PROCESS = {
  kicker: { ar: "كيف نعمل", en: "How We Work" } as L<string>,
  title: { ar: "كيف نعمل؟", en: "How Do We Work?" } as L<string>,
  desc: {
    ar: "رحلة واضحة ومدروسة من الفكرة إلى النجاح.",
    en: "A clear, well-considered journey from idea to success.",
  } as L<string>,
  imgAlt: {
    ar: "رسم توضيحي لمسار رحلة العمل من الفكرة إلى الإطلاق",
    en: "Illustrative artwork of the work journey path from idea to launch",
  } as L<string>,
  steps: [
    {
      title: {
        ar: "فهم الاحتياجات وتحليل الأهداف",
        en: "Understanding needs & analyzing goals",
      } as L<string>,
      desc: {
        ar: "فهم طبيعة المشروع والجمهور المستهدف والاحتياجات الأساسية.",
        en: "Understanding the project’s nature, target audience, and core needs.",
      } as L<string>,
    },
    {
      title: {
        ar: "التخطيط والاستراتيجية",
        en: "Planning & strategy",
      } as L<string>,
      desc: {
        ar: "تحديد الاتجاه المناسب ووضع خطة واضحة لتنفيذ المشروع.",
        en: "Defining the right direction and setting a clear plan for project execution.",
      } as L<string>,
    },
    {
      title: {
        ar: "التصميم وإعداد الحلول",
        en: "Design & solution preparation",
      } as L<string>,
      desc: {
        ar: "تحويل الفكرة إلى تصميم وتجربة وحلول مناسبة للأهداف.",
        en: "Turning the idea into a design, an experience, and solutions fit for the goals.",
      } as L<string>,
    },
    {
      title: {
        ar: "التنفيذ والتطوير",
        en: "Implementation & development",
      } as L<string>,
      desc: {
        ar: "تنفيذ الحلول واختبارها والتأكد من جودتها.",
        en: "Implementing the solutions, testing them, and ensuring their quality.",
      } as L<string>,
    },
    {
      title: {
        ar: "الإطلاق والنمو المستمر",
        en: "Launch & continuous growth",
      } as L<string>,
      desc: {
        ar: "إطلاق المشروع ومتابعة تطويره وتحسينه وفق احتياجاته.",
        en: "Launching the project and following its development and improvement according to its needs.",
      } as L<string>,
    },
  ],
} as const;

/* --------------------------------------------------------------- final CTA */

export const JH_CTA = {
  kicker: { ar: "لنبدأ معًا", en: "Let’s Start Together" } as L<string>,
  title: {
    ar: "جاهز لتحويل فكرتك إلى مشروع رقمي ناجح؟",
    en: "Ready to turn your idea into a successful digital project?",
  } as L<string>,
  desc: {
    ar: "تواصل معنا الآن، ودعنا نبني معًا حضورًا رقميًا قويًا يحقق أهدافك.",
    en: "Get in touch now, and let’s build together a strong digital presence that achieves your goals.",
  } as L<string>,
  ctaPrimary: {
    ar: "ابدأ مشروعك الآن",
    en: "Start Your Project Now",
  } as L<string>,
  ctaSecondary: {
    ar: "تحدث مع فريقنا",
    en: "Talk to Our Team",
  } as L<string>,
  imgAlt: {
    ar: "رسم توضيحي ثلاثي الأبعاد لمحطة عمل رقمية",
    en: "Illustrative 3D artwork of a digital workstation",
  } as L<string>,
} as const;

/* ---------------------------------------------------- testimonials (gated) */

export const JH_TESTIMONIALS_UI = {
  title: { ar: "آراء العملاء", en: "What Our Clients Say" } as L<string>,
  prev: { ar: "الشهادة السابقة", en: "Previous testimonial" } as L<string>,
  next: { ar: "الشهادة التالية", en: "Next testimonial" } as L<string>,
  pause: { ar: "إيقاف الحركة", en: "Pause animation" } as L<string>,
  play: { ar: "تشغيل الحركة", en: "Resume animation" } as L<string>,
  region: { ar: "آراء العملاء", en: "Client testimonials" } as L<string>,
} as const;
