import type { L } from "@/lib/i18n";

/* ============================================================
   JANUS — Graphic Design service page content (Task 49:
   complete rebuild per approved brief). Arabic primary /
   English secondary. Ten blocks: Hero · Philosophy of Design ·
   What We Design (6 services) · Visual Showcase (concept
   samples, truthfully labeled) · What We Master (10
   capabilities) · Use Cases (4) · Workflow (5 stages) ·
   Why JANUS (4) · FAQ (5, responsibly answered) · Final CTA.
   ============================================================ */

/** Section 3 — the six creative services. */
export interface GdService {
  id: string;
  image: string;
  imageAlt: L<string>;
  title: L<string>;
  desc: L<string>;
}

/** Section 4 — portfolio concept samples (no client attribution). */
export interface GdWork {
  id: string;
  image: string;
  imageAlt: L<string>;
  title: L<string>;
  category: L<string>;
  categoryKey: string;
  wide?: boolean;
}

/** Section 5 — the ten capabilities. */
export interface GdCapability {
  id: string;
  icon: "mark" | "palette" | "bilingual" | "print" | "layers" | "book" | "cover" | "share" | "slides" | "export";
  title: L<string>;
}

/** Section 6 — the four use cases. */
export interface GdUseCase {
  id: string;
  image: string;
  imageAlt: L<string>;
  title: L<string>;
  desc: L<string>;
}

/** Section 7 — the five workflow stages. */
export interface GdStage {
  title: L<string>;
  desc: L<string>;
}

/** Section 8 — the four Why-JANUS benefits. */
export interface GdBenefit {
  title: L<string>;
  desc: L<string>;
}

/** Section 9 — FAQ pair. */
export interface GdFaq {
  q: L<string>;
  a: L<string>;
}

/** Verified contact channels (footer row, Task 47 §11). */
export const GD_CONSULT_URL = "https://wa.me/201127214631";

export const GD_PAGE = {
  /* ---------- Section 1 — Hero ---------- */
  heroKicker: { ar: "GRAPHIC DESIGN — خدمة التصميم الجرافيكي", en: "GRAPHIC DESIGN — JANUS CREATIVE STUDIO" } as L<string>,
  heroTitleLines: {
    /* Task-53 §02: concrete tangible promise instead of generic adjectives.
     * Wording implemented per the approved direction — final phrasing to be
     * confirmed with the project owner (candidate, not final). */
    ar: [
      { text: "هوية بصرية متكاملة" },
      { text: "لكل نقطة تواصل مع علامتك", hl: true },
      { text: "من الشعار إلى التطبيق." },
    ],
    en: [
      { text: "A complete visual identity" },
      { text: "for every touchpoint of your brand", hl: true },
      { text: "from logo to application." },
    ],
  },
  heroDesc: {
    ar: "في JANUS نحول أفكارك إلى تصاميم بصرية احترافية تجمع بين الإبداع والاستراتيجية، لتقديم هوية متناسقة وحضور بصري قوي يعزز تميز علامتك ويصل إلى جمهورك بوضوح وتأثير.",
    en: "At JANUS we turn your ideas into professional visual designs that combine creativity with strategy — a coherent identity and a strong visual presence that sharpen your brand and reach your audience with clarity and impact.",
  } as L<string>,
  heroCta: { ar: "ابدأ مشروعك الآن", en: "Start Your Project" } as L<string>,
  heroCta2: { ar: "اطلب استشارة", en: "Request a Consultation" } as L<string>,
  heroMainAlt: {
    /* Task-53 §01: approved hero concept visual (navy brand-system scene). */
    ar: "نظام هوية بصرية تصوري معروض بدرجات كحلية",
    en: "A conceptual visual identity system presented in navy colors",
  } as L<string>,

  /* ---------- Section 2 — Philosophy of Design ---------- */
  /* Task-53 §06: differentiated from Why-JANUS — this section now carries
   * the CONCRETE delivery facts (directions / revision rounds / file types
   * — sourced from the FAQ), while Why-JANUS keeps the brand positioning. */
  introKicker: { ar: "فلسفة التصميم", en: "THE PHILOSOPHY OF DESIGN" } as L<string>,
  introTitle: { ar: "من الفكرة إلى نظام بصري يُسلَّم بوضوح.", en: "From idea to a visual system, delivered with clarity." } as L<string>,
  introParagraphs: {
    ar: [
      "نبدأ بفهم طبيعة نشاطك وجمهورك، ثم نبني اتجاهًا بصريًا مخصصًا لعلامتك — نقدم لك عددًا من الاتجاهات التصميمية يُحدَّد وفق نطاق المشروع ومرحلة علامتك، ونشرح لك منطق كل اتجاه قبل أن ننقّح المختار معك.",
      "جولات التعديل تُحدَّد بوضوح ضمن الاتفاق قبل البدء؛ جولات مركّزة على قرارات محددة تخدم جودة النتيجة، لا تعديلات مفتوحة بلا نهاية.",
      "وعند التسليم تستلم صيغًا محددة وفق الاستخدامات المتفق عليها — من ملفات الطباعة الجاهزة بمواصفات صحيحة إلى صيغ الويب والمنصات والمصادر القابلة للتحرير — مع توضيح طريقة تطبيق النظام البصري لفريقك.",
    ],
    en: [
      "We start by understanding your business and audience, then build a visual direction made for your brand — the number of design directions is agreed by project scope and brand stage, and we explain the logic of each before refining the chosen one with you.",
      "Revision rounds are clearly defined in the agreement before we start — focused rounds on specific decisions that serve the result, not endless open-ended tweaks.",
      "On handover you receive the formats agreed for your uses — from print-ready files with correct specifications to web and platform formats and editable sources — with a clear explanation of how your team applies the visual system.",
    ],
  },
  introImageAlt: {
    ar: "مطبوعات هوية علامة مرتبة بأسلوب تحريري على سطح كحلي: دليل هوية، بطاقات، عينات ألوان وخطوط",
    en: "Editorially arranged brand identity print materials on a navy surface: a guidelines booklet, cards, colour and type specimens",
  } as L<string>,

  /* ---------- Section 3 — What We Design (6 services) ---------- */
  servicesKicker: { ar: "خدماتنا الإبداعية", en: "CREATIVE SERVICES" } as L<string>,
  servicesTitle: { ar: "ماذا نقدم في التصميم الجرافيكي؟", en: "What do we deliver in graphic design?" } as L<string>,
  servicesDesc: {
    ar: "مجموعة متكاملة من الخدمات الإبداعية التي تساعد علامتك على بناء حضور بصري مميز ومتناسق في جميع نقاط التواصل.",
    en: "A complete set of creative services that help your brand build a distinctive, coherent visual presence across every touchpoint.",
  } as L<string>,
  services: [
    {
      id: "identity",
      image: "/services/graphic-design/services/svc-identity.webp",
      imageAlt: { ar: "نظام هوية علامة تجارية: الشعار والألوان والخطوط والمطبوعات الإدارية", en: "Brand identity system with logo, colors, typography and stationery" },
      title: { ar: "الهوية البصرية", en: "Visual Identity" },
      desc: {
        ar: "نبني نظامًا بصريًا متكاملًا يشمل الشعار والألوان والخطوط والعناصر الأساسية التي تعكس شخصية علامتك وتضمن اتساق ظهورها.",
        en: "We build a complete visual system — the logo, colours, type and core elements that express your brand's character and guarantee consistent presence.",
      },
    },
    {
      id: "print",
      image: "/services/graphic-design/services/svc-print.webp",
      imageAlt: { ar: "بروشور وكتيّب وبطاقات أعمال وملف أوراق ولافتة رول أب", en: "Brochure, booklet, business cards, folder and roll-up banner" },
      title: { ar: "المطبوعات", en: "Print Collateral" },
      desc: {
        ar: "نصمم المواد المطبوعة بأسلوب احترافي يجمع بين وضوح المعلومات وجودة التكوين، من البطاقات والكتيبات إلى الأغلفة ومواد المعارض.",
        en: "We design print materials professionally — balancing information clarity with refined composition, from cards and brochures to covers and exhibition pieces.",
      },
    },
    {
      id: "social",
      image: "/services/graphic-design/services/svc-social.webp",
      imageAlt: { ar: "قوالب منشورات وقصص للمنصات الاجتماعية في نظام بصري واحد", en: "Social media post and story templates in one visual system" },
      title: { ar: "قوالب المنصات الاجتماعية", en: "Social Media Templates" },
      desc: {
        ar: "نطور أنظمة تصميم مرنة للمنصات الاجتماعية تساعد على تقديم محتوى متناسق يحافظ على هوية العلامة عبر المنشورات والحملات المختلفة.",
        en: "We develop flexible design systems for social platforms that keep content consistent and protect the brand identity across posts and campaigns.",
      },
    },
    {
      id: "campaign",
      image: "/services/graphic-design/services/svc-campaign.webp",
      imageAlt: { ar: "ملصق حملة إعلانية بأسلوب هندسي مجرد على حائط عرض مع بطاقات حملة متناسقة", en: "An abstract geometric advertising campaign poster on a display wall with matching campaign cards" },
      title: { ar: "تصميم الحملات", en: "Campaign Design" },
      desc: {
        ar: "نحول الأفكار التسويقية إلى اتجاهات بصرية متكاملة تربط جميع مواد الحملة برسالة وهوية موحدة.",
        en: "We turn marketing ideas into complete visual directions that tie every campaign asset to one message and one identity.",
      },
    },
    {
      id: "guidelines",
      image: "/services/graphic-design/services/svc-guidelines.webp",
      imageAlt: { ar: "دليل هووية مفتوح يعرض عينات ألوان وقواعد التكوين مع نسخة أخرى مغلقة", en: "An open brand guidelines manual showing colour specimens and composition rules beside a closed volume" },
      title: { ar: "أدلة الهوية", en: "Brand Guidelines" },
      desc: {
        ar: "نجهز أدلة استخدام توضح قواعد تطبيق الهوية، وتساعد على الحفاظ على اتساقها في جميع الاستخدامات.",
        en: "We prepare usage manuals that clarify how the identity is applied — and help keep it consistent everywhere it is used.",
      },
    },
    {
      id: "digital",
      image: "/services/graphic-design/services/svc-digital.webp",
      imageAlt: { ar: "لافتة موقع إلكتروني وغلاف كتاب إلكتروني وشرائح عرض تقديمي وترويسة بريد إلكتروني", en: "Website banner, e-book cover, presentation slides and email header" },
      title: { ar: "المواد الرقمية", en: "Digital Assets" },
      desc: {
        ar: "نصمم الأصول الرقمية والعروض التقديمية والأغلفة والمواد البصرية المناسبة لمختلف المنصات والاستخدامات.",
        en: "We design digital assets, presentations, covers and visual materials suited to different platforms and uses.",
      },
    },
  ] as GdService[],

  /* ---------- Section 4 — Visual Showcase (concept samples) ---------- */
  portfolioKicker: { ar: "معرض التصاميم", en: "CREATIVE PORTFOLIO" } as L<string>,
  portfolioTitle: { ar: "أعمالنا... حيث تتحول الأفكار إلى تصاميم.", en: "Our work... where ideas become designs." } as L<string>,
  portfolioDesc: {
    ar: "اكتشف نماذج بصرية توضح تنوع الأساليب الإبداعية وتطبيقات التصميم المختلفة.",
    en: "Explore visual samples illustrating the range of creative styles and design applications.",
  } as L<string>,
  /* Truthful labeling: these are CONCEPT DESIGN SAMPLES, not client work. */
  portfolioNote: {
    ar: "نماذج تصميمية (Concept Designs) تُعرض لتوضيح أساليبنا — وليست مشاريع عملاء منشورة.",
    en: "Concept design samples shown to illustrate our styles — not published client work.",
  } as L<string>,
  portfolioLabel: { ar: "نموذج تصميمي", en: "Concept Design" } as L<string>,
  portfolioFilters: [
    { key: "all", label: { ar: "الكل", en: "All" } as L<string> },
    { key: "identity", label: { ar: "الهوية البصرية", en: "Brand Identity" } as L<string> },
    { key: "advertising", label: { ar: "التصميم الإعلاني", en: "Advertising" } as L<string> },
    { key: "social", label: { ar: "المنصات الاجتماعية", en: "Social Media" } as L<string> },
    { key: "print", label: { ar: "المطبوعات", en: "Print" } as L<string> },
    { key: "packaging", label: { ar: "التغليف", en: "Packaging" } as L<string> },
    { key: "presentations", label: { ar: "العروض التقديمية", en: "Presentations" } as L<string> },
  ],
  portfolio: [
    {
      id: "w-brand",
      image: "/services/graphic-design/portfolio/identity.webp",
      imageAlt: { ar: "تصور تصميمي — الهوية البصرية", en: "Concept design — Brand Identity" },
      title: { ar: "نظام هوية متكامل لعلامة", en: "A Complete Brand Identity System" },
      category: { ar: "الهوية البصرية", en: "Brand Identity" },
      categoryKey: "identity",
      wide: true,
    },
    {
      id: "w-advertising",
      image: "/services/graphic-design/portfolio/campaign.webp",
      imageAlt: { ar: "تصور تصميمي — إعلان طرق ومظلة حافلة وإعلان اجتماعي لحملة واحدة", en: "Concept design — Billboard, bus shelter and social ad for one campaign" },
      title: { ar: "مفتاح بصري لحملة إعلانية", en: "An Advertising Campaign Key Visual" },
      category: { ar: "التصميم الإعلاني", en: "Advertising" },
      categoryKey: "advertising",
    },
    {
      id: "w-social",
      image: "/services/graphic-design/portfolio/social.webp",
      imageAlt: { ar: "تصور تصميمي — المنصات الاجتماعية", en: "Concept design — Social Media" },
      title: { ar: "منظومة قوالب للمنصات الاجتماعية", en: "A Social Media Template System" },
      category: { ar: "المنصات الاجتماعية", en: "Social Media" },
      categoryKey: "social",
    },
    {
      id: "w-print",
      image: "/services/graphic-design/portfolio/editorial.webp",
      imageAlt: { ar: "تصور تصميمي — المطبوعات", en: "Concept design — Print" },
      title: { ar: "تصميم تحريري للمطبوعات", en: "Editorial Print Design" },
      category: { ar: "المطبوعات", en: "Print" },
      categoryKey: "print",
      wide: true,
    },
    {
      id: "w-packaging",
      image: "/services/graphic-design/portfolio/packaging.webp",
      imageAlt: { ar: "تصور تصميمي — التغليف", en: "Concept design — Packaging" },
      title: { ar: "تغليف منتجات بهوية موحدة", en: "Product Packaging in One Identity" },
      category: { ar: "التغليف", en: "Packaging" },
      categoryKey: "packaging",
    },
    {
      id: "w-slides",
      image: "/services/graphic-design/portfolio/presentations.webp",
      imageAlt: { ar: "تصور تصميمي — العروض التقديمية", en: "Concept design — Presentations" },
      title: { ar: "عرض تقديمي بهوية العلامة", en: "A Brand-Identity Presentation Deck" },
      category: { ar: "العروض التقديمية", en: "Presentations" },
      categoryKey: "presentations",
    },
  ] as GdWork[],

  /* ---------- Section 5 — What We Master (10 capabilities) ---------- */
  capsKicker: { ar: "قدراتنا الإبداعية", en: "CREATIVE CAPABILITIES" } as L<string>,
  capsTitle: { ar: "ما الذي نتقنه؟", en: "What do we master?" } as L<string>,
  capsDesc: {
    ar: "نجمع بين المهارات الفنية والتفكير التصميمي لتقديم حلول بصرية متكاملة تخدم أهداف علامتك.",
    en: "We combine craft skills with design thinking to deliver complete visual solutions that serve your brand's goals.",
  } as L<string>,
  capabilities: [
    { id: "logos", icon: "mark", title: { ar: "تصميم الشعارات وأنظمتها", en: "Logo & mark systems" } },
    { id: "type", icon: "palette", title: { ar: "أنظمة الألوان والخطوط", en: "Colour & typography systems" } },
    { id: "bilingual", icon: "bilingual", title: { ar: "الهوية العربية واللاتينية", en: "Arabic & Latin identity" } },
    { id: "print", icon: "print", title: { ar: "تصميم المطبوعات", en: "Print design" } },
    { id: "templates", icon: "layers", title: { ar: "قوالب قابلة للتحرير", en: "Editable template systems" } },
    { id: "manuals", icon: "book", title: { ar: "أدلة الهوية البصرية", en: "Brand guidelines" } },
    { id: "covers", icon: "cover", title: { ar: "تصميم أغلفة المنتجات", en: "Packaging & covers" } },
    { id: "social", icon: "share", title: { ar: "أصول المنصات الاجتماعية", en: "Social media assets" } },
    { id: "decks", icon: "slides", title: { ar: "العروض التقديمية", en: "Presentation design" } },
    { id: "export", icon: "export", title: { ar: "إعداد ملفات الطباعة", en: "Print-ready file preparation" } },
  ] as GdCapability[],

  /* ---------- Section 6 — Use Cases (4) ---------- */
  useCasesKicker: { ar: "حالات الاستخدام", en: "USE CASES" } as L<string>,
  useCasesTitle: { ar: "متى تحتاج إلى خدمات التصميم الجرافيكي؟", en: "When do you need graphic design services?" } as L<string>,
  useCasesDesc: {
    ar: "تختلف احتياجات كل علامة حسب مرحلتها وأهدافها، ونساعدك على اختيار الحل البصري المناسب.",
    en: "Every brand's needs differ with its stage and goals — we help you choose the right visual solution.",
  } as L<string>,
  useCases: [
    {
      id: "uc-new",
      image: "/services/graphic-design/use-cases/new-brand.webp",
      imageAlt: {
        ar: "تحويل اسم مشروع جديد إلى هوية بصرية منظمة — صورة توضيحية",
        en: "Turning a new project name into an organized visual identity — illustrative image",
      },
      title: { ar: "علامة جديدة تحتاج إلى هوية", en: "A new brand needs an identity" },
      desc: {
        ar: "اسم جديد أو مشروع في بدايته يحتاج إلى نظام بصري واضح يكون أساسًا لجميع تطبيقاته المستقبلية.",
        en: "A new name or early-stage project that needs a clear visual system — the foundation for everything built afterwards.",
      },
    },
    {
      id: "uc-realign",
      image: "/services/graphic-design/use-cases/consistency.webp",
      imageAlt: {
        ar: "تحويل مواد هوية متفرقة إلى نظام موحد ومتناسق — صورة توضيحية",
        en: "Transforming scattered identity materials into one coherent system — illustrative image",
      },
      title: { ar: "هوية موجودة فقدت اتساقها", en: "An existing identity that lost its consistency" },
      desc: {
        ar: "عندما تصبح التصاميم غير متناسقة أو لا تعكس شخصية العلامة، نساعد على مراجعة النظام البصري وتنظيمه وتطويره.",
        en: "When designs become inconsistent or stop reflecting the brand's character, we review, reorganize and develop the visual system.",
      },
    },
    {
      id: "uc-campaign",
      image: "/services/graphic-design/use-cases/campaign.webp",
      imageAlt: {
        ar: "بناء اتجاه بصري موحد لحملة إطلاق منتج أو حملة موسمية — صورة توضيحية",
        en: "Building one unified visual direction for a product launch or seasonal campaign — illustrative image",
      },
      title: { ar: "حملة إطلاق أو موسم", en: "A launch or seasonal campaign" },
      desc: {
        ar: "عندما تحتاج إلى إطلاق منتج أو حملة تسويقية، نساعد على بناء اتجاه بصري موحد يعبر عن الرسالة.",
        en: "For a product launch or marketing campaign, we build one unified visual direction that carries the message.",
      },
    },
    {
      id: "uc-team",
      image: "/services/graphic-design/use-cases/daily-content.webp",
      imageAlt: {
        ar: "منظومة قوالب تساعد فريقًا ينشر محتوى يوميًا على اتساق التصميم — صورة توضيحية",
        en: "A template system keeping daily publishing consistent for a content team — illustrative image",
      },
      title: { ar: "فريق ينشر يوميًا", en: "A team that publishes daily" },
      desc: {
        ar: "عندما تحتاج إلى إنتاج محتوى بصري متكرر، نطور قوالب وأدلة تساعد على الحفاظ على جودة التصميم واتساقه.",
        en: "For recurring visual content, we develop templates and guides that keep design quality and consistency intact.",
      },
    },
  ] as GdUseCase[],

  /* ---------- Section 7 — Workflow (5 stages) ---------- */
  flowKicker: { ar: "منهجية العمل", en: "OUR WORKFLOW" } as L<string>,
  flowTitle: { ar: "كيف نحول أفكارك إلى تصاميم احترافية؟", en: "How do we turn your ideas into professional designs?" } as L<string>,
  flowDesc: {
    ar: "نتبع منهجية إبداعية منظمة تضمن فهم احتياجاتك وتطوير الحل البصري المناسب وتنفيذه بعناية.",
    en: "We follow an organized creative methodology that ensures we understand your needs, develop the right visual solution and execute it with care.",
  } as L<string>,
  stages: [
    {
      title: { ar: "نكتشف العلامة", en: "Discover the brand" },
      desc: { ar: "نفهم شخصية العلامة وجمهورها وأهدافها وطبيعة السوق الذي تعمل فيه.", en: "We understand the brand's personality, audience, goals and the market it operates in." },
    },
    {
      title: { ar: "نستكشف الاتجاهات", en: "Explore directions" },
      desc: { ar: "نطور اتجاهات بصرية مختلفة ونحدد الأسلوب الأنسب لهوية المشروع وأهدافه.", en: "We develop distinct visual directions and identify the style that best fits the project's identity and goals." },
    },
    {
      title: { ar: "ننقّح", en: "Refine" },
      desc: { ar: "نراجع التصاميم ونعمل على تحسين التفاصيل وفق الملاحظات والاتفاق على نطاق التعديلات.", en: "We review the designs and refine details according to feedback and the agreed revision scope." },
    },
    {
      title: { ar: "نبني النظام", en: "Build the system" },
      desc: { ar: "نحول الاتجاه المعتمد إلى تطبيقات وقواعد وأصول تصميمية تحافظ على الاتساق.", en: "We turn the approved direction into applications, rules and design assets that preserve consistency." },
    },
    {
      title: { ar: "نُسلّم ونُدرّب", en: "Hand over & train" },
      desc: { ar: "نجهز ملفات التسليم المناسبة للاستخدامات المتفق عليها ونوضح طريقة استخدام النظام البصري.", en: "We prepare handover files for the agreed uses and explain how to apply the visual system." },
    },
  ] as GdStage[],

  /* ---------- Section 8 — Why JANUS (4 benefits) ---------- */
  whyKicker: { ar: "لماذا جانوس", en: "WHY JANUS" } as L<string>,
  whyTitle: { ar: "لماذا تختار JANUS؟", en: "Why choose JANUS?" } as L<string>,
  whyDesc: {
    ar: "لأننا نرى التصميم باعتباره جزءًا من استراتيجية العلامة، وليس مجرد شكل بصري منفصل.",
    en: "Because we see design as part of the brand's strategy — not a detached visual layer.",
  } as L<string>,
  benefits: [
    {
      title: { ar: "انطباع أول يُحسب لك", en: "A first impression in your favour" },
      desc: { ar: "نساعد على بناء حضور بصري احترافي يترك انطباعًا واضحًا لدى جمهورك منذ اللحظة الأولى.", en: "We help build a professional visual presence that leaves a clear impression on your audience from the very first moment." },
    },
    {
      title: { ar: "اتساق يبني الثقة", en: "Consistency builds trust" },
      desc: { ar: "نطور نظامًا بصريًا متناسقًا يعزز التعرف على علامتك ويمنحها شخصية واضحة.", en: "We develop a coherent visual system that reinforces recognition and gives your brand a clear character." },
    },
    {
      title: { ar: "نظام لا ملفات مبعثرة", en: "A system, not scattered files" },
      desc: { ar: "نقدم أصولًا منظمة وأدلة استخدام تساعد فريقك على تطبيق الهوية بسهولة واتساق.", en: "You receive organized assets and usage guides that help your team apply the identity easily and consistently." },
    },
    {
      title: { ar: "مزدوج اللغة بأصالة", en: "Genuinely bilingual" },
      desc: { ar: "نراعي تطبيق الهوية بالعربية والإنجليزية بطريقة تحافظ على شخصية العلامة وتوازنها البصري في اللغتين.", en: "We apply the identity in Arabic and English in a way that preserves the brand's character and visual balance in both languages." },
    },
  ] as GdBenefit[],

  /* ---------- Section 9 — FAQ (5, responsibly answered) ---------- */
  faqTitle: { ar: "أسئلة شائعة حول التصميم الجرافيكي.", en: "Frequently asked questions about graphic design." } as L<string>,
  faqDesc: {
    ar: "إجابات تساعدك على فهم آلية العمل والتسليم وطبيعة الخدمات.",
    en: "Answers that help you understand how we work, what we deliver and the nature of the services.",
  } as L<string>,
  faq: [
    {
      q: { ar: "كم اتجاهًا تصميميًا تُقدّمون؟", en: "How many design directions do you present?" },
      a: {
        ar: "عدد الاتجاهات المتفق عليه يتحدد وفق نطاق المشروع ومرحلة علامتك؛ نحرص على أن يكون كل اتجاه مدروسًا بمنطقه وشخصيته، ونشرح لك لماذا يصلح لعلامتك قبل أن ننقّح المختار معك.",
        en: "The number of directions is agreed according to the project scope and your brand's stage; we make sure every direction is considered and has its own logic — and we explain why it fits your brand before refining the chosen one with you.",
      },
    },
    {
      q: { ar: "هل أحصل على الملفات المفتوحة؟", en: "Do I get the open source files?" },
      a: {
        ar: "صيغ التسليم والمصادر القابلة للتحرير تُحدَّد وفق متطلبات مشروعك والاستخدامات المتفق عليها — من ملفات الطباعة إلى صيغ الويب والمنصات — وتكون ضمن ما يُسلَّم لك عند الانتهاء.",
        en: "Deliverable formats and editable sources are defined by your project's requirements and the agreed uses — from print files to web and platform formats — and they are part of what is handed over to you.",
      },
    },
    {
      q: { ar: "كم جولة تعديل متاحة؟", en: "How many revision rounds are included?" },
      a: {
        ar: "جولات التعديل تُحدَّد بوضوح ضمن نطاق العمل والاتفاق قبل البدء؛ ونصمم جولاتنا لتكون مركّزة على قرارات محددة تخدم جودة النتيجة، لا تعديلات مفتوحة بلا نهاية.",
        en: "Revision rounds are clearly defined within the work scope and agreement before we start; our rounds are designed to focus on specific decisions that serve the result — not endless open-ended tweaks.",
      },
    },
    {
      q: { ar: "هل تصممون بالعربية؟", en: "Do you design in Arabic?" },
      a: {
        ar: "نعم؛ تصميم الهوية العربية أحد أساسات عملنا: خطوط عربية مناسبة للشخصية، وتشكيل وضبط سليم، واتساق بين العربية والإنجليزية داخل النظام البصري الواحد.",
        en: "Yes; Arabic identity design is one of our foundations — appropriate Arabic type, correct setting, and harmony between Arabic and English within one visual system.",
      },
    },
    {
      q: { ar: "هل تتابعون الطباعة؟", en: "Do you oversee printing?" },
      a: {
        ar: "نميّز بين أمرين: إعداد ملفات الطباعة بمواصفات صحيحة — وهو جزء أساسي من عملنا — وبين إدارة عملية الطباعة الفعلية؛ وما يشمله كل منهما يُحدَّد وفق الاتفاق.",
        en: "We distinguish between two things: preparing print files to correct specifications — a core part of our work — and managing the actual printing process; what each covers is defined by the agreement.",
      },
    },
  ] as GdFaq[],

  /* ---------- Section 10 — Final CTA ---------- */
  ctaTitle: { ar: "لِنحوّل أفكارك إلى تصاميم استثنائية.", en: "Let's turn your ideas into exceptional designs." } as L<string>,
  ctaDesc: {
    ar: "سواء كنت تبدأ علامة جديدة أو ترغب في تطوير حضورك البصري، دعنا نعمل معًا على بناء تجربة تصميم تعكس قيمة مشروعك.",
    en: "Whether you're starting a new brand or developing your visual presence, let's build a design experience that reflects your project's value.",
  } as L<string>,
  ctaButton: { ar: "ابدأ مشروعك الآن", en: "Start Your Project" } as L<string>,
  ctaSecondary: {
    ar: "تواصل معنا وابدأ رحلتك الإبداعية مع JANUS.",
    en: "Reach out and begin your creative journey with JANUS.",
  } as L<string>,
} as const;
