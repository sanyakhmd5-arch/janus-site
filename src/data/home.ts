import type { L } from "@/lib/i18n";

export const HERO = {
  brand: "JANUS",
  headline: {
    ar: ["نرى الجانبين.", "نبني اتجاهًا واحدًا."],
    en: ["We see both sides.", "We build one direction."],
  } as L<string[]>,
  copy: {
    ar: "في JANUS نجمع بين الاستراتيجية والتقنية والإبداع والتسويق لبناء علامات وتجارب رقمية مصممة للنمو.",
    en: "At JANUS we bring strategy, technology, creativity and marketing together to build brands and digital experiences designed for growth.",
  } as L<string>,
  descriptors: ["STRATEGY", "DIGITAL", "TECHNOLOGY", "GROWTH"],
  tagline: "TWO PERSPECTIVES. ONE DIRECTION.",
  ctaPrimary: { ar: "ابدأ مشروعك", en: "Start Your Project" } as L<string>,
  ctaSecondary: { ar: "اكتشف خدماتنا", en: "Discover Our Services" } as L<string>,
} as const;

export const PHILOSOPHY = {
  kicker: { ar: "فلسفة JANUS", en: "The JANUS Philosophy" } as L<string>,
  headline: { ar: "نرى الجانبين.", en: "We see both sides." } as L<string>,
  copy: {
    ar: "استلهمنا اسمنا من يانوس — الرمز الكلاسيكي بوجهين ينظران إلى اتجاهين متقابلين. في JANUS نجمع المنظورين في عمل واحد: استراتيجية وإبداع، تقنية وتواصل، رؤية وتنفيذ — لتنظر علامتك إلى الأمام بثقةٍ راسخة في الأساس.",
    en: "We take our name from Janus — the classical symbol of two faces looking in opposite directions. At JANUS we bring both perspectives into one practice: strategy and creativity, technology and communication, vision and execution — so your brand looks forward while standing on solid ground.",
  } as L<string>,
  pairs: [
    { a: { ar: "الماضي", en: "Past" }, b: { ar: "المستقبل", en: "Future" } },
    { a: { ar: "الاستراتيجية", en: "Strategy" }, b: { ar: "الإبداع", en: "Creativity" } },
    { a: { ar: "التقنية", en: "Technology" }, b: { ar: "التواصل", en: "Communication" } },
    { a: { ar: "الرؤية", en: "Vision" }, b: { ar: "التنفيذ", en: "Execution" } },
  ],
} as const;

export const ABOUT_PREVIEW = {
  kicker: { ar: "من نحن", en: "Who We Are" } as L<string>,
  headline: { ar: "مبنيّون لنرى بشكلٍ مختلف.", en: "Built to see differently." } as L<string>,
  copy: {
    ar: "JANUS شركة عالمية تعمل بين الاستراتيجية والتفكير الإبداعي والتقنية والتنفيذ الرقمي والتسويق والنمو. لا نفصل بين «من يبني» و«من يفكّر»؛ فريق واحد ينظر إلى مشروعك من جهتين، ثم يتقدّم في اتجاه واحد — اتجاه نتائجك.",
    en: "JANUS is a global company working across strategy, creative thinking, technology, digital execution, marketing and growth. We do not separate the builders from the thinkers; one team looks at your project from both sides, then moves in one direction — the direction of your results.",
  } as L<string>,
  points: [
    {
      title: { ar: "شركة جديدة، بمعايير عالية", en: "A new company, high standards" },
      desc: {
        ar: "لا نملك تاريخًا طويلًا نرويه، بل طريقة عمل نعتزّ بها ومنهجية واضحة في كل مشروع.",
        en: "We have no long history to tell — we have a way of working and a clear methodology in every project.",
      },
    },
    {
      title: { ar: "فريق واحد، منظوران", en: "One team, two perspectives" },
      desc: {
        ar: "ننظر إلى كل تحدٍّ من زاوية العمل وزاوية الجمهور قبل أن نقرّر أيّهما يخدم الهدف.",
        en: "We examine every challenge from the business angle and the audience angle before deciding what serves the goal.",
      },
    },
    {
      title: { ar: "جودة تُبنى، لا تُدّعى", en: "Quality built, not claimed" },
      desc: {
        ar: "نكسب الثقة عبر جودة التنفيذ ووضوح العمليات، لا عبر الوعود.",
        en: "We earn trust through quality of execution and clarity of process — not promises.",
      },
    },
  ],
} as const;

export const BUILD_GROW = {
  kicker: { ar: "طريقتنا في العمل", en: "How We Work" } as L<string>,
  buildTitle: { ar: "نحن نبني.", en: "We build." } as L<string>,
  buildDesc: {
    ar: "الأصول الرقمية التي تقوم عليها علامتك: مواقع وتطبيقات وأنظمة وتصميم وظهور في البحث.",
    en: "The digital assets your brand stands on: websites, apps, systems, design and search visibility.",
  } as L<string>,
  growTitle: { ar: "نحن نُنمّي.", en: "We grow." } as L<string>,
  growDesc: {
    ar: "ما يجعل هذه الأصول تتحرّك: تسويق رقمي واستراتيجية ومنصات اجتماعية وإنتاج إعلامي.",
    en: "What sets those assets in motion: digital marketing, strategy, social media and media production.",
  } as L<string>,
  buildItems: [
    { ar: "تطوير المواقع", en: "Web Development" },
    { ar: "تطبيقات الهاتف", en: "Mobile Apps" },
    { ar: "الأنظمة الرقمية", en: "Digital Systems" },
    { ar: "تحسين محركات البحث", en: "SEO" },
    { ar: "التصميم الجرافيكي", en: "Graphic Design" },
  ],
  growItems: [
    { ar: "التسويق الرقمي", en: "Digital Marketing" },
    { ar: "الاستراتيجية التسويقية", en: "Marketing Strategy" },
    { ar: "المنصات الاجتماعية", en: "Social Media" },
    { ar: "الإنتاج الإعلامي", en: "Media Production" },
  ],
  buildCta: { href: "/services", label: { ar: "استكشف الخدمات", en: "Explore Services" } },
  growCta: { href: "/marketing", label: { ar: "استكشف التسويق", en: "Explore Marketing" } },
} as const;

export const SERVICES_PREVIEW = {
  kicker: { ar: "ماذا نبني", en: "What We Build" } as L<string>,
  headline: { ar: "خدمات مبنية على هدف.", en: "Services built on purpose." } as L<string>,
} as const;

export const MARKETING_PREVIEW = {
  kicker: { ar: "ماذا نُنمّي", en: "What We Grow" } as L<string>,
  headline: { ar: "نمُو بنيةٍ واضحة.", en: "Grow with intention." } as L<string>,
  copy: {
    ar: "من الحملات الرقمية إلى التموضع الاستراتيجي والإنتاج الإعلامي، تساعد JANUS العلامات على تحويل الاهتمام إلى نموّ ذي معنى.",
    en: "From digital campaigns to strategic positioning and media production, JANUS helps brands turn attention into meaningful growth.",
  } as L<string>,
} as const;

export const WHY_JANUS = {
  kicker: { ar: "لماذا JANUS", en: "Why JANUS" } as L<string>,
  headline: { ar: "مبادئنا قبل كل شيء.", en: "Principles before everything." } as L<string>,
  copy: {
    ar: "نحن شركة جديدة، ولذلك نضع مبادئنا في المقدمة — إنها ما نريد أن تُقاس به JANUS.",
    en: "We are a new company — so our principles come first. They are what we want JANUS to be measured by.",
  } as L<string>,
  principles: [
    {
      num: "01",
      title: { ar: "الاستراتيجية أولًا", en: "Strategy first" },
      desc: {
        ar: "كل تنفيذ يبدأ من فهم العمل والجمهور والهدف. ما لا يخدم هدفًا واضحًا، لا مكان له في الخطة.",
        en: "Every execution begins with understanding the business, the audience and the objective. What does not serve a clear goal has no place in the plan.",
      },
    },
    {
      num: "02",
      title: { ar: "تصميم بهدف", en: "Design with purpose" },
      desc: {
        ar: "التصميم عندنا وسيلة تواصل لا زخرفة. كل عنصر بصري يجب أن يقول شيئًا يخدم الرسالة.",
        en: "Design should communicate, not simply decorate. Every visual element must say something that serves the message.",
      },
    },
    {
      num: "03",
      title: { ar: "تقنية تخدم الإنسان", en: "Technology that serves" },
      desc: {
        ar: "التقنية موجدة لحل مشكلات حقيقية وصناعة تجارب أفضل، لا للاستعراض. نختار الأدوات بحسب الحاجة لا بحسب الموضة.",
        en: "Technology exists to solve real problems and create better experiences. We choose tools by need, not by fashion.",
      },
    },
    {
      num: "04",
      title: { ar: "مبنيٌّ لينمو", en: "Built for growth" },
      desc: {
        ar: "نبني كل عمل ونحن ننظر إلى المستقبل: بنية تتوسّع، محتوى يتجدّد، وقياس يتطوّر مع نموّ عملك.",
        en: "We build every piece of work with the future in mind: structure that expands, content that renews, measurement that evolves as your business grows.",
      },
    },
  ],
} as const;

export const PROCESS = {
  kicker: { ar: "طريقة العمل", en: "The Way We Work" } as L<string>,
  headline: { ar: "من الفكرة إلى النموّ.", en: "From idea to growth." } as L<string>,
  steps: [
    {
      num: "01",
      title: { ar: "نستكشف", en: "Discover" },
      desc: {
        ar: "نفهم العمل والجمهور والسوق والتحديات قبل أن نقترح أي شيء.",
        en: "We understand the business, audience, market and challenges before proposing anything.",
      },
    },
    {
      num: "02",
      title: { ar: "نُعرّف", en: "Define" },
      desc: {
        ar: "نضع الأهداف والنطاق والمعايير كتابةً، حتى يكون النجاح واضحًا للطرفين.",
        en: "We put objectives, scope and success criteria in writing — so success is clear to both sides.",
      },
    },
    {
      num: "03",
      title: { ar: "نخطّط", en: "Strategize" },
      desc: {
        ar: "نبني خطة مبنية على الأولويات: ماذا ننفّذ، بأي ترتيب، ولماذا.",
        en: "We build a priority-driven plan: what we execute, in which order, and why.",
      },
    },
    {
      num: "04",
      title: { ar: "نُصمّم", en: "Design" },
      desc: {
        ar: "نحوّل الخطة إلى تجربة بصرية وتفاعلية تخدم الرسالة والجمهور.",
        en: "We turn the plan into a visual, interactive experience that serves the message and the audience.",
      },
    },
    {
      num: "05",
      title: { ar: "نبني", en: "Build" },
      desc: {
        ar: "ننفّذ بجودة تقنية واهتمام بالتفاصيل، مع مراجعات دورية معك.",
        en: "We execute with technical quality and attention to detail, with regular reviews alongside you.",
      },
    },
    {
      num: "06",
      title: { ar: "نُطلق", en: "Launch" },
      desc: {
        ar: "نُطلق بعناية: اختبار، تدرّج، وقياس منذ اللحظة الأولى.",
        en: "We launch carefully: testing, gradual release, and measurement from the first moment.",
      },
    },
    {
      num: "07",
      title: { ar: "نُنمّي", en: "Grow" },
      desc: {
        ar: "بعد الإطلاق يبدأ العمل الحقيقي: تحسين مستمر مبني على البيانات.",
        en: "After launch the real work begins: continuous improvement driven by data.",
      },
    },
  ],
} as const;

export const TESTIMONIALS_SECTION = {
  kicker: { ar: "قصص عملائنا", en: "Client Stories" } as L<string>,
  headline: { ar: "الثقة تُبنى قصةً بعد قصة.", en: "Trust is built one story at a time." } as L<string>,
  emptyTitle: { ar: "قصص النجاح قادمة.", en: "The stories are coming." } as L<string>,
  emptyBody: {
    ar: "JANUS علامة جديدة، ونؤمن أن أفضل ما نقدّمه الآن هو أعمالنا لا أقوالنا. حين ننجز مشاريعنا الأولى، ستجد هنا قصصًا حقيقية بنتائج حقيقية. ربّما تكون قصتك أنت التالية.",
    en: "JANUS is a new brand, and we believe the best thing we can offer right now is our work, not our words. As our first projects are delivered, real stories with real results will live here. Perhaps yours will be next.",
  } as L<string>,
} as const;

export const PACKAGES_PREVIEW = {
  kicker: { ar: "الباقات", en: "Packages" } as L<string>,
  headline: { ar: "ابدأ من حيث أنت.", en: "Start where you are." } as L<string>,
  copy: {
    ar: "باقات مبنية حول مرحلة عملك — لا حول قوائم أسعار عامة. نُخصّص النطاق بعد أن نفهم هدفك.",
    en: "Packages built around your stage of business — not around generic price lists. Scope is tailored after we understand your goal.",
  } as L<string>,
} as const;

export const FINAL_CTA = {
  headline: { ar: "لنبنِ ما هو قادم.", en: "Let's build what's next." } as L<string>,
  copy: {
    ar: "أخبرنا عمّا تبنيه، وإلى أين تريد أن تصل، وكيف يمكننا المساعدة.",
    en: "Tell us what you're building, where you want to go, and how we can help.",
  } as L<string>,
} as const;
