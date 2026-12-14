import type { L } from "@/lib/i18n";

/**
 * /services/social-media-management — approved redesign content (2026-11-26 brief).
 *
 * Arabic copy is VERBATIM from the approved master brief — do not rewrite,
 * paraphrase, shorten or extend it. English is the translation layer that
 * preserves the existing bilingual behavior of the route.
 *
 * ORTHOGRAPHY NOTE (flagged in the final report, per the brief's own note):
 *  - faq q4 keeps the brief's EXACT transcription «كم مرة يتم الصفحات على
 *    الحساب؟» (optional smoothing «كم مرة يتم النشر على الصفحات؟» exists in
 *    the brief; the team's pick is pending — not an independent decision).
 *
 * CONTENT HONESTY: no invented statistics, follower counts, engagement
 * percentages, testimonials, client attributions or platform partnership
 * claims anywhere in this file.
 *
 * FAQ: only the five approved QUESTIONS are production content. The answers
 * are BLOCKED pending owner approval (brief §14) — the production build
 * renders the questions as a clean static list with no answer text, no
 * placeholders and nothing invented. See the FAQ gate in sm-page.tsx.
 */

export const SM_PAGE = {
  meta: {
    title: {
      ar: "إدارة صفحات التواصل الاجتماعي وصناعة المحتوى",
      en: "Social Media Management & Content Creation",
    } as L<string>,
    description: {
      ar: "اكتشف خدمات إدارة صفحات التواصل الاجتماعي في JANUS، من تخطيط المحتوى وإنتاجه إلى النشر وإدارة التفاعل وتحليل الأداء، لبناء حضور رقمي احترافي لعلامتك.",
      en: "Discover JANUS social media management services — from content planning and production to publishing, engagement management and performance analysis, building a professional digital presence for your brand.",
    } as L<string>,
  },

  /* ------------------------------------------------------------ 1 HERO */
  hero: {
    crumbHub: { ar: "خدماتنا", en: "Our Services" } as L<string>,
    crumbHere: { ar: "إدارة صفحات التواصل الاجتماعي", en: "Social Media Management" } as L<string>,
    titleLines: {
      ar: ["إدارة احترافية لصفحات التواصل الاجتماعي", "تبني حضورًا مؤثرًا لعلامتك."],
      en: ["Professional social media management that", "builds an influential presence for your brand."],
    } as L<string[]>,
    /** Approved accent phrase — rendered in the approved JANUS accent blue. */
    hl: { ar: "حضورًا مؤثرًا", en: "influential presence" } as L<string>,
    desc: {
      ar: "من التخطيط وصناعة المحتوى، إلى النشر وإدارة التفاعل والتحليل، نُدير منصاتك بذكاء لتحقيق نمو حقيقي ومستدام.",
      en: "From planning and content creation to publishing, engagement management and analysis — we run your platforms intelligently to achieve real, sustainable growth.",
    } as L<string>,
    ctaPrimary: { ar: "ابدأ إدارة صفحتك الآن", en: "Start managing your page now" } as L<string>,
    ctaSecondary: { ar: "تعرف على خدمتنا", en: "Explore our service" } as L<string>,
  },

  /* ------------------------------- 2 WHAT IS SOCIAL MEDIA MANAGEMENT */
  concept: {
    heading: {
      ar: "ما هي إدارة صفحات التواصل الاجتماعي؟",
      en: "What is social media management?",
    } as L<string>,
    para: {
      ar: "هي إدارة متكاملة لحضور علامتك على منصات التواصل الاجتماعي، من خلال استراتيجية محتوى واضحة، وإنتاج مرئيات إبداعية، والتفاعل مع جمهورك، ومتابعة لتحقيق أهداف تسويقية قابلة للقياس.",
      en: "It is the complete management of your brand's presence on social media platforms — through a clear content strategy, creative visual production, genuine engagement with your audience, and follow-up toward measurable marketing goals.",
    } as L<string>,
    imgAlt: {
      ar: "رسم توضيحي ثلاثي الأبعاد لتقويم زجاجي تظهر عليه علامة تحقق، بجانب مكبر صوت أزرق وأيقونات صور وفيديو عائمة",
      en: "3D illustration of a glass calendar bearing a checkmark, beside a blue megaphone with floating image and video icons",
    } as L<string>,
    benefits: [
      { title: { ar: "حضور أقوى", en: "A stronger presence" } as L<string>, icon: "target" },
      { title: { ar: "تفاعل حقيقي", en: "Genuine engagement" } as L<string>, icon: "users" },
      { title: { ar: "محتوى احترافي", en: "Professional content" } as L<string>, icon: "layers" },
      { title: { ar: "نمو مستدام", en: "Sustainable growth" } as L<string>, icon: "rocket" },
    ],
  },

  /* ------------------------------------------- 3 WHAT DOES THE SERVICE */
  include: {
    heading: { ar: "ماذا تشمل الخدمة؟", en: "What does the service include?" } as L<string>,
    sub: {
      ar: "من الاستراتيجية إلى التحليل، نغطي كل ما تحتاجه لإدارة فعالة لصفحاتك.",
      en: "From strategy to analysis — we cover everything your pages need for effective management.",
    } as L<string>,
    services: [
      {
        title: { ar: "تخطيط الحضور الرقمي", en: "Digital presence planning" } as L<string>,
        desc: { ar: "تحديد الأهداف والجمهور والمنصات الأنسب.", en: "Defining the goals, the audience and the most suitable platforms." } as L<string>,
        icon: "compass",
      },
      {
        title: { ar: "استراتيجية المحتوى", en: "Content strategy" } as L<string>,
        desc: { ar: "خطة محتوى متوافقة مع هوية وأهداف علامتك.", en: "A content plan aligned with your brand's identity and goals." } as L<string>,
        icon: "file",
      },
      {
        title: { ar: "إنتاج المحتوى الإبداعي", en: "Creative content production" } as L<string>,
        desc: { ar: "تصاميم، فيديوهات قصيرة ومحتوى مرئي جذاب.", en: "Designs, short videos and engaging visual content." } as L<string>,
        icon: "pen",
      },
      {
        title: { ar: "جدولة وإدارة المحتوى", en: "Content scheduling & management" } as L<string>,
        desc: { ar: "تنظيم المحتوى ونشره باحترافية واستمرارية.", en: "Organizing content and publishing it professionally and consistently." } as L<string>,
        icon: "calendar",
      },
      {
        title: { ar: "إدارة المجتمع والتفاعل", en: "Community & engagement management" } as L<string>,
        desc: { ar: "الرد على الرسائل والتعليقات وبناء علاقة قوية مع الجمهور.", en: "Answering messages and comments and building a strong relationship with the audience." } as L<string>,
        icon: "users",
      },
      {
        title: { ar: "تحليل الأداء والتطوير", en: "Performance analysis & development" } as L<string>,
        desc: { ar: "قياس النتائج وتقديم توصيات للتحسين.", en: "Measuring results and providing improvement recommendations." } as L<string>,
        icon: "chart",
      },
    ],
  },

  /* -------------------------------------------- 4 WHAT WE EXCEL AT */
  excel: {
    heading: { ar: "ما نتقنه في JANUS", en: "What we excel at" } as L<string>,
    sub: {
      ar: "خبرة عملية تجمع بين الإبداع، إدارة المحتوى، وتحليل أداء المنصات.",
      en: "Hands-on expertise combining creativity, content management and platform performance analysis.",
    } as L<string>,
    imgAlt: {
      ar: "لوحة تحليلات زجاجية ثلاثية الأبعاد تعرض رسومًا بيانية، تحيط بها هواتف ذكية على الجانبين وأيقونات منصات التواصل الاجتماعي العائمة بما فيها سناب شات",
      en: "3D glass analytics dashboard showing charts, flanked by smartphones and floating social media platform icons including Snapchat",
    } as L<string>,
    skills: [
      { title: { ar: "تحليل الجمهور", en: "Audience analysis" } as L<string>, icon: "users" },
      { title: { ar: "بناء الجمهور", en: "Audience building" } as L<string>, icon: "userplus" },
      { title: { ar: "تحسين التفاعل", en: "Engagement optimization" } as L<string>, icon: "message" },
      { title: { ar: "إدارة الحملات", en: "Campaign management" } as L<string>, icon: "megaphone" },
      { title: { ar: "التخطيط", en: "Planning" } as L<string>, icon: "calendar" },
      { title: { ar: "تحليل المنافسين", en: "Competitor analysis" } as L<string>, icon: "crosshair" },
      { title: { ar: "إدارة الهوية", en: "Identity management" } as L<string>, icon: "fingerprint" },
      { title: { ar: "تقارير دورية", en: "Periodic reporting" } as L<string>, icon: "clipboard" },
      { title: { ar: "استراتيجية النمو", en: "Growth strategy" } as L<string>, icon: "trend" },
      { title: { ar: "أدوات احترافية", en: "Professional tools" } as L<string>, icon: "sliders" },
    ],
  },

  /* ------------------------------------------- 5 HOW DOES IT WORK */
  how: {
    heading: { ar: "كيف تسير الخدمة؟", en: "How does the service work?" } as L<string>,
    sub: {
      ar: "من فهم أهدافك إلى تطوير مستمر للأداء.",
      en: "From understanding your goals to continuous performance development.",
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
      {
        title: { ar: "دخول سوق جديد أو توسيع فئاتك", en: "Entering a new market or expanding your categories" } as L<string>,
        img: "/services/social-media-management/fit/fit-binoculars.png",
        imgAlt: {
          ar: "نظارة تلسكوب زجاجية ثلاثية الأبعاد بعدسة زرقاء متوهجة",
          en: "3D glass binoculars with a glowing blue lens",
        } as L<string>,
      },
      {
        title: { ar: "تحسين أداء تواجدك الحالي", en: "Improving the performance of your current presence" } as L<string>,
        img: "/services/social-media-management/fit/fit-target.png",
        imgAlt: {
          ar: "هدف دائري زجاجي ثلاثي الأبعاد تصيبه سهم في المركز",
          en: "3D circular glass target hit by a dart in the center",
        } as L<string>,
      },
      {
        title: { ar: "زيادة المبيعات في موسم محدد", en: "Increasing sales in a specific season" } as L<string>,
        img: "/services/social-media-management/fit/fit-cart.png",
        imgAlt: {
          ar: "عربة تسوق زجاجية ثلاثية الأبعاد بهيكل متوهج",
          en: "3D glass shopping cart with a glowing frame",
        } as L<string>,
      },
      {
        title: { ar: "إطلاق منتج أو خدمة جديدة", en: "Launching a new product or service" } as L<string>,
        img: "/services/social-media-management/fit/fit-rocket.png",
        imgAlt: {
          ar: "صاروخ زجاجي ثلاثي الأبعاد ينطلق لأعلى مع أثر متوهج",
          en: "3D glass rocket launching upward with a glowing trail",
        } as L<string>,
      },
    ],
  },

  /* --------------------------------------- 7 PLATFORMS AND TOOLS */
  platforms: {
    heading: { ar: "المنصات والأدوات التي نعتمدها", en: "Platforms and tools we rely on" } as L<string>,
    /** Exactly seven approved platforms — Snapchat is a client-requested
     *  inclusion (brief §12); do not remove it. Latin, rendered LTR. */
    chips: [
      { name: "Meta", icon: "meta" },
      { name: "TikTok", icon: "tiktok" },
      { name: "Instagram", icon: "instagram" },
      { name: "X", icon: "x" },
      { name: "LinkedIn", icon: "linkedin" },
      { name: "YouTube", icon: "youtube" },
      { name: "Snapchat", icon: "snapchat" },
    ] as { name: string; icon: string }[],
  },

  /* ------------------------------------- 8 WHAT DOES YOUR BRAND GAIN */
  gains: {
    heading: { ar: "ماذا تكسب علامتك؟", en: "What does your brand gain?" } as L<string>,
    imgAlt: {
      ar: "رسم توضيحي لهدف زجاجي تصيبه سهم خلف أعمدة زجاجية صاعدة",
      en: "Illustration of a glass target struck by a dart behind ascending glass bars",
    } as L<string>,
    items: [
      { text: { ar: "حضور أقوى وأكثر احترافية على المنصات.", en: "A stronger, more professional presence on the platforms." } as L<string> },
      { text: { ar: "تفاعل حقيقي وبناء مجتمع حول علامتك.", en: "Genuine engagement and a community built around your brand." } as L<string> },
      { text: { ar: "محتوى متجدد يعكس هويتك وقيمك.", en: "Fresh content that reflects your identity and values." } as L<string> },
      { text: { ar: "نتائج واضحة وتقارير تساعدك على النمو.", en: "Clear results and reports that help you grow." } as L<string> },
    ],
  },

  /* ------------------------------------------------------ 9 FAQ */
  faq: {
    heading: { ar: "الأسئلة الشائعة", en: "Frequently asked questions" } as L<string>,
    questions: [
      { q: { ar: "ما الفرق بين إدارة الصفحات وإدارة الإعلانات؟", en: "What is the difference between page management and ads management?" } as L<string> },
      { q: { ar: "كم يستغرق ظهور النتائج؟", en: "How long does it take for results to appear?" } as L<string> },
      { q: { ar: "هل تقدمون إنتاج المحتوى (تصميم وفيديو)؟", en: "Do you provide content production (design and video)?" } as L<string> },
      /* EXACT transcription per brief §14 — optional wording
       * «كم مرة يتم النشر على الصفحات؟» pending the team's pick. */
      { q: { ar: "كم مرة يتم الصفحات على الحساب؟", en: "How often are the pages updated on the account?" } as L<string> },
      { q: { ar: "هل يمكن العمل مع فريقنا الداخلي؟", en: "Can you work with our in-house team?" } as L<string> },
    ],
  },

  /* ------------------------------------------------ 10 FINAL CTA */
  cta: {
    heading: { ar: "لنبنِ حضورًا رقميًا أقوى لعلامتك.", en: "Let's build a stronger digital presence for your brand." } as L<string>,
    desc: {
      ar: "احصل على إدارة احترافية لصفحاتك، بمحتوى مؤثر، وتفاعل حقيقي، ونمو مستدام.",
      en: "Get professional management for your pages — with impactful content, genuine engagement and sustainable growth.",
    } as L<string>,
    primary: { ar: "ابدأ مشروعك الآن", en: "Start your project now" } as L<string>,
    imgAlt: {
      ar: "قطع فنية رخامية بيضاء خلف درع زجاجي أزرق",
      en: "White marble artwork behind a blue glass shield",
    } as L<string>,
  },
} as const;
