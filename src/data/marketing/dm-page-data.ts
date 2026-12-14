import type { L } from "@/lib/i18n";

/**
 * /marketing/digital-marketing — approved redesign content (2026-11-25).
 *
 * Arabic copy is VERBATIM from the approved master brief — do not rewrite,
 * paraphrase, shorten or extend it. English is the translation layer that
 * preserves the existing bilingual behavior of the route.
 *
 * CONTENT HONESTY: no invented statistics, results, ROAS/CTR figures,
 * testimonials or client attributions anywhere in this file. The four
 * campaign images are concept designs; the mandatory disclosure caption
 * lives in `showcase.disclosure`.
 *
 * FAQ: only the five approved QUESTIONS are production content here.
 * The candidate ANSWERS are staging-only and live in a separate file
 * (`dm-faq-staging.ts`) — see DmFaq in the page component for the gate.
 */

export const DM_PAGE = {
  meta: {
    title: { ar: "التسويق الرقمي", en: "Digital Marketing" } as L<string>,
    description: {
      ar: "نخطط، ننفّذ، ونحسّن حملاتك الرقمية بذكاء لتحويل الاهتمام إلى عملاء، والنقرات إلى نموٍّ قابل للقياس.",
      en: "We plan, execute and intelligently optimize your digital campaigns — turning attention into customers, and clicks into measurable growth.",
    } as L<string>,
  },

  /* ------------------------------------------------------------ 1 HERO */
  hero: {
    crumbHome: { ar: "الرئيسية", en: "Home" } as L<string>,
    crumbHub: { ar: "خدماتنا", en: "Our Services" } as L<string>,
    crumbHere: { ar: "التسويق الرقمي", en: "Digital Marketing" } as L<string>,
    titleLines: {
      ar: ["تسويق رقمي يقود", "إلى نتائج حقيقية."],
      en: ["Digital marketing that", "drives real results."],
    } as L<string[]>,
    /** Approved accent line — rendered in the accent color. */
    hl: { ar: "إلى نتائج حقيقية.", en: "real results." } as L<string>,
    desc: {
      ar: "نخطط، ننفّذ، ونحسّن حملاتك الرقمية بذكاء لتحويل الاهتمام إلى عملاء، والنقرات إلى نموٍّ قابل للقياس.",
      en: "We plan, execute and intelligently optimize your digital campaigns — turning attention into customers, and clicks into measurable growth.",
    } as L<string>,
    ctaPrimary: { ar: "ابدأ حملتك الآن", en: "Start your campaign now" } as L<string>,
    ctaSecondary: { ar: "تعرف على خدمتنا", en: "Explore the service" } as L<string>,
  },

  /* ------------------------------------------- 2 WHAT WE OFFER + FUNNEL */
  offer: {
    heading: { ar: "ماذا نقدم في التسويق الرقمي؟", en: "What do we offer in digital marketing?" } as L<string>,
    sub: {
      ar: "منظومة متكاملة لإطلاق الحملات، جذب الجمهور، وزيادة التحويلات.",
      en: "An integrated system for launching campaigns, attracting audiences, and increasing conversions.",
    } as L<string>,
    /** Three funnel stage labels — real HTML text aligned with the tiers. */
    funnelStages: [
      { label: { ar: "جذب الاهتمام", en: "Attract interest" } as L<string> },
      { label: { ar: "تفاعل فعّال", en: "Active engagement" } as L<string> },
      { label: { ar: "تحويل", en: "Conversion" } as L<string> },
    ],
    funnelImgAlt: {
      ar: "رسم توضيحي لقمع تسويقي ثلاثي الطبقات ينتهي بكرة نتائج متوهجة",
      en: "Illustration of a three-tier marketing funnel ending in a glowing result sphere",
    } as L<string>,
    services: [
      {
        num: "01",
        title: { ar: "حملات البحث المدفوع", en: "Paid search campaigns" } as L<string>,
        desc: { ar: "الظهور أمام العملاء الأكثر جاهزية للشراء.", en: "Appear in front of the customers most ready to buy." } as L<string>,
      },
      {
        num: "02",
        title: { ar: "حملات المنصات الاجتماعية", en: "Social platform campaigns" } as L<string>,
        desc: { ar: "حملات فعّالة على Meta وTikTok وLinkedIn.", en: "Effective campaigns on Meta, TikTok, and LinkedIn." } as L<string>,
      },
      {
        num: "03",
        title: { ar: "صفحات الهبوط والتحويل", en: "Landing pages & conversion" } as L<string>,
        desc: { ar: "تصميم صفحات مركّزة ترفع من معدل التحويل.", en: "Focused page design that raises your conversion rate." } as L<string>,
      },
      {
        num: "04",
        title: { ar: "التحسين المستمر", en: "Continuous optimization" } as L<string>,
        desc: { ar: "تحليل النتائج وتطوير الأداء باستمرار.", en: "Analyzing results and developing performance continuously." } as L<string>,
      },
      {
        num: "05",
        title: { ar: "التتبّع والقياس", en: "Tracking & measurement" } as L<string>,
        desc: { ar: "إعداد التتبع وقياس الأداء بدقة وشفافية.", en: "Tracking setup and performance measurement with precision and transparency." } as L<string>,
      },
      {
        num: "06",
        title: { ar: "إعادة الاستهداف", en: "Retargeting" } as L<string>,
        desc: { ar: "استعادة اهتمام الجمهور وتحويله إلى عملاء.", en: "Recovering your audience's interest and turning it into customers." } as L<string>,
      },
    ],
  },

  /* ------------------------------------------------ 3 CAMPAIGN SHOWCASE */
  showcase: {
    heading: { ar: "نماذج من حملاتنا", en: "Campaign showcase" } as L<string>,
    sub: {
      ar: "لمحة عن أسلوبنا في تخطيط وتنفيذ الحملات الرقمية من الفكرة إلى قياس النتائج.",
      en: "A glimpse of how we plan and execute digital campaigns — from idea to measuring results.",
    } as L<string>,
    cta: { ar: "استعرض المزيد من النماذج", en: "View more examples" } as L<string>,
    /** MANDATORY transparency disclosure — must stay visible. */
    disclosure: {
      ar: "النماذج المعروضة تصورات تصميمية توضح أسلوب العمل، وليست حملات منفذة لعملاء JANUS.",
      en: "The examples shown are design concepts that illustrate our way of working — not campaigns executed for JANUS clients.",
    } as L<string>,
    conceptTag: { ar: "نموذج تصميمي", en: "Concept design" } as L<string>,
    /* UI clarity / accessibility labels for the carousel controls */
    regionLabel: { ar: "معرض نماذج الحملات", en: "Campaign examples gallery" } as L<string>,
    prevLabel: { ar: "النموذج السابق", en: "Previous example" } as L<string>,
    nextLabel: { ar: "النموذج التالي", en: "Next example" } as L<string>,
    gotoLabel: { ar: "الانتقال إلى النموذج", en: "Go to example" } as L<string>,
    campaigns: [
      {
        img: "/marketing/digital-marketing/campaigns/camp-social.jpg",
        caption: { ar: "إعلان المنصات الاجتماعية", en: "Social media advertising" } as L<string>,
        alt: {
          ar: "نموذج تصميمي لإعلان على منصات التواصل الاجتماعي بهاتف وتفاعلات",
          en: "Concept design of a social media ad with a phone and engagement indicators",
        } as L<string>,
      },
      {
        img: "/marketing/digital-marketing/campaigns/camp-search.jpg",
        caption: { ar: "حملة بحث مدفوعة", en: "Paid search campaign" } as L<string>,
        alt: {
          ar: "نموذج تصميمي لحملة بحث مدفوعة بنافذة متصفح ونتائج ممولة",
          en: "Concept design of a paid search campaign with a browser window and sponsored results",
        } as L<string>,
      },
      {
        img: "/marketing/digital-marketing/campaigns/camp-landing.jpg",
        caption: { ar: "صفحة هبوط عالية التحويل", en: "High-converting landing page" } as L<string>,
        alt: {
          ar: "نموذج تصميمي لصفحة هبوط على حاسوب محمول مع أزرار إجراء",
          en: "Concept design of a landing page on a laptop with call-to-action buttons",
        } as L<string>,
      },
      {
        img: "/marketing/digital-marketing/campaigns/camp-dashboard.jpg",
        caption: { ar: "نتائج الحملة وقياس الأداء", en: "Campaign results & performance measurement" } as L<string>,
        alt: {
          ar: "نموذج تصميمي ل لوحة قياس أداء حملة بمؤشرات رسومية",
          en: "Concept design of a campaign performance dashboard with chart indicators",
        } as L<string>,
      },
    ],
  },

  /* -------------------------------------------------- 4 PLATFORMS & TOOLS */
  platforms: {
    heading: { ar: "المنصات والأدوات التي نعتمدها", en: "Platforms and tools we rely on" } as L<string>,
    sub: {
      ar: "نستخدم أفضل المنصات والأدوات لتحقيق أقصى أداء لحملاتك.",
      en: "We use the best platforms and tools to achieve maximum performance for your campaigns.",
    } as L<string>,
    /** Exact approved names — Latin, rendered LTR inside the RTL layout. */
    chips: [
      { name: "Google Ads", icon: "search" },
      { name: "Meta Ads", icon: "users" },
      { name: "LinkedIn Ads", icon: "briefcase" },
      { name: "TikTok Ads", icon: "music" },
      { name: "GA4", icon: "chart" },
      { name: "Tag Manager", icon: "tag" },
      { name: "A/B Testing", icon: "split" },
    ] as { name: string; icon: string }[],
  },

  /* ------------------------------------------------------- 5 HOW WE WORK */
  process: {
    heading: { ar: "طريقة عملنا", en: "How we work" } as L<string>,
    sub: {
      ar: "من تحديد الهدف إلى التحسين المستمر، بخطة واضحة ومنهجية دقيقة.",
      en: "From defining the goal to continuous optimization — with a clear plan and a precise methodology.",
    } as L<string>,
    stages: [
      { num: "01", title: { ar: "تحديد الهدف والميزانية", en: "Define the goal & budget" } as L<string> },
      { num: "02", title: { ar: "بناء الرسالة والإبداعات", en: "Build the message & creatives" } as L<string> },
      { num: "03", title: { ar: "إنشاء وإطلاق الحملات", en: "Create & launch campaigns" } as L<string> },
      { num: "04", title: { ar: "قياس الأداء وتحليل النتائج", en: "Measure performance & analyze results" } as L<string> },
      { num: "05", title: { ar: "التحسين والتوسع", en: "Optimize & scale" } as L<string> },
    ],
  },

  /* ---------------------------------------------------- 6 USE CASES */
  useCases: {
    heading: { ar: "متى تكون هذه الخدمة مناسبة لك؟", en: "When is this service right for you?" } as L<string>,
    cases: [
      { num: "01", title: { ar: "ميزانية محدودة وهدف واضح", en: "A limited budget with a clear goal" } as L<string>, motif: "gauge" },
      { num: "02", title: { ar: "زيادة المبيعات في موسم محدد", en: "Increasing sales in a specific season" } as L<string>, motif: "season" },
      { num: "03", title: { ar: "زيارات كثيرة وتحويل ضعيف", en: "High traffic with weak conversion" } as L<string>, motif: "leak" },
      { num: "04", title: { ar: "إطلاق منتج أو خدمة جديدة", en: "Launching a new product or service" } as L<string>, motif: "launch" },
    ],
  },

  /* ------------------------------------------------------- 7 WHY JANUS */
  why: {
    heading: { ar: "لماذا تختار JANUS؟", en: "Why choose JANUS?" } as L<string>,
    benefits: [
      { title: { ar: "فريق متخصص ومتكامل", en: "A specialized, integrated team" } as L<string> },
      { title: { ar: "تركيز على النتائج والنمو", en: "Focus on results and growth" } as L<string> },
      { title: { ar: "شفافية وتقارير واضحة", en: "Transparency and clear reporting" } as L<string> },
      { title: { ar: "استراتيجية مبنية على البيانات", en: "A data-driven strategy" } as L<string> },
    ],
  },

  /* --------------------------------------------- 8 WHAT YOUR BRAND GAINS */
  gains: {
    heading: { ar: "ماذا تكسب علامتك؟", en: "What does your brand gain?" } as L<string>,
    items: [
      { text: { ar: "وصول أنسب إلى جمهورك المستهدف.", en: "More precise reach to your target audience." } as L<string> },
      { text: { ar: "تحويل أكبر من الزيارات إلى عملاء.", en: "Higher conversion of visits into customers." } as L<string> },
      { text: { ar: "استفادة كاملة من ميزانية الإعلانات.", en: "Full utilization of your advertising budget." } as L<string> },
      { text: { ar: "تقارير واضحة وقرارات مبنية على بيانات.", en: "Clear reports and data-driven decisions." } as L<string> },
    ],
    imgAlt: {
      ar: "رسم توضيحي للنمو: أعمدة صاعدة وسهم ارتفاع متوهج",
      en: "Growth illustration: rising bars and a glowing upward arrow",
    } as L<string>,
  },

  /* -------------------------------------------------------------- 9 FAQ */
  faq: {
    heading: { ar: "الأسئلة الشائعة", en: "Frequently asked questions" } as L<string>,
    /** APPROVED QUESTIONS ONLY — answers are blocked for production. */
    questions: [
      { q: { ar: "ما الميزانية المناسبة للبدء؟", en: "What is the right budget to start with?" } as L<string> },
      { q: { ar: "متى أرى النتائج؟", en: "When will I see results?" } as L<string> },
      { q: { ar: "هل تديرون الحملات أم نديرها نحن؟", en: "Do you manage the campaigns, or do we?" } as L<string> },
      { q: { ar: "ماذا لو لم تنجح الحملة؟", en: "What if the campaign does not succeed?" } as L<string> },
      { q: { ar: "هل تصممون الإعلانات أيضًا؟", en: "Do you also design the ads?" } as L<string> },
    ],
  },

  /* --------------------------------------------------------- 10 FINAL CTA */
  cta: {
    heading: { ar: "جاهز لتنمية أعمالك بالتسويق الرقمي؟", en: "Ready to grow your business with digital marketing?" } as L<string>,
    desc: {
      ar: "دعنا نضع معًا خطة تسويقية واضحة، ونحوّل أهدافك إلى نتائج قابلة للقياس.",
      en: "Let us shape a clear marketing plan together, and turn your goals into measurable results.",
    } as L<string>,
    primary: { ar: "ابدأ مشروعك الآن", en: "Start your project now" } as L<string>,
    imgAlt: {
      ar: "قطع فنية رخامية بيضاء خلف درع زجاجي أزرق",
      en: "White marble artwork behind a blue glass shield",
    } as L<string>,
  },
} as const;
