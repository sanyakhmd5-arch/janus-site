import type { L } from "@/lib/i18n";

/**
 * /marketing/marketing-strategy — approved redesign content (2026-11-26 brief).
 *
 * Arabic copy is VERBATIM from the approved master brief — do not rewrite,
 * paraphrase, shorten or extend it. English is the translation layer that
 * preserves the existing bilingual behavior of the route.
 *
 * ORTHOGRAPHY NOTES (flagged in the final report, per the brief's own notes):
 *  - cta.desc keeps the brief's EXACT transcription «الستراتيجية تسويقية»
 *    (optional فصحى smoothing exists in the brief; team's pick pending).
 *  - faq q2 keeps the EXACT transcription «كم بيستغرق» (same rule).
 *
 * CONTENT HONESTY: no invented statistics, results, percentages, testimonials
 * or client attributions anywhere in this file.
 *
 * FAQ: only the five approved QUESTIONS are production content. The answers
 * are BLOCKED pending owner approval — the accordion body renders a visibly
 * marked "pending" state, never invented answers.
 */

export const MS_PAGE = {
  meta: {
    title: { ar: "التسويق الاستراتيجي", en: "Marketing Strategy" } as L<string>,
    description: {
      ar: "استراتيجية تسويقية متكاملة من JANUS: نضع الرؤية، نحلل السوق، ونبني خطة تحوّل أهداف علامتك إلى فرص حقيقية ومستدامة.",
      en: "An integrated marketing strategy by JANUS — we set the vision, analyze the market, and build a plan that turns your brand goals into real, sustainable opportunities.",
    } as L<string>,
  },

  /* ------------------------------------------------------------ 1 HERO */
  hero: {
    crumbHub: { ar: "خدماتنا", en: "Our Services" } as L<string>,
    crumbHere: { ar: "التسويق الاستراتيجي", en: "Marketing Strategy" } as L<string>,
    titleLines: {
      ar: ["استراتيجية تسويقية", "تصنع اتجاها للنمو."],
      en: ["A marketing strategy that", "sets the direction for growth."],
    } as L<string[]>,
    /** Approved accent word — rendered in the accent blue. */
    hl: { ar: "اتجاها", en: "direction" } as L<string>,
    desc: {
      ar: "نضع الرؤية، نحلل السوق، ونبني خطة متكاملة تحوّل أهداف علامتك إلى فرص حقيقية ومستدامة.",
      en: "We set the vision, analyze the market, and build an integrated plan that turns your brand goals into real, sustainable opportunities.",
    } as L<string>,
    ctaPrimary: { ar: "ابدأ استراتيجيتك الآن", en: "Start your strategy now" } as L<string>,
    ctaSecondary: { ar: "تعرف على منهجيتنا", en: "Explore our methodology" } as L<string>,
  },

  /* --------------------------------------- 2 WHAT IS MARKETING STRATEGY */
  concept: {
    heading: { ar: "ما هي الاستراتيجية التسويقية؟", en: "What is a marketing strategy?" } as L<string>,
    para: {
      ar: "هي خطة شاملة تحدد كيف تنمو علامتك في السوق، من خلال فهم الجمهور والفرص والمنافسين، وصياغة اتجاه واضح يربط بين أهدافك والأنشطة التسويقية الأكثر تأثيراً.",
      en: "A comprehensive plan that defines how your brand grows in the market — by understanding the audience, the opportunities and the competitors, and shaping a clear direction that connects your goals to the highest-impact marketing activities.",
    } as L<string>,
    imgAlt: {
      ar: "رسم توضيحي لجبل مضيء بخطوط سلكية ومسار متعرج يصعد نحو قمة عليها علم مع نقاط تحديد موقع",
      en: "Illustration of a glowing wireframe mountain with a winding path ascending to a flagged peak and location pins",
    } as L<string>,
    benefits: [
      { title: { ar: "رؤية أوضح", en: "Clearer vision" } as L<string>, icon: "target" },
      { title: { ar: "قرارات أدق", en: "Sharper decisions" } as L<string>, icon: "chart" },
      { title: { ar: "موارد أكثر كفاءة", en: "More efficient resources" } as L<string>, icon: "layers" },
      { title: { ar: "نمو مستدام", en: "Sustainable growth" } as L<string>, icon: "rocket" },
    ],
  },

  /* ------------------------------------------- 3 WHAT DOES THE SERVICE */
  include: {
    heading: { ar: "ماذا تشمل الخدمة؟", en: "What does the service include?" } as L<string>,
    sub: {
      ar: "من التحليل إلى خطة التنفيذ، نغطي جميع عناصر الاستراتيجية التسويقية لعلامتك.",
      en: "From analysis to an execution plan — we cover every element of your brand's marketing strategy.",
    } as L<string>,
    services: [
      {
        title: { ar: "تحليل السوق والفرص", en: "Market & opportunity analysis" } as L<string>,
        desc: { ar: "دراسة الاتجاهات، حجم السوق والفرص الواعدة.", en: "Studying trends, market size and promising opportunities." } as L<string>,
        icon: "compass",
      },
      {
        title: { ar: "تحليل المنافسين", en: "Competitor analysis" } as L<string>,
        desc: { ar: "فهم نقاط القوة والفرص والفجوات في السوق.", en: "Understanding strengths, opportunities and gaps in the market." } as L<string>,
        icon: "crosshair",
      },
      {
        title: { ar: "الجمهور المستهدف", en: "Target audience" } as L<string>,
        desc: { ar: "تحليل وتحديد الشرائح الأكثر قيمة لعلامتك.", en: "Analyzing and defining the most valuable segments for your brand." } as L<string>,
        icon: "users",
      },
      {
        title: { ar: "التموضع والرسالة", en: "Positioning & message" } as L<string>,
        desc: { ar: "بناء هوية ورسالة تميز علامتك في السوق.", en: "Building an identity and message that distinguish your brand in the market." } as L<string>,
        icon: "flag",
      },
      {
        title: { ar: "الرحلة وتجربة العميل", en: "Journey & customer experience" } as L<string>,
        desc: { ar: "تصميم مسار العميل من الوعي إلى التحويل.", en: "Designing the customer path from awareness to conversion." } as L<string>,
        icon: "route",
      },
      {
        title: { ar: "خطة التنفيذ والمتابعة", en: "Execution & follow-up plan" } as L<string>,
        desc: { ar: "تحويل الاستراتيجية إلى خطوات عملية قابلة للقياس.", en: "Turning the strategy into practical, measurable steps." } as L<string>,
        icon: "clipboard",
      },
    ],
  },

  /* -------------------------------------------- 4 WHAT WE EXCEL AT */
  excel: {
    heading: { ar: "ما نتقنه في JANUS", en: "What we excel at" } as L<string>,
    sub: {
      ar: "مزيج من التفكير الاستراتيجي، التحليل العميق، والتحويل إلى خطط قابلة للتنفيذ.",
      en: "A blend of strategic thinking, deep analysis, and conversion into executable plans.",
    } as L<string>,
    imgAlt: {
      ar: "رسم توضيحي لهدف زجاجي أصابته سهمية خلف أعمدة زجاجية صاعدة",
      en: "Illustration of a glass target hit by a dart behind ascending glass bars",
    } as L<string>,
    skills: [
      { title: { ar: "تحليل السوق والمنافسين", en: "Market & competitor analysis" } as L<string>, icon: "search" },
      { title: { ar: "بناء الهوية التسويقية", en: "Building the marketing identity" } as L<string>, icon: "pen" },
      { title: { ar: "تصميم رحلة العميل", en: "Designing the customer journey" } as L<string>, icon: "route" },
      { title: { ar: "تحليل البيانات", en: "Data analysis" } as L<string>, icon: "database" },
      { title: { ar: "استراتيجية النمو", en: "Growth strategy" } as L<string>, icon: "trend" },
      { title: { ar: "تطوير العروض والقيمة", en: "Offer & value development" } as L<string>, icon: "bulb" },
      { title: { ar: "استراتيجية المحتوى", en: "Content strategy" } as L<string>, icon: "file" },
      { title: { ar: "قياس الأداء (KPIs)", en: "Performance measurement (KPIs)" } as L<string>, icon: "gauge" },
      { title: { ar: "التخطيط متعدد القنوات", en: "Multi-channel planning" } as L<string>, icon: "split" },
      { title: { ar: "إدارة المحفظة التسويقية", en: "Marketing portfolio management" } as L<string>, icon: "briefcase" },
    ],
  },

  /* ------------------------------------------- 5 HOW DOES IT WORK */
  how: {
    heading: { ar: "كيف تسير الخدمة؟", en: "How does the service work?" } as L<string>,
    sub: {
      ar: "من الفهم العميق إلى خطة قابلة للتنفيذ.",
      en: "From deep understanding to an executable plan.",
    } as L<string>,
    stages: [
      { num: "01", title: { ar: "فهم الأهداف ونطاق العمل", en: "Understanding goals & scope" } as L<string>, icon: "compass" },
      { num: "02", title: { ar: "جمع وتحليل البيانات", en: "Data collection & analysis" } as L<string>, icon: "database" },
      { num: "03", title: { ar: "بناء الاستراتيجية واختيار الاتجاه", en: "Building the strategy & choosing the direction" } as L<string>, icon: "route" },
      { num: "04", title: { ar: "إعداد خطة التنفيذ", en: "Preparing the execution plan" } as L<string>, icon: "clipboard" },
      { num: "05", title: { ar: "المتابعة والتحسين", en: "Follow-up & optimization" } as L<string>, icon: "trend" },
    ],
  },

  /* ------------------------------------------ 6 WHEN DO YOU NEED IT */
  when: {
    heading: { ar: "متى تحتاج هذه الخدمة؟", en: "When do you need this service?" } as L<string>,
    cases: [
      { title: { ar: "دخول سوق جديد أو توسيع فئاتك", en: "Entering a new market or expanding your categories" } as L<string>, motif: "expand" },
      { title: { ar: "تحسين أداء جهودك الحالية", en: "Improving the performance of your current efforts" } as L<string>, motif: "refine" },
      { title: { ar: "زيادة مبيعات في موسم محدد", en: "Increasing sales in a specific season" } as L<string>, motif: "season" },
      { title: { ar: "إطلاق منتج أو خدمة جديدة", en: "Launching a new product or service" } as L<string>, motif: "launch" },
    ],
  },

  /* ----------------------------------------------- 7 WHY CHOOSE JANUS */
  why: {
    heading: { ar: "لماذا تختار JANUS؟", en: "Why choose JANUS?" } as L<string>,
    benefits: [
      { title: { ar: "استراتيجية مبنية على البيانات", en: "A data-driven strategy" } as L<string>, icon: "database" },
      { title: { ar: "فريق متخصص ومتكامل", en: "A specialized, integrated team" } as L<string>, icon: "users" },
      { title: { ar: "شفافية وتقارير واضحة", en: "Transparency and clear reporting" } as L<string>, icon: "clipboard" },
      { title: { ar: "تركيز على النتائج والنمو", en: "Focus on results and growth" } as L<string>, icon: "trend" },
    ],
  },

  /* ------------------------------------- 8 WHAT DOES YOUR BRAND GAIN */
  gains: {
    heading: { ar: "ماذا تكسب علامتك؟", en: "What does your brand gain?" } as L<string>,
    imgAlt: {
      ar: "رسم توضيحي للنمو: أعمدة صاعدة وسهم ارتفاع متوهج",
      en: "Growth illustration: rising bars and a glowing upward arrow",
    } as L<string>,
    items: [
      { text: { ar: "رؤية واضحة لاتجاه النمو.", en: "A clear vision of your growth direction." } as L<string> },
      { text: { ar: "قرارات تسويقية أكثر دقة وفعالية.", en: "Sharper, more effective marketing decisions." } as L<string> },
      { text: { ar: "استغلال أمثل لمواردك وميزانيتك.", en: "Optimal use of your resources and budget." } as L<string> },
      { text: { ar: "أساس قوي لحملات وأنشطة أكثر نجاحاً.", en: "A strong foundation for more successful campaigns and activities." } as L<string> },
    ],
  },

  /* ------------------------------------------------------ 9 FAQ */
  faq: {
    heading: { ar: "الأسئلة الشائعة", en: "Frequently asked questions" } as L<string>,
    /** Visibly-marked pending state for the blocked answers (brief §10). */
    pendingLabel: { ar: "الإجابة قيد الاعتماد", en: "Answer pending approval" } as L<string>,
    pendingNote: {
      ar: "سيتم نشر الإجابة فور اعتمادها من فريق المحتوى.",
      en: "The answer will be published as soon as the content team approves it.",
    } as L<string>,
    questions: [
      { q: { ar: "ما الفرق بين الاستراتيجية والتسويق التشغيلي؟", en: "What is the difference between strategy and operational marketing?" } as L<string> },
      { q: { ar: "كم بيستغرق إعداد الاستراتيجية؟", en: "How long does it take to prepare the strategy?" } as L<string> },
      { q: { ar: "هل تناسب الخدمة المشاريع الصغيرة؟", en: "Is this service suitable for small projects?" } as L<string> },
      { q: { ar: "ماذا ستحصل عليه في النهاية؟", en: "What do you end up with?" } as L<string> },
      { q: { ar: "هل يمكن تنفيذ الاستراتيجية مع فريقنا الداخلي؟", en: "Can the strategy be executed with our in-house team?" } as L<string> },
    ],
  },

  /* ------------------------------------------------ 10 FINAL CTA */
  cta: {
    heading: { ar: "لنبنِ الاتجاه الصحيح لنمو علامتك.", en: "Let's build the right direction for your brand's growth." } as L<string>,
    desc: {
      ar: "احصل على الستراتيجية تسويقية متكاملة تحول أهدافك إلى خطوات واضحة ونتائج ملموسة.",
      en: "Get a complete marketing strategy that turns your goals into clear steps and tangible results.",
    } as L<string>,
    primary: { ar: "ابدأ مشروعك الآن", en: "Start your project now" } as L<string>,
    imgAlt: {
      ar: "قطع فنية رخامية بيضاء خلف درع زجاجي أزرق",
      en: "White marble artwork behind a blue glass shield",
    } as L<string>,
  },
} as const;
