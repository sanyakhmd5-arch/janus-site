import type { L } from "@/lib/i18n";

/* ============================================================================
 * JANUS /packages — bilingual package-catalog content.
 *
 * STRATEGIC RESTRUCTURE (owner master brief):
 *   8 specialized service categories × LAUNCH/GROWTH/SCALE = 24 packages
 *   + 3 integrated packages + hosting/domain add-on options + custom
 *   solutions + pricing policy + gated testimonials + FAQ + final CTA.
 *
 * Category order is FIXED by the brief — Paid Advertising is first and the
 * most prominent marketing service; SEO and Social Media stay separate.
 *
 * COMMERCIAL ACCURACY GATES (brief §26):
 *  - No prices, ranges, currencies or discounts anywhere.
 *  - No invented clients, ratings, statistics, years or guarantees.
 *  - Deliverable quantities exactly as specified in the brief — never more.
 *  - Scope boundaries and exclusions are part of the content, not decoration.
 *  - No unlimited storage / bandwidth / revisions / support promises.
 *  - Ad spend is always separate from JANUS management fees.
 *
 * The legacy `PACKAGES` export below stays untouched: the homepage preview
 * (components/home/packages-preview.tsx) still renders it.
 * ========================================================================== */

/* ------------------------------------------------------------------ legacy */

export interface PackageInfo {
  slug: "launch" | "growth" | "scale";
  num: string;
  name: L<string>;
  who: L<string>;
  desc: L<string>;
  includes: L<string[]>;
  bestFor: L<string>;
}

export const PACKAGES: PackageInfo[] = [
  {
    slug: "launch",
    num: "01",
    name: { ar: "انطلاق", en: "Launch" },
    who: { ar: "لمن؟", en: "For whom?" },
    desc: {
      ar: "للعلامات الجديدة والشركات الناشئة التي تحتاج أساسًا رقميًا صحيحًا من اليوم الأول — بلا تعقيد وبلا تخبط.",
      en: "For new brands and startups that need a correct digital foundation from day one — without complexity and without confusion.",
    },
    includes: {
      ar: [
        "موقع تعريفي احترافي",
        "هوية بصرية أساسية",
        "إدارة منصات التواصل",
        "حملة تسويق رقمي مبدئية",
        "تقارير أداء شهرية",
      ],
      en: [
        "Professional informational website",
        "Essential visual identity",
        "Social media management",
        "Initial digital marketing campaign",
        "Monthly performance reports",
      ],
    },
    bestFor: {
      ar: "الأفضل لمن يبدأ رحلته الرقمية ويريد بداية صحيحة منظمة",
      en: "Best for those starting their digital journey who want an organized, correct start",
    },
  },
  {
    slug: "growth",
    num: "02",
    name: { ar: "نمو", en: "Growth" },
    who: { ar: "لمن؟", en: "For whom?" },
    desc: {
      ar: "للعلامات التي تجاوزت مرحلة التأسيس وتريد توسيع حضورها الرقمي ومضاعفة نتائجها.",
      en: "For brands past the foundation stage that want to expand their digital presence and multiply results.",
    },
    includes: {
      ar: [
        "تطوير موقع متقدم",
        "نظام هوية متكامل",
        "إدارة موسعة للمنصات",
        "حملات إعلانية مدفوعة",
        "تحسين محركات البحث",
        "تحليلات وتقارير معمقة",
      ],
      en: [
        "Advanced website development",
        "Complete identity system",
        "Expanded platform management",
        "Paid advertising campaigns",
        "Search engine optimization",
        "Deep analytics and reporting",
      ],
    },
    bestFor: {
      ar: "الأفضل لمن يملك أساسًا قائمًا ويريد مرتبة أعلى في السوق",
      en: "Best for those with an established foundation who want a higher market rank",
    },
  },
  {
    slug: "scale",
    num: "03",
    name: { ar: "توسّع", en: "Scale" },
    who: { ar: "لمن؟", en: "For whom?" },
    desc: {
      ar: "للشركات الراسخة التي تحتاج منظومة رقمية متكاملة تدير عملياتها وتوسّع حضورها في أسواق متعددة.",
      en: "For established companies that need a complete digital system that runs their operations and expands their presence across markets.",
    },
    includes: {
      ar: [
        "منصات وأنظمة مخصصة",
        "تطبيقات هاتف متقدمة",
        "أنظمة إدارة أعمال متكاملة",
        "استراتيجية توسّع شاملة",
        "فريق عمل مخصص لمشروعك",
        "تقارير تنفيذية دورية",
      ],
      en: [
        "Custom platforms and systems",
        "Advanced mobile applications",
        "Complete business management systems",
        "Comprehensive expansion strategy",
        "Dedicated team for your project",
        "Periodic executive reports",
      ],
    },
    bestFor: {
      ar: "الأفضل لمن يدير عمليات معقّدة ويريد بنية تحتية رقمية تليق بها",
      en: "Best for those running complex operations who want digital infrastructure worthy of them",
    },
  },
];

/* ------------------------------------------------------------- level system */

export type PkgLevel = "launch" | "growth" | "scale";

export const PKG_LEVELS: Record<PkgLevel, { label: L<string>; ar: L<string> }> = {
  launch: {
    label: { ar: "LAUNCH", en: "LAUNCH" },
    ar: { ar: "انطلاق", en: "Launch" },
  },
  growth: {
    label: { ar: "GROWTH", en: "GROWTH" },
    ar: { ar: "نمو", en: "Growth" },
  },
  scale: {
    label: { ar: "SCALE", en: "SCALE" },
    ar: { ar: "توسّع", en: "Scale" },
  },
};

/* -------------------------------------------------------- package blueprint */

export interface SpecializedPackage {
  level: PkgLevel;
  /** Arabic card title (e.g. «موقع انطلاقة»). */
  title: L<string>;
  /** Target customer line. */
  suitableFor: L<string>;
  /** One-line main objective. */
  objective: L<string>;
  /** Included deliverables — exact brief quantities, never inflated. */
  deliverables: L<string[]>;
}

/** Advertising platform chip (category A only). */
export interface AdsPlatform {
  name: L<string>;
  note: L<string>;
}

/** Domain & hosting transparency term (category B, brief §7). */
export interface HostingTerm {
  term: L<string>;
  def: L<string>;
}

/** Domain / hosting policy column (category B, brief §7). */
export interface HostingPolicy {
  title: L<string>;
  items: L<string[]>;
}

/** Category-B mandatory subsection (brief §7). */
export interface HostingTransparency {
  title: L<string>;
  intro: L<string>;
  terms: HostingTerm[];
  domain: HostingPolicy;
  hosting: HostingPolicy;
  never: L<string[]>;
}

/** Distinct extra block rendered inside a category panel. */
export interface CategoryExamples {
  title: L<string>;
  desc: L<string>;
  items: L<string[]>;
}

/** Visually prominent policy callout (brief §6 advertising exclusions). */
export interface CategoryCallout {
  text: L<string>;
}

export type PackageCategoryId =
  | "ads"
  | "web"
  | "apps"
  | "systems"
  | "social"
  | "seo"
  | "branding"
  | "media";

export interface PackageCategory {
  id: PackageCategoryId;
  /** Short label for the selector tab. */
  tab: L<string>;
  title: L<string>;
  desc: L<string>;
  /** lucide icon key used by the packages page icon map. */
  icon:
    | "megaphone"
    | "globe"
    | "smartphone"
    | "network"
    | "share"
    | "search"
    | "pen"
    | "clapper";
  /** On-brand service visual (public/services — transparent WebP). */
  image: string;
  imageAlt: L<string>;
  /** Maps to the existing contact-form service select. */
  serviceOption:
    | "web-development"
    | "seo"
    | "mobile-app-development"
    | "digital-systems"
    | "graphic-design"
    | "social-media-management"
    | "digital-marketing"
    | "media-production";
  /** Category-wide scope boundaries / exclusions (brief §6–§13). */
  boundaries: L<string[]>;
  boundariesTitle: L<string>;
  /** Supported ad platforms (category A only). */
  platformsTitle?: L<string>;
  platformsNote?: L<string>;
  platforms?: AdsPlatform[];
  /** Prominent mandatory policy line (category A). */
  callout?: CategoryCallout;
  /** System type examples (category D). */
  examples?: CategoryExamples;
  /** Domain & hosting transparency (category B). */
  hosting?: HostingTransparency;
  packages: [SpecializedPackage, SpecializedPackage, SpecializedPackage];
}

/* ============ CATEGORY A — Paid Advertising & Performance Marketing ====== */
/* Brief §6: FIRST category, most prominent marketing service on the page.  */

const CATEGORY_ADS: PackageCategory = {
  id: "ads",
  tab: { ar: "الإعلانات الممولة", en: "Paid Advertising" },
  title: {
    ar: "الإعلانات الممولة وإدارة الحملات",
    en: "Paid Advertising & Campaign Management",
  },
  desc: {
    ar: "نخطط وندير حملات إعلانية تستهدف الجمهور المناسب، ونربط الإبداع والتحليل والتحسين لتحقيق أهداف حملتك.",
    en: "We plan and manage advertising campaigns that target the right audience, connecting creativity, analysis and optimization to achieve your campaign goals.",
  },
  icon: "megaphone",
  image: "/services/paid-advertising.webp",
  imageAlt: {
    ar: "الإعلانات الممولة وإدارة الحملات الإعلانية الرقمية",
    en: "Paid advertising and digital campaign management",
  },
  serviceOption: "digital-marketing",
  platformsTitle: { ar: "المنصات المدعومة", en: "Supported platforms" },
  platformsNote: {
    ar: "تُختار المنصة وفق ملاءمتها لهدف الحملة والجمهور المستهدف.",
    en: "The platform is selected according to its suitability for the campaign objective and target audience.",
  },
  platforms: [
    {
      name: { ar: "Meta Ads", en: "Meta Ads" },
      note: { ar: "فيسبوك وإنستغرام", en: "Facebook and Instagram" },
    },
    {
      name: { ar: "Google Ads", en: "Google Ads" },
      note: {
        ar: "البحث، الشبكة الإعلانية، YouTube وأنواع الحملات المنطبقة الأخرى",
        en: "Search, Display, YouTube and other applicable campaign types",
      },
    },
    { name: { ar: "TikTok Ads", en: "TikTok Ads" }, note: { ar: "", en: "" } },
    { name: { ar: "Snapchat Ads", en: "Snapchat Ads" }, note: { ar: "", en: "" } },
    {
      name: { ar: "LinkedIn Ads", en: "LinkedIn Ads" },
      note: {
        ar: "عندما يكون الجمهور المستهدف مناسبًا",
        en: "When appropriate for the target audience",
      },
    },
  ],
  callout: {
    text: {
      ar: "ميزانية الإعلان منفصلة عن أتعاب الإدارة، وتُدفع مباشرة إلى المنصة الإعلانية.",
      en: "Ad spend is separate from management fees and is paid directly to the advertising platform.",
    },
  },
  boundariesTitle: { ar: "سياسات الاستثناءات الإعلانية", en: "Advertising exclusions & policies" },
  boundaries: {
    ar: [
      "ميزانية الإعلان غير مشمولة في أتعاب إدارة JANUS.",
      "يدفع العميل للمنصات الإعلانية مباشرة عبر حسابات يملكها.",
      "تبقى ملكية الحسابات الإعلانية وأصول التتبع والبيانات ذات الصلة للعميل.",
      "تُحدد كميات المواد الإعلانية صراحةً.",
      "الإنتاج الاحترافي وجلسات التصوير الموسعة منفصلة ما لم تُدرج كتابةً.",
      "تطوير صفحات الهبوط والتعديلات الكبيرة على الموقع منفصل ما لم يُدرج.",
      "لا نضمن المبيعات أو العملاء المحتملين أو ROAS أو نتائج إعلانية محددة.",
      "تُحدد فترة التقارير وتواتر التحسين مسبقًا.",
      "لا توصف المراقبة بأنها على مدار الساعة ما لم يوفرها اتفاق منفصل فعلًا.",
    ],
    en: [
      "Advertising spend is not included in JANUS management fees.",
      "Clients pay advertising platforms directly through accounts they own.",
      "The client retains ownership of advertising accounts, tracking assets and relevant business data.",
      "Ad creative quantities are explicitly defined.",
      "Professional production and extensive video shoots are separate unless included in writing.",
      "Landing page development and major website changes are separate unless included.",
      "We do not guarantee sales, leads, ROAS or specific advertising results.",
      "The reporting period and optimization frequency are defined in advance.",
      "Monitoring is never described as 24/7 unless a separate agreement genuinely provides it.",
    ],
  },
  packages: [
    {
      level: "launch",
      title: { ar: "بداية إعلانية مدروسة", en: "A Considered Advertising Start" },
      suitableFor: {
        ar: "للأعمال التي تبدأ الإعلان الممول لأول مرة.",
        en: "For businesses starting paid advertising for the first time.",
      },
      objective: {
        ar: "الهدف: انطلاقة إعلانية واضحة على منصة واحدة بهدف محدد.",
        en: "Goal: a clear advertising start on one platform with one defined objective.",
      },
      deliverables: {
        ar: [
          "تقييم أولي للأعمال والحملة",
          "منصة إعلانية واحدة مختارة",
          "هدف حملة واحد محدد",
          "إعداد أولي للجمهور والاستهداف",
          "بناء هيكل الحملة وإعداداتها",
          "حتى نسختين من المواد الإعلانية إذا كانت مشمولة في النطاق المعتمد",
          "إعداد تتبع أساسي حيثما يكون ممكنًا تقنيًا",
          "مراقبة الحملة وتحسينها",
          "تقرير أداء شهري",
        ],
        en: [
          "Initial business and campaign assessment",
          "One selected advertising platform",
          "One defined campaign objective",
          "Initial audience and targeting setup",
          "Campaign structure and configuration",
          "Up to two ad creative variations, if included in the approved scope",
          "Basic tracking setup where technically applicable",
          "Campaign monitoring and optimization",
          "Monthly performance report",
        ],
      },
    },
    {
      level: "growth",
      title: { ar: "حملات ونمو", en: "Campaigns & Growth" },
      suitableFor: {
        ar: "للأعمال التي تريد إدارة إعلانية منتظمة ومستمرة.",
        en: "For businesses seeking consistent paid campaign management.",
      },
      objective: {
        ar: "الهدف: إدارة حملات متعددة بقراءة أداء وتحسين مستمر.",
        en: "Goal: multi-campaign management with continuous performance reading and optimization.",
      },
      deliverables: {
        ar: [
          "حتى منصتين إعلانيتين",
          "حملات متعددة وفق الأهداف المتفق عليها",
          "بحث الجمهور وتقسيمه",
          "إعادة الاستهداف حيثما ينطبق",
          "استراتيجية الحملات والمواد الإعلانية",
          "حتى 4 نسخ من المواد الإعلانية شهريًا",
          "إعداد البكسل والوسوم وتتبع التحويلات حيثما ينطبق",
          "اختبار الجماهير والمواد الإعلانية",
          "تحسين منتظم ومراقبة الميزانية",
          "تقرير أداء بمؤشرات تكلفة النتيجة",
          "توصيات لفترة الحملة التالية",
        ],
        en: [
          "Up to two advertising platforms",
          "Multiple campaigns based on agreed objectives",
          "Audience research and segmentation",
          "Retargeting setup where applicable",
          "Campaign and creative strategy",
          "Up to four ad creative variations per month",
          "Pixel, tag and conversion tracking configuration where applicable",
          "Testing of audiences and creatives",
          "Regular optimization and budget monitoring",
          "Performance report with cost-per-result indicators",
          "Recommendations for the next campaign period",
        ],
      },
    },
    {
      level: "scale",
      title: { ar: "أداء إعلاني متقدم", en: "Advanced Advertising Performance" },
      suitableFor: {
        ar: "للأعمال التي تدير نشاطًا إعلانيًا أكبر أو أكثر تعقيدًا.",
        en: "For businesses managing larger or more complex advertising activities.",
      },
      objective: {
        ar: "الهدف: استراتيجية إعلانية متقدمة عبر منصات متعددة ومراجعات دورية.",
        en: "Goal: an advanced multi-platform advertising strategy with periodic reviews.",
      },
      deliverables: {
        ar: [
          "حتى ثلاث منصات إعلانية في النطاق القياسي",
          "استراتيجية حملات متعددة",
          "تقسيم جماهير متقدم",
          "إعادة الاستهداف وتخطيط مسار التحويل",
          "تتبع تحويلات متقدم حيثما تدعمه المنصات تقنيًا",
          "حتى 6 نسخ من المواد الإعلانية شهريًا",
          "استراتيجية اختبار A/B",
          "تحليل أداء الحملات",
          "تحسين منتظم وتوصيات توزيع الميزانية",
          "تقارير عبر المنصات",
          "اجتماعات مراجعة استراتيجية دورية",
        ],
        en: [
          "Up to three advertising platforms in the standard scope",
          "Multi-campaign strategy",
          "Advanced audience segmentation",
          "Retargeting and funnel planning",
          "Advanced conversion tracking where technically supported",
          "Up to six ad creative variations per month",
          "A/B testing strategy",
          "Campaign performance analysis",
          "Regular optimization and budget allocation recommendations",
          "Cross-platform reporting",
          "Periodic strategic review meetings",
        ],
      },
    },
  ],
};

/* ============== CATEGORY B — Web Development & Hosting (brief §7) ======== */

const CATEGORY_WEB: PackageCategory = {
  id: "web",
  tab: { ar: "المواقع والاستضافة", en: "Web & Hosting" },
  title: { ar: "تطوير المواقع والاستضافة", en: "Web Development & Hosting" },
  desc: {
    ar: "نبني مواقع احترافية متوافقة مع هوية أعمالك، ونوضح لك متطلبات الدومين والاستضافة والتشغيل من البداية.",
    en: "We build professional websites aligned with your brand identity, and clarify domain, hosting and deployment requirements from the start.",
  },
  icon: "globe",
  image: "/services/web-development.webp",
  imageAlt: {
    ar: "تطوير المواقع وترتيبات الدومين والاستضافة",
    en: "Web development and domain & hosting arrangements",
  },
  serviceOption: "web-development",
  boundariesTitle: { ar: "حدود النطاق", en: "Scope boundaries" },
  boundaries: {
    ar: [
      "التجارة الإلكترونية وبوابات الدفع وأنظمة الحجز والعضويات والمنصات المخصصة تتطلب نطاقًا تقنيًا وعرضًا منفصلين.",
      "التراخيص المدفوعة والترجمة الاحترافية وإدخال المحتوى واسع النطاق منفصلة ما لم تُدرج صراحة.",
      "لا نضمن ترتيبًا في محركات البحث أو نتائج SEO محددة.",
    ],
    en: [
      "E-commerce, payment gateways, booking systems, memberships and custom platforms require a separate technical scope and quotation.",
      "Paid licenses, professional translation and large-scale content entry are separate unless explicitly included.",
      "Search engine rankings or specific SEO results are never guaranteed.",
    ],
  },
  hosting: {
    title: {
      ar: "الدومين والاستضافة.. كل شيء واضح من البداية",
      en: "Domain & hosting — everything clear from the start",
    },
    intro: {
      ar: "نميّز بينك وبين كل بند من بنود التشغيل حتى تعرف بالضبط ما تدفع مقابلته ومتى يتجدد:",
      en: "We separate each operations item so you know exactly what you are paying for and when it renews:",
    },
    terms: [
      {
        term: { ar: "تسجيل الدومين", en: "Domain registration" },
        def: {
          ar: "حجز اسم الموقع الإلكتروني باسمك وملكيتك لمدة تسجيل محددة.",
          en: "Reserving the website address in your name and ownership for a defined registration period.",
        },
      },
      {
        term: { ar: "الاستضافة", en: "Web hosting" },
        def: {
          ar: "المساحة والموارد التقنية التي يعمل عليها موقعك على خوادم مزود الخدمة.",
          en: "The storage and technical resources your website runs on, on the provider's servers.",
        },
      },
      {
        term: { ar: "شهادة SSL", en: "SSL certificate" },
        def: {
          ar: "شهادة التشفير التي تؤمّن الاتصال بين زوار موقعك والموقع.",
          en: "The encryption certificate that secures the connection between your visitors and your website.",
        },
      },
      {
        term: { ar: "نشر الموقع", en: "Website deployment" },
        def: {
          ar: "إطلاق الموقع على الاستضافة وضبط إعدادات التشغيل.",
          en: "Launching the website on the hosting and configuring its operation settings.",
        },
      },
      {
        term: { ar: "النسخ الاحتياطي", en: "Backup configuration" },
        def: {
          ar: "نسخ دورية لبيانات الموقع تُستعاد عند الحاجة وفق جدول محدد.",
          en: "Periodic copies of the website data that can be restored when needed, on a defined schedule.",
        },
      },
      {
        term: { ar: "الصيانة التقنية", en: "Technical maintenance" },
        def: {
          ar: "متابعة التحديثات والأمان والأداء وفق نطاق صيانة متفق عليه.",
          en: "Updates, security and performance follow-up under an agreed maintenance scope.",
        },
      },
      {
        term: { ar: "التجديد السنوي", en: "Annual renewal" },
        def: {
          ar: "استمرار الدومين والاستضافة بعد الفترة الأولية مقابل رسوم تجديد معلنة.",
          en: "Continuing the domain and hosting after the initial period for a stated renewal fee.",
        },
      },
    ],
    domain: {
      title: { ar: "الدومين", en: "Domain" },
      items: {
        ar: [
          "يُسجَّل الدومين باسم العميل وملكيته الكاملة.",
          "تُوضَّح مدة التسجيل المتفق عليها.",
          "التجديد بعد الفترة الأولية المشمولة يُحتسب بشكل منفصل.",
          "يُتحقق من توفر الدومين قبل اعتماد عرض السعر.",
        ],
        en: [
          "The domain is registered in the client's full ownership.",
          "The agreed registration period is clarified.",
          "Renewal after the included initial period is separately charged.",
          "Domain availability is checked before confirming the quotation.",
        ],
      },
    },
    hosting: {
      title: { ar: "الاستضافة", en: "Hosting" },
      items: {
        ar: [
          "يُحدد نوع الاستضافة ومواردها بوضوح.",
          "تُوضَّح حدود التخزين والاستخدام.",
          "يُوضَّح ما إذا كانت النسخ الاحتياطية مشمولة وتواترها.",
          "يُوضَّح مستوى الدعم المشمول.",
          "التجديد بعد الفترة الأولية المشمولة يُحتسب بشكل منفصل.",
          "الاستضافة الأعلى موارد أو البنية السحابية تُسعَّر بشكل منفصل.",
        ],
        en: [
          "The hosting type and resources are clearly specified.",
          "Storage and usage limits are clarified.",
          "Whether backups are included, and their frequency, is clarified.",
          "The included support level is clarified.",
          "Renewal after the included initial period is separately charged.",
          "Higher-resource hosting or cloud infrastructure is quoted separately.",
        ],
      },
    },
    never: {
      ar: [
        "لا نَعِد بتخزين أو نقل بيانات أو حسابات بريد أو دعم غير محدود.",
        "لا نَعِد بخطة استضافة ثابتة قبل تقييم متطلبات الموقع الفعلية.",
        "خدمات البريد المدفوعة والتراخيص المدفعة واشتراكات الأطراف الثالثة لا تُدرج ما لم تُذكر صراحة.",
        "لمشاريع SCALE نوصي بخادم VPS أو سحابي أو بيئة مخصصة بعد التقييم التقني فقط.",
        "لا نلمّح أبدًا إلى أن تجديد الاستضافة مجاني للأبد.",
      ],
      en: [
        "We never promise unlimited storage, bandwidth, email accounts or support.",
        "We never promise a fixed hosting plan before assessing the actual website requirements.",
        "Paid email services, premium licenses and third-party subscriptions are not included unless explicitly stated.",
        "For SCALE projects we recommend a suitable VPS, cloud or dedicated environment only after technical assessment.",
        "We never imply that hosting renewal is free forever.",
      ],
    },
  },
  packages: [
    {
      level: "launch",
      title: { ar: "موقع انطلاقة", en: "Launch Website" },
      suitableFor: {
        ar: "للأعمال والعلامات الجديدة التي تحتاج حضورًا رقميًا احترافيًا.",
        en: "For new businesses and brands that need a professional online presence.",
      },
      objective: {
        ar: "الهدف: موقع احترافي جاهز للانطلاق بترتيبات تشغيل واضحة.",
        en: "Goal: a professional website ready to launch with clear operations arrangements.",
      },
      deliverables: {
        ar: [
          "صفحة هبوط واحدة أو حتى خمس صفحات بسيطة حسب النطاق",
          "تصميم مخصص متجاوب",
          "نموذج تواصل أساسي",
          "تكامل واتساب ومنصات التواصل",
          "SEO تقني أساسي",
          "خريطة موقع وتحضير الفهرسة",
          "إعداد شهادة SSL",
          "اختبار أولي للموقع",
          "تسجيل الدومين واستضافة أساسية للسنة الأولى، فقط عندما تسمح خطة الاستضافة المعتمدة ومتطلبات الموقع بذلك",
          "النشر الأولي والإعداد",
        ],
        en: [
          "One landing page or up to five simple pages, according to scope",
          "Custom responsive design",
          "Basic contact form",
          "WhatsApp and social media integration",
          "Basic technical SEO",
          "Sitemap and indexing preparation",
          "SSL configuration",
          "Initial website testing",
          "Domain registration and basic hosting for the first year, only when the approved hosting plan and website requirements allow it",
          "Initial deployment and configuration",
        ],
      },
    },
    {
      level: "growth",
      title: { ar: "موقع نمو", en: "Growth Website" },
      suitableFor: {
        ar: "للأعمال القائمة التي تحتاج موقعًا أكمل وأكثر تخصيصًا.",
        en: "For established businesses that need a more complete and customized website.",
      },
      objective: {
        ar: "الهدف: موقع مؤسسي مخصص مع ترتيبات استضافة مُدارة واضحة.",
        en: "Goal: a customized corporate website with clear managed-hosting arrangements.",
      },
      deliverables: {
        ar: [
          "حتى 10–12 صفحة وفق خريطة الموقع المعتمدة",
          "تصميم UI/UX مخصص",
          "تطوير متجاوب",
          "دعم العربية والإنجليزية عند الاتفاق",
          "مدونة أو معرض أعمال حيثما ينطبق",
          "تكامل Google Analytics و Search Console",
          "On-Page SEO أساسي",
          "نماذج تواصل وتكاملات مختارة",
          "اختبارات أداء",
          "دومين واستضافة مُدارة مناسبة للسنة الأولى وفق الخطة المتفق عليها",
          "إعداد SSL والنسخ الاحتياطي المجدول وفق إمكانات مزود الاستضافة",
        ],
        en: [
          "Up to 10–12 pages according to the approved sitemap",
          "Custom UI/UX design",
          "Responsive development",
          "Arabic and English support when agreed",
          "Blog or portfolio functionality when applicable",
          "Google Analytics and Search Console integration",
          "Basic On-Page SEO",
          "Contact forms and selected integrations",
          "Performance testing",
          "Domain and suitable managed hosting for the first year, according to the agreed plan",
          "SSL and scheduled backup configuration according to hosting provider capabilities",
        ],
      },
    },
    {
      level: "scale",
      title: { ar: "حلول ويب متقدمة", en: "Advanced Web Solutions" },
      suitableFor: {
        ar: "للأعمال التي تحتاج منصة ويب مخصصة ووظائف أكثر تقدمًا.",
        en: "For businesses requiring a custom web platform and more advanced functionality.",
      },
      objective: {
        ar: "الهدف: منصة ويب مبنية حول متطلباتك وبتسليم تقني منظم.",
        en: "Goal: a web platform built around your requirements with a structured technical handover.",
      },
      deliverables: {
        ar: [
          "موقع أو منصة ويب مخصصة",
          "UI/UX متقدم",
          "وظائف مخصصة",
          "نظام إدارة محتوى أو لوحة تحكم عند الحاجة",
          "تكاملات API مختارة",
          "مسارات عمل وأدوار مستخدمين متقدمة حيثما ينطبق",
          "اختبارات تقنية وتوثيق",
          "بنية استضافة تُختار وفق متطلبات النظام",
          "النشر والتسليم التقني",
        ],
        en: [
          "Custom website or web platform",
          "Advanced UI/UX",
          "Custom functionality",
          "CMS or dashboard where required",
          "Selected API integrations",
          "Advanced workflows and user roles where applicable",
          "Technical testing and documentation",
          "Hosting architecture selected according to system requirements",
          "Deployment and technical handover",
        ],
      },
    },
  ],
};

/* ========= CATEGORY C — Mobile Application Development (brief §8) ======== */

const CATEGORY_APPS: PackageCategory = {
  id: "apps",
  tab: { ar: "تطبيقات الهاتف", en: "Mobile Apps" },
  title: { ar: "تطوير تطبيقات الهاتف", en: "Mobile Application Development" },
  desc: {
    ar: "نحوّل فكرتك إلى تطبيق عملي لنظامي iOS وAndroid، بتجربة استخدام مدروسة وبنية تقنية قابلة للتوسع.",
    en: "We turn your idea into a practical app for iOS and Android, with a considered user experience and a scalable technical architecture.",
  },
  icon: "smartphone",
  image: "/services/mobile-app-development.webp",
  imageAlt: {
    ar: "تطوير تطبيقات الهاتف لنظامي iOS وAndroid",
    en: "Mobile application development for iOS and Android",
  },
  serviceOption: "mobile-app-development",
  boundariesTitle: { ar: "حدود نطاق التطبيقات", en: "Application scope boundaries" },
  boundaries: {
    ar: [
      "يُحدد عدد الشاشات والوظائف بعد مرحلة استكشاف المتطلبات.",
      "حسابات مطوري App Store و Google Play يملكها العميل ويتحمل تكلفتها.",
      "واجهات API والخدمات المدفعة من الأطراف الثالثة منفصلة ما لم تُحدد.",
      "الاستضافة والخدمات الخلفية تُحدد في عرض السعر.",
      "موافقات بوابات الدفع ورسوم المعاملات تخضع لمزود الخدمة المعني.",
      "الصيانة والتوسع الوظيفي ليسا غير محدودين.",
      "لا نَعِد بتاريخ تسليم قبل تقييم المتطلبات والتكاملات.",
    ],
    en: [
      "The number of screens and functions is defined after the discovery stage.",
      "App Store and Google Play developer accounts are owned and paid for by the client.",
      "Third-party APIs and paid services are separate unless specified.",
      "Hosting and backend infrastructure are defined in the quotation.",
      "Payment gateway approval and transaction fees are controlled by the relevant provider.",
      "Maintenance and feature expansion are not unlimited.",
      "We do not promise a delivery date before requirements and integrations are evaluated.",
    ],
  },
  packages: [
    {
      level: "launch",
      title: { ar: "تطبيق MVP", en: "MVP Application" },
      suitableFor: {
        ar: "للشركات الناشئة والأعمال التي تتحقق من فكرة منتج محددة.",
        en: "For startups and businesses validating a focused product idea.",
      },
      objective: {
        ar: "الهدف: نسخة أولى عملية من فكرتك تصلح للاختبار والانطلاق.",
        en: "Goal: a practical first version of your idea, ready for testing and launch.",
      },
      deliverables: {
        ar: [
          "استكشاف المتطلبات",
          "نطاق MVP محدد",
          "تصميم UX/UI للشاشات الأساسية المتفق عليها",
          "تطوير التطبيق بمنهجية مناسبة عبر المنصات أو أصلية",
          "تسجيل ودخول المستخدمين الأساسي حيثما يلزم",
          "الوظائف الأساسية للتطبيق",
          "إعداد الخدمات الخلفية وقاعدة البيانات وفق المشروع",
          "قدرات إدارية أساسية حيثما يتطلب النطاق",
          "الاختبار على أجهزة متفق عليها",
          "تحضير النشر",
        ],
        en: [
          "Requirements discovery",
          "Defined MVP scope",
          "UX/UI design for agreed core screens",
          "Application development using a suitable cross-platform or native approach",
          "Basic user registration and authentication where needed",
          "Core application functionality",
          "Backend and database setup according to the project",
          "Basic administrative capabilities where required",
          "Testing on agreed devices",
          "Deployment preparation",
        ],
      },
    },
    {
      level: "growth",
      title: { ar: "تطبيق أعمال متكامل", en: "Complete Business Application" },
      suitableFor: {
        ar: "للأعمال التي تحتاج تطبيقًا لعملائها أكثر اكتمالًا.",
        en: "For businesses needing a more complete customer-facing application.",
      },
      objective: {
        ar: "الهدف: تطبيق متكامل لواجهة عملائك بنطاق وظيفي متفق عليه.",
        en: "Goal: a complete customer-facing application with an agreed functional scope.",
      },
      deliverables: {
        ar: [
          "متطلبات تفصيلية وتدفقات للمستخدمين",
          "UX/UI مخصص",
          "تسليم iOS وAndroid بالبنية المناسبة",
          "حسابات المستخدمين وملفاتهم الشخصية",
          "وحدات وظيفية متفق عليها",
          "إشعارات حيثما تنطبق",
          "تكامل بوابة الدفع عند الحاجة والدعم",
          "تكاملات API",
          "لوحة تحكم إدارية عند إدراجها في النطاق",
          "الاختبار وتحضير الإطلاق",
          "المساعدة في النشر على App Store و Google Play",
        ],
        en: [
          "Detailed requirements and user flows",
          "Custom UX/UI",
          "iOS and Android delivery using the appropriate architecture",
          "User accounts and profiles",
          "Agreed business modules",
          "Notifications where applicable",
          "Payment gateway integration when required and supported",
          "API integrations",
          "Administrative dashboard when included in the scope",
          "Testing and release preparation",
          "App Store and Google Play submission assistance",
        ],
      },
    },
    {
      level: "scale",
      title: { ar: "تطبيق متقدم", en: "Advanced Application" },
      suitableFor: {
        ar: "للمنتجات المعقدة والأعمال المتوسعة.",
        en: "For complex products and expanding businesses.",
      },
      objective: {
        ar: "الهدف: منتج رقمي متقدم ببنية قابلة للتوسع وتسليم تقني منظم.",
        en: "Goal: an advanced digital product with a scalable architecture and structured handover.",
      },
      deliverables: {
        ar: [
          "بنية منتج متقدمة",
          "أدوار وتدفقات متعددة للمستخدمين",
          "خدمات خلفية متقدمة",
          "تكاملات API معقدة",
          "مدفوعات أو اشتراكات أو خدمات موقع حيثما تطلب الأمر",
          "لوحة تحكم إدارية متقدمة",
          "قدرات تحليلات وتقارير",
          "اختبارات أداء وأمان",
          "تخطيط بنية تحتية قابلة للتوسع",
          "النشر على المتاجر وتسليم تقني منظم",
          "دعم ما بعد الإطلاق المتفق عليه",
        ],
        en: [
          "Advanced product architecture",
          "Multiple user roles and workflows",
          "Advanced backend services",
          "Complex API integrations",
          "Payments, subscriptions or location services as required",
          "Advanced administrative dashboard",
          "Analytics and reporting capabilities",
          "Performance and security testing",
          "Scalable infrastructure planning",
          "Store publishing and structured technical handover",
          "Agreed post-launch support",
        ],
      },
    },
  ],
};

/* ====== CATEGORY D — Digital Systems & Business Software (brief §9) ===== */

const CATEGORY_SYSTEMS: PackageCategory = {
  id: "systems",
  tab: { ar: "الأنظمة الرقمية", en: "Digital Systems" },
  title: {
    ar: "الأنظمة الرقمية والحلول البرمجية",
    en: "Digital Systems & Business Software",
  },
  desc: {
    ar: "نطور أنظمة مخصصة تربط عمليات شركتك وتساعدك على إدارة المبيعات والمخزون والعملاء والفرق والتقارير من خلال منظومة واحدة.",
    en: "We develop custom systems that connect your company's operations and help you manage sales, inventory, customers, teams and reports through one platform.",
  },
  icon: "network",
  image: "/services/digital-systems.webp",
  imageAlt: {
    ar: "الأنظمة الرقمية وحلول البرمجيات لإدارة الأعمال",
    en: "Digital systems and business software",
  },
  serviceOption: "digital-systems",
  examples: {
    title: { ar: "أمثلة على أنظمة نطورها", en: "Examples of systems we develop" },
    desc: {
      ar: "لكل مشروع وحداته ومساراته الخاصة — هذه أمثلة لا قائمة مغلقة:",
      en: "Every project has its own modules and workflows — these are examples, not a closed list:",
    },
    items: {
      ar: [
        "إدارة المخزون والمستودعات",
        "نقاط البيع وإدارة المبيعات",
        "أنظمة الحجز والمواعيد",
        "إدارة علاقات العملاء (CRM)",
        "إدارة الموارد البشرية",
        "إدارة العمليات والفرق",
        "لوحات تحكم إدارية مخصصة",
        "منصات إدارة الأعمال",
      ],
      en: [
        "Inventory and warehouse management",
        "POS and sales management",
        "Booking and appointment systems",
        "Customer relationship management (CRM)",
        "Human resources management",
        "Operations and team management",
        "Custom administrative dashboards",
        "Business management platforms",
      ],
    },
  },
  boundariesTitle: { ar: "حدود نطاق الأنظمة", en: "Systems scope boundaries" },
  boundaries: {
    ar: [
      "لا يُفترض تلقائيًا أن أي نظام يتضمن كل الوحدات.",
      "كل مشروع يحدد وحداته ومسارات عمله وأدوار مستخدميه وفروعه وتكاملاته ومتطلبات ترحيل بياناته.",
      "الوظائف المالية المعقدة و ERP والرواتب والمحاسبة والمتطلبات التنظيمية تتطلب تقييمًا تقنيًا منفصلًا.",
      "الخدمات والبنى المدفعة للأطراف الثالثة منفصلة ما لم تُدرج.",
      "لا يُقدَّم البرنامج المخصص كباقة ثابتة غير محدودة.",
    ],
    en: [
      "No system is assumed to automatically include every module.",
      "Each project defines its modules, workflows, user roles, branches, integrations and data migration requirements.",
      "Complex financial, ERP, payroll, accounting and regulatory functions require a separate technical assessment.",
      "Paid third-party services and infrastructure are separate unless included.",
      "Custom software is never presented as a fixed, unlimited package.",
    ],
  },
  packages: [
    {
      level: "launch",
      title: { ar: "نظام أساسي", en: "Essential System" },
      suitableFor: {
        ar: "للأعمال التي تحتاج رقمنة وحدة تشغيل واحدة واضحة.",
        en: "For businesses that need to digitize one clear operations module.",
      },
      objective: {
        ar: "الهدف: نظام أساسي يدير وحدة تشغيلية محددة بكفاءة.",
        en: "Goal: an essential system that efficiently manages one defined operations module.",
      },
      deliverables: {
        ar: [
          "تقييم أولي لعمليات العمل",
          "وحدة نظام أساسية محددة",
          "تصميم UI/UX لمسارات العمل المتفق عليها",
          "لوحة تحكم أساسية",
          "إعداد قاعدة البيانات",
          "توثيق المستخدمين والمصادقة",
          "أدوار وصلاحيات أساسية للمستخدمين",
          "وحدة العمليات الأساسية",
          "الاختبار والتسليم",
        ],
        en: [
          "Initial business process assessment",
          "Defined core system module",
          "UI/UX design for agreed workflows",
          "Basic dashboard",
          "Database setup",
          "User authentication",
          "Basic user roles and permissions",
          "Core operations module",
          "Testing and handover",
        ],
      },
    },
    {
      level: "growth",
      title: { ar: "نظام أعمال متكامل", en: "Complete Business System" },
      suitableFor: {
        ar: "للأعمال التي تريد ربط عدة وحدات تشغيلية في نظام واحد.",
        en: "For businesses that want to connect several operational modules in one system.",
      },
      objective: {
        ar: "الهدف: نظام متعدد الوحدات بتقارير وصلاحيات وتكاملات محددة.",
        en: "Goal: a multi-module system with defined reporting, permissions and integrations.",
      },
      deliverables: {
        ar: [
          "عدة وحدات نظام مترابطة",
          "لوحة تحكم متقدمة",
          "تحكم بالوصول وفق الأدوار",
          "تقارير وتحليلات",
          "أتمتة مسارات عمل مختارة",
          "إشعارات وتنبيهات حيثما تنطبق",
          "تكاملات API ضمن النطاق المتفق عليه",
          "تقييم ترحيل البيانات أو استيرادها",
          "اختبار قبول المستخدمين",
          "تدريب أساسي للموظفين",
          "النشر والتوثيق",
        ],
        en: [
          "Multiple related system modules",
          "Advanced dashboard",
          "Role-based access control",
          "Reporting and analytics",
          "Selected workflow automation",
          "Notifications and alerts where applicable",
          "API integrations within the agreed scope",
          "Data import or migration assessment",
          "User acceptance testing",
          "Basic staff training",
          "Deployment and documentation",
        ],
      },
    },
    {
      level: "scale",
      title: { ar: "منظومة تشغيل متقدمة", en: "Advanced Operations Platform" },
      suitableFor: {
        ar: "للمؤسسات التي تدير عمليات معقدة وربما عدة فروع.",
        en: "For organizations running complex operations, possibly across branches.",
      },
      objective: {
        ar: "الهدف: منظومة تشغيل متعددة الوحدات ببنية مؤسسية وخطة دعم متفق عليها.",
        en: "Goal: a multi-module operations platform with an institutional architecture and an agreed support plan.",
      },
      deliverables: {
        ar: [
          "نظام أعمال متعدد الوحدات",
          "صلاحيات متقدمة وهيكل تنظيمي",
          "دعم عدة فروع حيثما يطلب",
          "تقارير ولوحات تحكم متقدمة",
          "أتمتة مسارات العمل",
          "تكاملات API وأطراف ثالثة",
          "تخطيط ترحيل البيانات",
          "اختبارات نظام متقدمة",
          "النشر وتدريب الموظفين",
          "التوثيق التقني",
          "خطة دعم وتطوير متفق عليها",
        ],
        en: [
          "Multi-module business system",
          "Advanced permissions and organizational structure",
          "Multi-branch support where required",
          "Advanced reporting and dashboards",
          "Workflow automation",
          "API and third-party integrations",
          "Data migration planning",
          "Advanced system testing",
          "Deployment and staff training",
          "Technical documentation",
          "Agreed support and development plan",
        ],
      },
    },
  ],
};

/* ========== CATEGORY E — Social Media Management (brief §10) ============ */

const CATEGORY_SOCIAL: PackageCategory = {
  id: "social",
  tab: { ar: "منصات التواصل", en: "Social Media" },
  title: { ar: "إدارة منصات التواصل الاجتماعي", en: "Social Media Management" },
  desc: {
    ar: "نساعد علامتك على بناء حضور مستمر من خلال تخطيط المحتوى وإدارته وتحليل أدائه.",
    en: "We help your brand build a consistent presence through content planning, management and performance analysis.",
  },
  icon: "share",
  image: "/services/social-media-management.webp",
  imageAlt: {
    ar: "إدارة منصات التواصل الاجتماعي",
    en: "Social media management",
  },
  serviceOption: "social-media-management",
  boundariesTitle: { ar: "الاستثناءات", en: "Exclusions" },
  boundaries: {
    ar: [
      "ميزانية الإعلانات المدفوعة — الإعلانات الممولة فئة خدمية مستقلة بباقاتها الخاصة.",
      "دعم العملاء على مدار الساعة.",
      "أتعاب المؤثرين.",
      "التصوير الميداني الاحترافي ما لم يُدرج.",
      "التعديلات غير المحدودة.",
      "منصات أو لغات إضافية خارج النطاق المتفق عليه.",
    ],
    en: [
      "Paid advertising budget — paid advertising is a separate category with its own packages.",
      "24/7 customer support.",
      "Influencer fees.",
      "Professional on-location filming unless included.",
      "Unlimited revisions.",
      "Additional platforms or languages outside the agreed scope.",
    ],
  },
  packages: [
    {
      level: "launch",
      title: { ar: "حضور منتظم", en: "Consistent Presence" },
      suitableFor: {
        ar: "للعلامات التي تبدأ نشرًا منتظمًا ومنهجيًا على منصة واحدة.",
        en: "For brands starting an organized, consistent publishing rhythm on one platform.",
      },
      objective: {
        ar: "الهدف: حضور شهري منتظم بمحتوى مصمم وفق خطة واضحة.",
        en: "Goal: a consistent monthly presence with content designed to a clear plan.",
      },
      deliverables: {
        ar: [
          "منصة واحدة",
          "خطة محتوى شهرية",
          "حتى 8 تصاميم ثابتة",
          "حتى 2 فيديو قصير بمواد يوفرها العميل",
          "كتابة النصوص والتعليقات",
          "الجدولة والنشر",
          "تقرير شهري أساسي",
        ],
        en: [
          "One platform",
          "Monthly content plan",
          "Up to 8 static designs",
          "Up to 2 short-form videos using client-provided material",
          "Copywriting and captions",
          "Scheduling and publishing",
          "Basic monthly report",
        ],
      },
    },
    {
      level: "growth",
      title: { ar: "إدارة ونمو", en: "Management & Growth" },
      suitableFor: {
        ar: "للعلامات التي تريد توسيع الحضور وتفعيل التواصل مع الجمهور.",
        en: "For brands that want to expand their presence and activate audience engagement.",
      },
      objective: {
        ar: "الهدف: إدارة أوسع للمحتوى والمجتمع مع قراءة شهرية للأداء.",
        en: "Goal: broader content and community management with a monthly performance read.",
      },
      deliverables: {
        ar: [
          "منصتان",
          "استراتيجية شهرية",
          "حتى 12 تصميمًا ثابتًا",
          "حتى 4 فيديوهات قصيرة",
          "حتى 8 وحدات محتوى ستوري",
          "النشر والجدولة",
          "إدارة المجتمع ضمن ساعات عمل متفق عليها",
          "تقرير وتوصيات شهرية",
        ],
        en: [
          "Two platforms",
          "Monthly strategy",
          "Up to 12 static designs",
          "Up to 4 short-form videos",
          "Up to 8 Story content units",
          "Publishing and scheduling",
          "Community management within agreed working hours",
          "Monthly report and recommendations",
        ],
      },
    },
    {
      level: "scale",
      title: { ar: "إدارة موسعة", en: "Expanded Management" },
      suitableFor: {
        ar: "للعلامات التي تحتاج إدارة متقدمة متعددة المنصات وتخطيطًا للحملات.",
        en: "For brands that need advanced multi-platform management and campaign planning.",
      },
      objective: {
        ar: "الهدف: إدارة احترافية موسعة مبنية على تحليل واستراتيجية متقدمة.",
        en: "Goal: expanded professional management built on analysis and advanced strategy.",
      },
      deliverables: {
        ar: [
          "حتى ثلاث منصات",
          "استراتيجية محتوى متقدمة",
          "حتى 16 تصميمًا ثابتًا",
          "حتى 6 فيديوهات قصيرة",
          "حتى 12 وحدة ستوري",
          "تخطيط الحملات",
          "إدارة مجتمع وفق سياسة استجابة متفق عليها",
          "تحليل المنافسين",
          "تقارير أداء ومراجعات دورية",
        ],
        en: [
          "Up to three platforms",
          "Advanced content strategy",
          "Up to 16 static designs",
          "Up to 6 short-form videos",
          "Up to 12 Story content units",
          "Campaign planning",
          "Community management under an agreed response policy",
          "Competitor analysis",
          "Performance reports and periodic reviews",
        ],
      },
    },
  ],
};

/* ============= CATEGORY F — SEO & Organic Growth (brief §11) ============ */

const CATEGORY_SEO: PackageCategory = {
  id: "seo",
  tab: { ar: "تحسين محركات البحث", en: "SEO" },
  title: {
    ar: "تحسين محركات البحث والنمو العضوي",
    en: "SEO & Organic Growth",
  },
  desc: {
    ar: "نؤسس ظهورك العضوي في نتائج البحث ونبنيه شهرًا بعد شهر بتحسينات تقنية ومحتوى مدروس.",
    en: "We establish your organic presence in search results and build it month after month through technical optimization and considered content.",
  },
  icon: "search",
  image: "/services/seo.webp",
  imageAlt: {
    ar: "تحسين محركات البحث والنمو العضوي",
    en: "Search engine optimization and organic growth",
  },
  serviceOption: "seo",
  boundariesTitle: { ar: "الاستثناءات", en: "Exclusions" },
  boundaries: {
    ar: [
      "لا نضمن ترتيبًا في نتائج البحث.",
      "لا نضمن حجم زيارات أو عملاء محتملين.",
      "مهام التطوير الكبيرة منفصلة.",
      "كتابة المحتوى الموسعة وبناء الروابط تُحدد بشكل منفصل.",
      "خدمة SEO ليست هي خدمة الإعلانات الممولة.",
    ],
    en: [
      "No ranking guarantees.",
      "No guaranteed traffic or leads.",
      "Large development tasks are separate.",
      "Extensive content writing and link acquisition are separately scoped.",
      "SEO is not the same service as paid advertising.",
    ],
  },
  packages: [
    {
      level: "launch",
      title: { ar: "تأسيس الظهور", en: "Visibility Foundation" },
      suitableFor: {
        ar: "للأعمال التي تبدأ رحلتها في الظهور المنظم عبر محركات البحث.",
        en: "For businesses beginning their journey of organized search visibility.",
      },
      objective: {
        ar: "الهدف: تأسيس تقني سليم وقراءة أولية واضحة للأداء.",
        en: "Goal: a sound technical foundation and a clear initial performance read.",
      },
      deliverables: {
        ar: [
          "مراجعة SEO أولية للموقع",
          "إعداد أساسي لـ Search Console و Analytics",
          "بحث كلمات مفتاحية أولي",
          "مراجعة SEO تقنية",
          "تحسين On-Page أساسي للصفحات المتفق عليها",
          "فحص خريطة الموقع والفهرسة",
          "توصيات أولية",
        ],
        en: [
          "Initial website SEO review",
          "Basic Search Console and Analytics configuration",
          "Initial keyword research",
          "Technical SEO review",
          "Basic On-Page optimization for agreed pages",
          "Sitemap and indexing checks",
          "Initial recommendations",
        ],
      },
    },
    {
      level: "growth",
      title: { ar: "تحسين مستمر", en: "Continuous Optimization" },
      suitableFor: {
        ar: "للأعمال التي تريد مسار تحسين شهري منتظمًا وقابلًا للقياس.",
        en: "For businesses that want a regular, measurable monthly optimization track.",
      },
      objective: {
        ar: "الهدف: تحسين شهري مستمر مدعوم بالبيانات والتقارير.",
        en: "Goal: continuous monthly improvement driven by data and reporting.",
      },
      deliverables: {
        ar: [
          "SEO تقني مستمر",
          "بحث كلمات مفتاحية",
          "تحليل المنافسين",
          "تحسين شهري للصفحات المتفق عليها",
          "تخطيط المحتوى",
          "مراقبة الفهرسة",
          "تقارير شهرية",
          "توصيات تحسين",
        ],
        en: [
          "Ongoing technical SEO",
          "Keyword research",
          "Competitor analysis",
          "Monthly optimization of agreed pages",
          "Content planning",
          "Indexing monitoring",
          "Monthly reports",
          "Improvement recommendations",
        ],
      },
    },
    {
      level: "scale",
      title: { ar: "نمو عضوي متقدم", en: "Advanced Organic Growth" },
      suitableFor: {
        ar: "للأعمال التي تدير حضورًا في أسواق متعددة أو محتوى متعدد اللغات.",
        en: "For businesses operating across multiple markets or multilingual content.",
      },
      objective: {
        ar: "الهدف: استراتيجية SEO متقدمة تُدار بمراجعات وتقارير دورية.",
        en: "Goal: an advanced SEO strategy run with periodic audits and reviews.",
      },
      deliverables: {
        ar: [
          "استراتيجية SEO متقدمة",
          "نطاق موقع ومحتوى أوسع",
          "SEO متعدد الأسواق أو اللغات حيثما يناسب",
          "تدقيقات تقنية",
          "استراتيجية محتوى",
          "SEO محلي حيثما ينطبق",
          "تحليل المنافسين",
          "تقارير متقدمة واجتماعات مراجعة",
        ],
        en: [
          "Advanced SEO strategy",
          "Larger site and content scope",
          "Multi-market or multilingual SEO where appropriate",
          "Technical audits",
          "Content strategy",
          "Local SEO where applicable",
          "Competitor analysis",
          "Advanced reporting and review meetings",
        ],
      },
    },
  ],
};

/* ========== CATEGORY G — Branding & Graphic Design (brief §12) ========== */

const CATEGORY_BRANDING: PackageCategory = {
  id: "branding",
  tab: { ar: "الهوية والتصميم", en: "Branding" },
  title: { ar: "الهوية البصرية والتصميم الجرافيكي", en: "Branding & Graphic Design" },
  desc: {
    ar: "نطور لغة بصرية متكاملة تعكس شخصية علامتك التجارية وتمنحها حضورًا متناسقًا.",
    en: "We develop a complete visual language that reflects your brand's personality and gives it a consistent presence.",
  },
  icon: "pen",
  image: "/services/graphic-design.webp",
  imageAlt: {
    ar: "الهوية البصرية والتصميم الجرافيكي",
    en: "Brand identity and graphic design",
  },
  serviceOption: "graphic-design",
  boundariesTitle: { ar: "حدود النطاق", en: "Scope boundaries" },
  boundaries: {
    ar: [
      "تسجيل العلامات التجارية والخدمات القانونية وبحث التسمية ليست مشمولة تلقائيًا.",
      "تُحدد جولات التعديل وتسليم الملفات المصدرية بوضوح في عرض السعر.",
      "مشاريع التغليف واسعة النطاق وأبحاث السوق الموسعة تتطلب نطاقًا منفصلًا.",
    ],
    en: [
      "Trademark registration, legal services and naming research are not automatically included.",
      "Revision rounds and source-file delivery are clearly defined in the quotation.",
      "Large-scale packaging projects and extensive market research require a separate scope.",
    ],
  },
  packages: [
    {
      level: "launch",
      title: { ar: "هوية أساسية", en: "Essential Identity" },
      suitableFor: {
        ar: "للمشاريع الناشئة التي تحتاج أساسًا بصريًا صحيحًا ومتناسقًا.",
        en: "For new projects that need a correct, consistent visual foundation.",
      },
      objective: {
        ar: "الهدف: هوية بصرية أساسية جاهزة للاستخدام عبر قنواتك.",
        en: "Goal: an essential visual identity ready to use across your channels.",
      },
      deliverables: {
        ar: [
          "تطوير الشعار أو تحسينه بالاتفاق",
          "لوحة ألوان أساسية",
          "اختيار الخطوط",
          "تنويعات الشعار",
          "تصميم صورة الحساب والغلاف لمنصات التواصل",
          "دليل هوية أساسي",
        ],
        en: [
          "Logo development or agreed refinement",
          "Basic color palette",
          "Typography selection",
          "Logo variations",
          "Social media profile and cover designs",
          "Basic brand guide",
        ],
      },
    },
    {
      level: "growth",
      title: { ar: "هوية متكاملة", en: "Complete Identity" },
      suitableFor: {
        ar: "للعلامات التي تريد نظامًا بصريًا أوسع يواكب توسعها.",
        en: "For brands that want a broader visual system that keeps pace with their expansion.",
      },
      objective: {
        ar: "الهدف: نظام هوية متكامل يوحد حضورك في كل نقطة تواصل.",
        en: "Goal: a complete identity system that unifies your presence at every touchpoint.",
      },
      deliverables: {
        ar: [
          "نظام شعار أساسي وثانوي",
          "عناصر بصرية مساندة",
          "نظام ألوان وخطوط كامل",
          "دليل هوية موسّع",
          "أدوات مكتبية مختارة",
          "قوالب منصات التواصل الاجتماعي",
          "تطبيقات الهوية",
        ],
        en: [
          "Primary and secondary logo system",
          "Supporting visual elements",
          "Full color and typography system",
          "Expanded brand guidelines",
          "Selected stationery",
          "Social media templates",
          "Brand applications",
        ],
      },
    },
    {
      level: "scale",
      title: { ar: "نظام علامة تجارية موسّع", en: "Extended Brand System" },
      suitableFor: {
        ar: "للعلامات التي تحتاج نظامًا بصريًا مؤسسيًا قابلًا للتوسع.",
        en: "For brands that need an institutional, scalable visual system.",
      },
      objective: {
        ar: "الهدف: نظام علامة تجارية شامل يُدار بقواعد واضحة.",
        en: "Goal: a comprehensive brand system governed by clear rules.",
      },
      deliverables: {
        ar: [
          "استكشاف العلامة",
          "توجيه إبداعي",
          "نظام هوية موسّع",
          "دليل هوية شامل",
          "تطبيقات متعددة للهوية",
          "نظام تصميم للحملات",
          "قوالب قابلة لإعادة الاستخدام",
          "هوية حركية اختيارية كمخرج محدد التعريف",
        ],
        en: [
          "Brand discovery",
          "Creative direction",
          "Extended identity system",
          "Comprehensive brand guidelines",
          "Multiple brand applications",
          "Campaign design system",
          "Reusable templates",
          "Optional motion identity as a defined deliverable",
        ],
      },
    },
  ],
};

/* ============== CATEGORY H — Media Production (brief §13) =============== */

const CATEGORY_MEDIA: PackageCategory = {
  id: "media",
  tab: { ar: "الإنتاج الإعلامي", en: "Media Production" },
  title: { ar: "الإنتاج الإعلامي", en: "Media Production" },
  desc: {
    ar: "نحول الأفكار والرسائل التسويقية إلى محتوى بصري احترافي يخاطب جمهورك ويعبر عن علامتك.",
    en: "We turn ideas and marketing messages into professional visual content that speaks to your audience and expresses your brand.",
  },
  icon: "clapper",
  image: "/services/media-production.webp",
  imageAlt: {
    ar: "الإنتاج الإعلامي وصناعة المحتوى المرئي",
    en: "Media production and visual content",
  },
  serviceOption: "media-production",
  boundariesTitle: { ar: "الاستثناءات", en: "Exclusions" },
  boundaries: {
    ar: [
      "الممثلون وتأجير الاستوديوهات والمواقع والتصاريح والسفر وتأجير المعدات والتعليق الصوتي والموسيقى المرخصة تُحدد بشكل منفصل.",
      "المادة الخام (Raw Footage) تُحدد صراحةً ضمن النطاق.",
      "تُحدد مدة التصوير وعدد الفيديوهات النهائية ومواقعها.",
    ],
    en: [
      "Actors, studio rental, locations, permits, travel, equipment rentals, voice-over and licensed music are explicitly scoped.",
      "Raw footage is explicitly scoped.",
      "Shooting duration, final video quantities and locations are specified.",
    ],
  },
  packages: [
    {
      level: "launch",
      title: { ar: "محتوى مرئي أساسي", en: "Essential Visual Content" },
      suitableFor: {
        ar: "للعلامات التي تمتلك مواد خام وتريد تحويلها إلى محتوى منصات جاهز.",
        en: "For brands that own raw material and want it turned into ready-to-publish platform content.",
      },
      objective: {
        ar: "الهدف: مخرجات مرئية أساسية جاهزة لكل منصة.",
        en: "Goal: essential visual deliverables ready for every platform.",
      },
      deliverables: {
        ar: [
          "أفكار المحتوى",
          "مونتاج مواد يوفرها العميل",
          "موشن جرافيك أساسي حيثما يُتفق عليه",
          "صيغ محددة للمنصات",
          "تسليم الفيديو النهائي",
        ],
        en: [
          "Content ideas",
          "Editing of client-provided footage",
          "Basic motion graphics where agreed",
          "Defined platform formats",
          "Final video delivery",
        ],
      },
    },
    {
      level: "growth",
      title: { ar: "إنتاج محتوى احترافي", en: "Professional Content Production" },
      suitableFor: {
        ar: "للعلامات التي تحتاج إنتاجًا دوريًا أو مرتبطًا بحملات بجودة احترافية.",
        en: "For brands that need monthly or campaign-based production at professional quality.",
      },
      objective: {
        ar: "الهدف: إنتاج دوري متكامل من الفكرة حتى المخرج النهائي.",
        en: "Goal: complete recurring production from idea to final output.",
      },
      deliverables: {
        ar: [
          "خطة إنتاج",
          "سكريبتات قصيرة",
          "جلسة تصوير محددة عند إدراجها",
          "تصوير احترافي",
          "المونتاج وما بعد الإنتاج",
          "تصحيح الصوت واللون",
          "موشن جرافيك أساسي",
          "نسخ خاصة بكل منصة",
        ],
        en: [
          "Production plan",
          "Short scripts",
          "Defined shooting session if included",
          "Professional shooting",
          "Editing and post-production",
          "Audio and color correction",
          "Basic motion graphics",
          "Platform-specific versions",
        ],
      },
    },
    {
      level: "scale",
      title: { ar: "إنتاج إعلاني متقدم", en: "Advanced Advertising Production" },
      suitableFor: {
        ar: "للحملات التي تحتاج مفهومًا إبداعيًا وإنتاجًا كامل الفريق والمعدات.",
        en: "For campaigns that need a creative concept and full-crew, full-gear production.",
      },
      objective: {
        ar: "الهدف: مخرجات حملة إعلانية متقدمة بمستوى إنتاجي كامل.",
        en: "Goal: advanced campaign deliverables at a full production level.",
      },
      deliverables: {
        ar: [
          "المفهوم الإبداعي",
          "توجيه إبداعي",
          "السكريبت والستوري بورد",
          "تخطيط الإنتاج",
          "فريق إنتاج احترافي حسب الحاجة",
          "مونتاج متقدم",
          "موشن جرافيك ومؤثرات بصرية مختارة",
          "مخرجات حملة متعددة",
        ],
        en: [
          "Creative concept",
          "Creative direction",
          "Script and storyboard",
          "Production planning",
          "Professional production crew as required",
          "Advanced editing",
          "Motion graphics and selected visual effects",
          "Multiple campaign outputs",
        ],
      },
    },
  ],
};

/* ------------------------------------------------- category registry (§3) */

/** Brief §3/§5 order — Paid Advertising FIRST and most prominent. */
export const PACKAGES_CATEGORIES: PackageCategory[] = [
  CATEGORY_ADS,
  CATEGORY_WEB,
  CATEGORY_APPS,
  CATEGORY_SYSTEMS,
  CATEGORY_SOCIAL,
  CATEGORY_SEO,
  CATEGORY_BRANDING,
  CATEGORY_MEDIA,
];

/* --------------------------------------------- integrated packages (§14) */

export interface IntegratedPackage {
  id: "brand-launch" | "digital-presence" | "growth-360";
  name: L<string>;
  title: L<string>;
  stage: L<string>;
  deliverables: L<string[]>;
  /** Exclusions / important scope clarification. */
  note: L<string>;
  /** True when the card separates one-time vs recurring work. */
  recurring: boolean;
  /** Brief §14 — GROWTH 360 prominently features paid advertising. */
  featuredAds?: boolean;
}

export const INTEGRATED_PACKAGES: IntegratedPackage[] = [
  {
    id: "brand-launch",
    name: { ar: "BRAND LAUNCH", en: "BRAND LAUNCH" },
    title: { ar: "إطلاق العلامة", en: "Brand Launch" },
    stage: {
      ar: "للعلامات والأعمال الجديدة التي تؤسس حضورها في السوق.",
      en: "For new brands and businesses establishing their market presence.",
    },
    deliverables: {
      ar: [
        "هوية بصرية",
        "موقع تعريفي",
        "دومين واستضافة السنة الأولى عند اعتمادهما وملاءمتهما تقنيًا",
        "إعداد حسابات منصات التواصل",
        "قوالب محتوى أولية",
        "خطة إطلاق رقمي أولية",
        "تحضير أساسي للحملة",
        "إدارة إعلانات ممولة اختيارية كإضافة تُسعَّر بشكل منفصل",
      ],
      en: [
        "Visual identity",
        "Informational website",
        "Domain and first-year hosting when approved and technically suitable",
        "Social media account setup",
        "Initial content templates",
        "Initial digital launch plan",
        "Basic campaign preparation",
        "Optional paid advertising management as a separately quoted add-on",
      ],
    },
    note: {
      ar: "ميزانية الإعلان منفصلة. تُميَّز المخرجات الشهرية عن مخرجات المرة الواحدة في عرض السعر.",
      en: "Advertising spend is separate. Monthly and one-time deliverables are distinguished in the quotation.",
    },
    recurring: false,
  },
  {
    id: "digital-presence",
    name: { ar: "DIGITAL PRESENCE", en: "DIGITAL PRESENCE" },
    title: { ar: "الحضور الرقمي", en: "Digital Presence" },
    stage: {
      ar: "للأعمال القائمة التي تحتاج حضورًا رقميًا متسقًا.",
      en: "For established businesses that need a consistent digital presence.",
    },
    deliverables: {
      ar: [
        "موقع بمستوى GROWTH",
        "ترتيب دومين واستضافة محدد بوضوح",
        "تطبيق الهوية",
        "إدارة منصتي تواصل اجتماعي",
        "تأسيس SEO",
        "إعداد أدوات التحليل",
        "استراتيجية حملة ممولة أولية",
        "إدارة الإعلانات الممولة متاحة كمكوّن أو إضافة محددة بوضوح",
      ],
      en: [
        "GROWTH website",
        "Domain and hosting arrangement clearly defined",
        "Identity application",
        "Social media management for two platforms",
        "SEO foundation",
        "Analytics setup",
        "Initial paid campaign strategy",
        "Paid advertising management available as a clearly identified component or add-on",
      ],
    },
    note: {
      ar: "ميزانية الإعلان منفصلة. لا يُوصف الحل بأنه غير محدود، وتُحدد مدة الخدمات الشهرية في عرض السعر.",
      en: "Advertising spend is separate. The solution is never described as unlimited, and the duration of monthly services is defined in the quotation.",
    },
    recurring: true,
  },
  {
    id: "growth-360",
    name: { ar: "GROWTH 360", en: "GROWTH 360" },
    title: { ar: "نمو متكامل", en: "Growth 360" },
    stage: {
      ar: "للأعمال القائمة التي تسعى لنمو رقمي منسّق ومستمر.",
      en: "For established businesses seeking coordinated, continuous digital growth.",
    },
    deliverables: {
      ar: [
        "إدارة الإعلانات الممولة عبر المنصات المتفق عليها",
        "إدارة منصات التواصل الاجتماعي",
        "كميات مواد إعلانية شهرية محددة",
        "خدمات SEO ضمن نطاق متفق عليه",
        "كميات إنتاج المحتوى",
        "التحليلات وتتبع التحويلات",
        "تقرير أداء شهري",
        "مراجعة استراتيجية دورية",
      ],
      en: [
        "Paid advertising management across agreed platforms",
        "Social media management",
        "Defined monthly ad creative deliverables",
        "SEO services within agreed scope",
        "Content production quantities",
        "Analytics and conversion tracking",
        "Monthly performance reporting",
        "Periodic strategy review",
      ],
    },
    note: {
      ar: "ميزانية الإعلان منفصلة. تطوير المواقع والتطبيقات المخصصة مشاريع منفصلة ما لم تُدرج تحديدًا.",
      en: "Advertising spend is separate. Website development and custom applications are separate projects unless explicitly included.",
    },
    recurring: true,
    featuredAds: true,
  },
];

/* ------------------------------------ hosting & domain add-ons (brief §15) */

export interface HostingAddonsSection {
  kicker: L<string>;
  headline: L<string>;
  desc: L<string>;
  options: L<string>[];
  quoteTitle: L<string>;
  quoteItems: L<string>[];
  guard: L<string>;
  cta: L<string>;
}

export const HOSTING_ADDONS: HostingAddonsSection = {
  kicker: { ar: "خدمات الدومين والاستضافة", en: "Domain & Hosting Services" },
  headline: {
    ar: "خيارات الدومين والاستضافة",
    en: "Domain & Hosting Options",
  },
  desc: {
    ar: "إلى جانب باقات المواقع، نوفر خدمات الدومين والاستضافة كخيارات مساندة تُحدد وفق متطلبات مشروعك الفعلية.",
    en: "Alongside website packages, we provide domain and hosting services as supporting options, defined by your project's actual requirements.",
  },
  options: [
    { ar: "تسجيل الدومين وتجديده", en: "Domain registration and renewal" },
    { ar: "الاستضافة المشتركة", en: "Shared hosting" },
    { ar: "الاستضافة المُدارة حيثما تتوفر", en: "Managed hosting where available" },
    { ar: "استضافة VPS أو سحابية", en: "VPS or cloud hosting" },
    { ar: "إعداد شهادة SSL", en: "SSL configuration" },
    { ar: "إعداد النسخ الاحتياطي", en: "Backup configuration" },
    { ar: "نشر المواقع", en: "Website deployment" },
    { ar: "صيانة المواقع", en: "Website maintenance" },
    { ar: "الدعم التقني", en: "Technical support" },
  ],
  quoteTitle: {
    ar: "كل عرض استضافة يحدد بوضوح:",
    en: "Every hosting quotation clearly specifies:",
  },
  quoteItems: [
    { ar: "المزود ونوع الاستضافة", en: "Provider and hosting type" },
    { ar: "حدود الموارد", en: "Resource limits" },
    { ar: "سعة التخزين", en: "Storage" },
    { ar: "سياسة النقل أو الاستخدام", en: "Bandwidth or usage policy" },
    { ar: "تواتر النسخ الاحتياطي", en: "Backup frequency" },
    { ar: "مستوى الدعم", en: "Support level" },
    { ar: "الفترة الأولية", en: "Initial period" },
    { ar: "شروط التجديد", en: "Renewal terms" },
  ],
  guard: {
    ar: "تُعرض هذه الخدمات كخيارات خدمية حقيقية لا كموارد مضمونة مخترعة، ولا ننشر مواصفات غير مدعومة أو نَعِد بموارد غير محدودة.",
    en: "These are presented as genuine service options, not invented guaranteed resources; we publish no unsupported specifications and promise no unlimited resources.",
  },
  cta: { ar: "اطلب عرض استضافة", en: "Request a Hosting Quotation" },
};

/* ------------------------------------------------------------- page copy */

export const PACKAGES_PAGE_V2 = {
  hero: {
    kicker: { ar: "باقات JANUS", en: "JANUS Packages" } as L<string>,
    headline: {
      ar: "حلول متكاملة تنقل أعمالك إلى مستوى جديد",
      en: "Integrated solutions that take your business to a new level",
    } as L<string>,
    sub: {
      ar: "من الإعلانات الممولة وتطوير المواقع إلى التطبيقات والأنظمة الرقمية، نقدم حلولًا تجمع التقنية والتسويق والإبداع لتناسب احتياجات أعمالك.",
      en: "From paid advertising and web development to mobile apps and digital systems, we deliver solutions that combine technology, marketing and creativity to fit your business needs.",
    } as L<string>,
    ctaPrimary: { ar: "استكشف الباقات", en: "Explore Packages" } as L<string>,
    ctaSecondary: { ar: "اطلب عرض سعر", en: "Request a Quotation" } as L<string>,
    tilesTitle: {
      ar: "ثماني قدرات متصلة تحت سقف واحد",
      en: "Eight connected capabilities under one roof",
    } as L<string>,
  },
  intro: {
    title: {
      ar: "خدمات متعددة، وحل يناسب احتياجك",
      en: "Many services, one solution that fits",
    } as L<string>,
    desc: {
      ar: "صممنا باقات JANUS لتمنحك رؤية واضحة لما تحتاجه أعمالك، سواء كنت تبحث عن حملة إعلانية، أو موقع احترافي، أو تطبيق، أو نظام متكامل لإدارة عملياتك.",
      en: "We designed JANUS packages to give you a clear view of what your business needs — whether you are looking for an advertising campaign, a professional website, an application, or a complete system to manage your operations.",
    } as L<string>,
    principles: [
      { title: { ar: "نطاق عمل واضح.", en: "A clear scope of work." } as L<string> },
      { title: { ar: "حلول قابلة للتطوير.", en: "Scalable solutions." } as L<string> },
      {
        title: {
          ar: "تنفيذ احترافي ومتابعة منظمة.",
          en: "Professional execution and organized follow-up.",
        } as L<string>,
      },
    ],
  },
  categories: {
    kicker: { ar: "الباقات المتخصصة", en: "Specialized Packages" } as L<string>,
    headline: {
      ar: "اختر الخدمة، ثم اختر المستوى",
      en: "Choose the service, then choose the level",
    } as L<string>,
    desc: {
      ar: "ثماني فئات خدمية متخصصة، لكل منها ثلاثة مستويات تنفيذ — انطلاق ونمو وتوسّع — بمخرجات محددة لكل مستوى. تُعرض فئة واحدة في كل مرة لتقرأ ما يخصك دون تشتت.",
      en: "Eight specialized service categories, each with three execution levels — Launch, Growth and Scale — with defined deliverables at every level. One category is shown at a time so you read only what matters to you.",
    } as L<string>,
    selectLabel: { ar: "اختر فئة الخدمة", en: "Select a service category" } as L<string>,
    suitableForLabel: { ar: "لمن هذه الباقة؟", en: "Who is this package for?" } as L<string>,
    includedLabel: { ar: "المخرجات المشمولة", en: "Included deliverables" } as L<string>,
    cta: { ar: "اطلب عرض سعر", en: "Request a Quotation" } as L<string>,
    packagesCount: { ar: "3 باقات", en: "3 packages" } as L<string>,
    leadNote: {
      ar: "الفئة الأولى والأبرز",
      en: "First & most prominent",
    } as L<string>,
  },
  integrated: {
    kicker: { ar: "حلول متكاملة", en: "Integrated Solutions" } as L<string>,
    headline: {
      ar: "حلول متكاملة لأعمالك",
      en: "Integrated solutions for your business",
    } as L<string>,
    desc: {
      ar: "تجمع هذه الحلول بين خدمات متكاملة بدل أن تحل محل الباقات المتخصصة — لمن يريد مسارًا واحدًا يجمع أكثر من تخصص.",
      en: "These solutions combine relevant services rather than replacing the specialized packages — for those who want one track that brings several disciplines together.",
    } as L<string>,
    oneTimeLabel: { ar: "عمل تأسيسي لمرة واحدة", en: "One-time setup work" } as L<string>,
    recurringLabel: { ar: "خدمات شهرية متكررة", en: "Recurring monthly services" } as L<string>,
    noteLabel: { ar: "ملاحظة مهمة", en: "Important note" } as L<string>,
    stageLabel: { ar: "لمن هذا الحل؟", en: "Who is this for?" } as L<string>,
    adsChip: {
      ar: "تشمل إدارة الإعلانات الممولة",
      en: "Includes paid advertising management",
    } as L<string>,
    cta: { ar: "اطلب عرض سعر", en: "Request a Quotation" } as L<string>,
  },
  custom: {
    kicker: { ar: "حلول مخصصة", en: "Custom Solutions" } as L<string>,
    headline: {
      ar: "مشروعك يحتاج إلى حل مختلف؟",
      en: "Does your project need a different solution?",
    } as L<string>,
    desc: {
      ar: "إذا كانت احتياجاتك تتجاوز الباقات الجاهزة، يمكننا تصميم نطاق عمل مخصص يجمع الخدمات والتخصصات المناسبة لطبيعة أعمالك.",
      en: "If your needs go beyond the ready-made packages, we can design a custom scope of work that combines the services and disciplines that fit the nature of your business.",
    } as L<string>,
    examples: [
      { ar: "منصات ويب مخصصة", en: "Custom web platforms" },
      { ar: "تطبيقات الهاتف", en: "Mobile applications" },
      { ar: "أنظمة إدارية بأسلوب ERP", en: "ERP-style and administrative systems" },
      { ar: "منصات التجارة الإلكترونية", en: "E-commerce platforms" },
      { ar: "حملات إعلانية متقدمة", en: "Advanced advertising campaigns" },
      { ar: "التحول الرقمي المتكامل", en: "Integrated digital transformation" },
      { ar: "إنتاج إعلامي واسع النطاق", en: "Large-scale media production" },
    ] as L<string>[],
    cta: { ar: "ناقش مشروعك معنا", en: "Discuss Your Project" } as L<string>,
  },
  pricing: {
    kicker: { ar: "سياسة التسعير", en: "Pricing Policy" } as L<string>,
    headline: {
      ar: "لماذا لا نعرض أسعارًا ثابتة؟",
      en: "Why don't we publish fixed prices?",
    } as L<string>,
    copy: {
      ar: "لأن كل مشروع له متطلباته الخاصة. نحدد نطاق العمل والموارد المناسبة أولًا، ثم نقدم عرضًا واضحًا يوضح الخدمات والمخرجات والتكلفة قبل بدء التنفيذ.",
      en: "Because every project has its own requirements. We first define the scope of work and the right resources, then present a clear proposal covering the services, deliverables and cost before execution begins.",
    } as L<string>,
    principles: [
      { title: { ar: "وضوح نطاق العمل.", en: "A clear scope of work." } as L<string> },
      {
        title: {
          ar: "تسعير حسب احتياجات المشروع.",
          en: "Pricing based on the project's needs.",
        } as L<string>,
      },
      {
        title: {
          ar: "تفاصيل معلنة دون تكاليف مفاجئة.",
          en: "Stated details, with no surprise costs.",
        } as L<string>,
      },
    ],
  },
  testimonials: {
    kicker: { ar: "آراء العملاء", en: "Client Voices" } as L<string>,
    headline: { ar: "آراء عملائنا", en: "What our clients say" } as L<string>,
    desc: {
      ar: "تجارب حقيقية تعكس طريقة عملنا والتعاون مع JANUS.",
      en: "Real experiences that reflect the way we work and collaborate with JANUS.",
    } as L<string>,
    emptyNote: {
      ar: "لا ننشر آراءً لم تُوافق أصحابها على نشرها. سنعرض هنا تجارب موثقة من عملائنا فور اعتمادها.",
      en: "We do not publish testimonials their owners have not approved to share. Documented client experiences will appear here as soon as they are approved.",
    } as L<string>,
    shareCta: { ar: "شاركنا تجربتك", en: "Share Your Experience" } as L<string>,
    prevLabel: { ar: "الرأي السابق", en: "Previous testimonial" } as L<string>,
    nextLabel: { ar: "الرأي التالي", en: "Next testimonial" } as L<string>,
    gotoLabel: { ar: "اذهب إلى الرأي", en: "Go to testimonial" } as L<string>,
    pauseLabel: { ar: "إيقاف الحركة", en: "Pause movement" } as L<string>,
    playLabel: { ar: "تشغيل الحركة", en: "Resume movement" } as L<string>,
  },
  faq: [
    {
      q: { ar: "ماذا تتضمن الباقات؟", en: "What is included in the packages?" },
      a: {
        ar: "كل باقة تعرض قائمة مخرجاتها بدقة في صفحتها أعلاه: الخدمات المشمولة وكمياتها وحدود نطاقها. ما لا تجده مذكورًا في قائمة المخرجات لا يُعد مشمولًا، ويُضاف باتفاق صريح في عرض السعر.",
        en: "Each package lists its deliverables precisely on its card above: the included services, their quantities and the scope boundaries. Anything not listed is not included, and is added only by explicit agreement in the quotation.",
      },
    },
    {
      q: {
        ar: "هل يمكن الجمع بين أكثر من خدمة؟",
        en: "Can I combine multiple services?",
      },
      a: {
        ar: "نعم. يمكنك اختيار باقات من فئات مختلفة، أو اختيار أحد الحلول المتكاملة (BRAND LAUNCH أو DIGITAL PRESENCE أو GROWTH 360) التي تجمع خدمات مرتبطة في مسار واحد، ثم نضبط النطاق التفصيلي معًا.",
        en: "Yes. You can select packages from different categories, or choose one of the integrated solutions (BRAND LAUNCH, DIGITAL PRESENCE or GROWTH 360) that combine related services in one track; we then tune the detailed scope together.",
      },
    },
    {
      q: { ar: "هل يمكن تخصيص الباقات؟", en: "Can packages be customized?" },
      a: {
        ar: "بالتأكيد. الباقات نقطة بداية واضحة، ويمكن تعديل نطاق أي منها أو توسيعه أو تقليصه وفق متطلبات مشروعك، ويُثبت التعديل في عرض سعر مخصص.",
        en: "Certainly. Packages are a clear starting point; any of them can be adjusted, expanded or reduced according to your project's requirements, and the adjustment is fixed in a custom quotation.",
      },
    },
    {
      q: {
        ar: "هل ميزانية الإعلانات مشمولة في أتعاب الإدارة؟",
        en: "Is advertising spend included?",
      },
      a: {
        ar: "لا. ميزانية الإعلان منفصلة عن أتعاب الإدارة، وتُدفع مباشرة إلى المنصة الإعلانية عبر حسابات يملكها العميل — وتظل ملكية الحسابات وأصول التتبع والبيانات للعميل.",
        en: "No. Ad spend is separate from management fees and is paid directly to the advertising platform through accounts owned by the client — ownership of the accounts, tracking assets and data stays with the client.",
      },
    },
    {
      q: { ar: "من يملك الدومين؟", en: "Who owns the domain?" },
      a: {
        ar: "العميل. يُسجَّل الدومين باسم العميل وملكيته الكاملة، ونتحقق من توفره قبل اعتماد عرض السعر. تجديده بعد الفترة المشمولة يُحتسب بشكل منفصل ويبقى تحت سيطرتك.",
        en: "The client. The domain is registered in the client's full ownership, and availability is checked before confirming the quotation. Renewal after the included period is separately charged and remains under your control.",
      },
    },
    {
      q: {
        ar: "ماذا يحدث عند انتهاء الاستضافة؟",
        en: "What happens when hosting expires?",
      },
      a: {
        ar: "قبل الانتهاء نُبلغك بموعد التجديد وقيمته وفق ما يحدده المزوّد. التجديد بعد الفترة الأولية المشمولة يُحتسب بشكل منفصل، ونوضح شروطه في عرض السعر من البداية — لا نَعِد بتجديد مجاني للأبد.",
        en: "Before expiry we inform you of the renewal date and cost as defined by the provider. Renewal after the included initial period is separately charged, and its terms are clarified in the quotation from the start — we never promise free renewal forever.",
      },
    },
    {
      q: {
        ar: "هل يمكن شراء الاستضافة بشكل منفصل؟",
        en: "Can I purchase hosting separately?",
      },
      a: {
        ar: "نعم. نوفر خيارات الدومين والاستضافة والنسخ الاحتياطي والنشر والصيانة كخدمات مستقلة، ويحدد كل عرض نوع الاستضافة ومواردها وحدودها ومستوى الدعم وشروط التجديد بوضوح.",
        en: "Yes. We provide domain, hosting, backup, deployment and maintenance options as standalone services, and every quotation clearly specifies the hosting type, resources, limits, support level and renewal terms.",
      },
    },
    {
      q: {
        ar: "هل التطبيقات متاحة لنظامي iOS وAndroid معًا؟",
        en: "Are applications available for both iOS and Android?",
      },
      a: {
        ar: "نعم عند الاتفاق على ذلك. نبني التطبيقات بمنهجية مناسبة عبر المنصات أو أصلية حسب طبيعة المشروع، ويغطي النطاق المتفق عليه أنظمة التشغيل المستهدفة والمتطلبات الخلفية.",
        en: "Yes, when agreed. We build applications with a suitable cross-platform or native approach depending on the project's nature, and the agreed scope covers the target operating systems and backend requirements.",
      },
    },
    {
      q: {
        ar: "هل يمكن تخصيص الأنظمة الرقمية لشركتنا؟",
        en: "Can digital systems be customized for our company?",
      },
      a: {
        ar: "نعم، وهذا جوهر خدمة الأنظمة. كل نظام يُبنى وفق وحداتك ومسارات عملك وأدوار مستخدميك وفروعك وتكاملاتك، ويُحدد كل ذلك في نطاق تفصيلي قبل بدء التنفيذ.",
        en: "Yes — that is the essence of the systems service. Every system is built around your modules, workflows, user roles, branches and integrations, all defined in a detailed scope before execution begins.",
      },
    },
    {
      q: {
        ar: "هل يضمن SEO الظهور في الصفحة الأولى؟",
        en: "Does SEO guarantee first-page ranking?",
      },
      a: {
        ar: "لا. لا نضمن أي ترتيب في نتائج البحث أو حجم زيارات أو عملاء محتملين. نحن نحسّن الأسس التقنية والمحتوى وفق ممارسات سليمة ونقيس التقدم بتقارير واضحة، والنتائج النهائية تبقى بيد محركات البحث.",
        en: "No. We guarantee no search ranking, traffic volume or leads. We improve the technical foundations and content using sound practices and measure progress with clear reports; final outcomes remain in the hands of search engines.",
      },
    },
    {
      q: {
        ar: "هل الصيانة المستمرة مشمولة؟",
        en: "Is ongoing maintenance included?",
      },
      a: {
        ar: "ليست تلقائيًا. الصيانة والتوسع بعد التسليم يُحددان في خطة دعم متفق عليها تُوضح نطاقها ومدتها، ولا تُعد أي باقة تشمل صيانة أو دعمًا غير محدودين.",
        en: "Not automatically. Post-delivery maintenance and expansion are defined in an agreed support plan that states their scope and duration; no package is considered to include unlimited maintenance or support.",
      },
    },
    {
      q: { ar: "كيف أطلب عرض سعر؟", en: "How do I request a quotation?" },
      a: {
        ar: "اضغط «اطلب عرض سعر» على أي باقة — سيصلنا اختيارك تلقائيًا مع استفسارك. املأ النموذج بتفاصيل مشروعك وسوقك المستهدف، وسنحدد معك نطاق العمل والمخرجات والتكلفة قبل بدء التنفيذ.",
        en: "Press \"Request a Quotation\" on any package — your selection reaches us automatically with your inquiry. Fill in the form with your project details and target market, and we will define the scope of work, deliverables and cost with you before execution begins.",
      },
    },
  ],
  finalCta: {
    kicker: { ar: "الخطوة التالية", en: "Next Step" } as L<string>,
    headline: {
      ar: "جاهز تبدأ مشروعك مع JANUS؟",
      en: "Ready to start your project with JANUS?",
    } as L<string>,
    copy: {
      ar: "شاركنا أهدافك واحتياجاتك، وسنساعدك في تحديد الخدمات والباقات المناسبة للمرحلة القادمة من أعمالك.",
      en: "Share your goals and needs with us, and we will help you identify the services and packages that fit the next stage of your business.",
    } as L<string>,
    ctaPrimary: { ar: "اطلب عرض سعر", en: "Request a Quotation" } as L<string>,
    ctaSecondary: { ar: "تواصل معنا", en: "Contact Us" } as L<string>,
  },
} as const;

/* --------------------------------------- gated testimonials (brief §18) ---
 * Real, approved data only. Starts EMPTY — we never fabricate social proof
 * (no invented names, quotes, ratings or companies). Drop approved records
 * here (up to 20) and the carousel activates automatically.             */

export interface ApprovedTestimonial {
  id: string;
  /** Exact approved customer statement. */
  quote: L<string>;
  /** Approved public name or business name. */
  name: L<string>;
  /** Job title / company — only when approved. */
  title?: L<string>;
  /** Publication consent flags — must both be true. */
  permissionConfirmed: true;
  approved: true;
}

export const approvedTestimonials: ApprovedTestimonial[] = [];

