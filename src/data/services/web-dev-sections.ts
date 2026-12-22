import type { L } from "@/lib/i18n";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  JANUS — Web Development service page: custom section content.
 *  Bilingual (ar / en). Consumed by the dedicated web-development page
 *  components under /src/components/services/.
 *  Single source of truth for the approved page storytelling sequence.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** ── HERO — جانوس · تطوير مواقع الويب ─────────────────────────────────── */

export const WD_HERO = {
  kicker: { ar: "JANUS · تطوير مواقع الويب", en: "JANUS · Web Development" } as L<string>,
  h1: { ar: "نبني تجارب رقمية.", en: "We build digital experiences." } as L<string>,
  sub: {
    ar: "من موقع شركة إلى منصة رقمية متكاملة.",
    en: "From a company website to a complete digital platform.",
  } as L<string>,
  /** thin tag strip below the heading (round-two §5.1.1) */
  tags: [
    { ar: "مواقع", en: "Websites" },
    { ar: "متاجر", en: "Stores" },
    { ar: "منصات", en: "Platforms" },
    { ar: "أنظمة", en: "Systems" },
  ] as { ar: string; en: string }[],
  copy: {
    ar: "نصمم ونطور مواقع وتجارب رقمية تناسب طبيعة نشاطك، وتخدم أهدافك، وتمنح عملاءك تجربة واضحة وسريعة واحترافية.",
    en: "We design and develop websites and digital experiences that fit the nature of your business, serve your goals, and give your customers a clear, fast and professional experience.",
  } as L<string>,
  ctaPrimary: { ar: "ابدأ مشروعك", en: "Start your project" } as L<string>,
  ctaSecondary: { ar: "اكتشف ما يمكننا بناؤه", en: "Discover what we can build" } as L<string>,
  /** sandbox style selector — affects ONLY the hero visual sandbox, never the site */
  sandboxSelector: {
    title: { ar: "اختر اتجاه التجربة", en: "Choose the experience direction" } as L<string>,
    modes: [
      { id: "modern", label: { ar: "مودرن", en: "Modern" } as L<string> },
      { id: "bold", label: { ar: "جريء", en: "Bold" } as L<string> },
      { id: "calm", label: { ar: "هادئ", en: "Calm" } as L<string> },
    ],
  },
  /** code fragments floating around the browser composition (LTR mono) */
  codeFragments: [
    ["<Hero", "  title=\"جانوس\"", "  animate=\"build\"", "/>"],
    ["section()", "  → layout: grid", "  → responsive: on", ""],
    ["{ build(", "    design → code", "    code → experience", ") }"],
    [".interface", "  render: smooth", "  mobile: ready", ""],
  ] as string[][],
  /** assembly log chips inside the browser frame */
  browserTabs: { ar: ["الرئيسية", "الخدمات", "من نحن"], en: ["Home", "Services", "About"] } as L<string[]>,
} as const;

/** ── SHOWCASE — ماذا يمكننا أن نبني؟ ─────────────────────────────────── */

export interface ShowcaseCategory {
  id: string;
  title: L<string>;
  image: string;
  imageAlt: L<string>;
  /** ما نبنيه */
  what: L<string>;
  /** لماذا يناسبك */
  why: L<string>;
  /** وظائف ممكنة */
  features: L<string[]>;
}

export const WD_SHOWCASE = {
  kicker: { ar: "ماذا يمكننا أن نبني؟", en: "What can we build?" } as L<string>,
  headline: {
    ar: "حلول رقمية تتشكل حول طبيعة مشروعك.",
    en: "Digital solutions shaped around the nature of your project.",
  } as L<string>,
  copy: {
    ar: "من المواقع التعريفية إلى المتاجر الإلكترونية والمنصات الرقمية المتكاملة، نطور حلولًا تناسب أهداف مشروعك وطبيعة جمهورك واحتياجات عملك.",
    en: "From informational websites to e-commerce stores and complete digital platforms, we build solutions that fit your project's goals, your audience's nature, and your business needs.",
  } as L<string>,
  /* the ONLY illustrative-work disclaimer kept site-wide (round-two
     §7.2 — one short sentence, on the portfolio-style page only) */
  disclaimer: {
    ar: "أعمال توضيحية من تصميم JANUS — وليست مشاريع عملاء.",
    en: "Illustrative works designed by JANUS — not client projects.",
  } as L<string>,
  labels: {
    what: { ar: "ما نبنيه", en: "What we build" } as L<string>,
    why: { ar: "لماذا يناسبك", en: "Why it fits you" } as L<string>,
    features: { ar: "وظائف ممكنة حسب نطاق المشروع", en: "Possible functionality by project scope" } as L<string>,
    browse: { ar: "استعرض الفئات", en: "Browse categories" } as L<string>,
    more: { ar: "اعرف المزيد", en: "Learn more" } as L<string>,
    pick: { ar: "اختر نوع الموقع لعرض التفاصيل", en: "Pick a website type to see details" } as L<string>,
  },
  categories: [
    {
      id: "corporate",
      title: { ar: "مواقع الشركات", en: "Corporate websites" },
      image: "/wd-showcase/corporate.webp",
      imageAlt: { ar: "مفهوم تصميمي لموقع شركة أعمال — واجهة رئيسية وعرض متجاوب", en: "Design concept for a corporate website — hero interface and responsive preview" },
      what: { ar: "مواقع احترافية تعرّف بنشاطك وخدماتك، وتقدم علامتك التجارية بصورة واضحة، وتساعد الزائر على اتخاذ الخطوة التالية.", en: "Professional websites that introduce your business and services, present your brand clearly, and help the visitor take the next step." },
      why: { ar: "أول انطباع يعكس قوة نشاطك ويبني الثقة من أول زيارة.", en: "A first impression that reflects the strength of your business and builds trust from the very first visit." },
      features: {
        ar: ["الصفحة الرئيسية ومن نحن", "صفحات الخدمات والحلول", "أعمالنا ودراسات الحالة", "مدونة ومقالات", "نماذج تواصل", "دعم متعدد اللغات"],
        en: ["Homepage & about", "Services & solutions pages", "Portfolio & case studies", "Blog & articles", "Contact forms", "Multilingual support"],
      },
    },
    {
      id: "ecommerce",
      title: { ar: "المتاجر الإلكترونية", en: "E-commerce" },
      image: "/wd-showcase/ecommerce.webp",
      imageAlt: { ar: "مفهوم تصميمي لمتجر إلكتروني — واجهة منتجات وسلة شراء", en: "Design concept for an e-commerce store — products interface and shopping cart" },
      what: { ar: "متجر مصمم حول رحلة الشراء وخصائص منتجاتك، من التصفح حتى إتمام الطلب.", en: "A store designed around the buying journey and the nature of your products — from browsing to completed order." },
      why: { ar: "كل خطوة مصممة لتقود الزائر نحو الشراء بثقة ودون تشتيت.", en: "Every step is designed to lead the visitor toward purchase with confidence and no distraction." },
      features: {
        ar: ["سلة ودفع إلكتروني", "إدارة منتجات", "عروض وخصومات", "تتبع طلبات"],
        en: ["Cart & checkout", "Product management", "Offers & discounts", "Order tracking"],
      },
    },
    {
      id: "realestate",
      title: { ar: "المواقع العقارية", en: "Real estate websites" },
      image: "/wd-showcase/realestate.webp",
      imageAlt: { ar: "مفهوم تصميمي لمنصة عقارات — عرض وحدات وبحث متقدم", en: "Design concept for a real estate platform — listings display and advanced search" },
      what: { ar: "منصة عرض عقارية ببحث وتصفية متقدمين تُظهر تفاصيل كل وحدة كاملة.", en: "A real-estate showcase platform with advanced search and filtering that presents every unit in full detail." },
      why: { ar: "عقاراتك تستحق عرضًا يوصل قيمتها وتفاصيلها بوضوح.", en: "Your properties deserve a presentation that communicates their value and details clearly." },
      features: {
        ar: ["بحث وتصفية", "معرض صور", "طلب معاينة", "حاسبة تمويل"],
        en: ["Search & filters", "Photo galleries", "Viewing requests", "Financing calculator"],
      },
    },
    {
      id: "medical",
      title: { ar: "المواقع الطبية", en: "Medical websites" },
      image: "/wd-showcase/medical.webp",
      imageAlt: { ar: "مفهوم تصميمي لموقع طبي — تخصصات وحجز مواعيد", en: "Design concept for a medical website — specialties and appointment booking" },
      what: { ar: "موقع طبي واضح يسهل على المريض الوصول للمعلومة والحجز في خطوات قليلة.", en: "A clear medical website that makes it easy for patients to find information and book in a few steps." },
      why: { ar: "الوضوح والطمأنينة جزء من التجربة العلاجية قبل الزيارة.", en: "Clarity and reassurance are part of the care experience before the visit." },
      features: {
        ar: ["حجز مواعيد", "ملفات الأطباء", "التخصصات والخدمات", "تعليمات المرضى"],
        en: ["Appointment booking", "Doctor profiles", "Specialties & services", "Patient instructions"],
      },
    },
    {
      id: "education",
      title: { ar: "منصات التعليم", en: "Education platforms" },
      image: "/wd-showcase/education.webp",
      imageAlt: { ar: "مفهوم تصميمي لمنصة تعليمية — دورات ودروس ومتابعة تقدم", en: "Design concept for an education platform — courses, lessons and progress tracking" },
      what: { ar: "منصة تعليمية تجمع الدروس والمتابعة والتقييم في مكان واحد منظّم.", en: "An education platform that brings lessons, tracking and assessment together in one organized place." },
      why: { ar: "تجربة تعلم منظمة ترفع التزام المتعلم ونتائجه.", en: "An organized learning experience that raises commitment and results." },
      features: {
        ar: ["دورات ودروس", "اختبارات وتقييم", "متابعة التقدم", "شهادات"],
        en: ["Courses & lessons", "Quizzes & assessment", "Progress tracking", "Certificates"],
      },
    },
    {
      id: "hospitality",
      title: { ar: "الضيافة والمطاعم", en: "Hospitality & restaurants" },
      image: "/wd-showcase/hospitality.webp",
      imageAlt: { ar: "مفهوم تصميمي لموقع مطعم — قائمة طعام وأجواء المكان", en: "Design concept for a restaurant website — menu and venue atmosphere" },
      what: { ar: "تجربة رقمية تعكس أجواء مكانك وتقود الزائر إلى الحجز أو الطلب.", en: "A digital experience that reflects your venue's atmosphere and leads the visitor to book or order." },
      why: { ar: "الموقع هو أول مذاق لما سيقدّمه مكانك.", en: "The website is the first taste of what your place has to offer." },
      features: {
        ar: ["قائمة طعام رقمية", "حجز طاولات", "معرض أجواء", "مواعيد وفروع"],
        en: ["Digital menu", "Table booking", "Atmosphere gallery", "Hours & locations"],
      },
    },
    {
      id: "booking",
      title: { ar: "أنظمة الحجز", en: "Booking systems" },
      image: "/wd-showcase/booking.webp",
      imageAlt: { ar: "مفهوم تصميمي لنظام حجز — تقويم مواعيد وتأكيدات", en: "Design concept for a booking system — availability calendar and confirmations" },
      what: { ar: "نظام حجز متكامل يدير المواعيد والطاقة الاستيعابية ويقلل المكالمات.", en: "A complete booking system that manages appointments and capacity while reducing calls." },
      why: { ar: "حجز سهل يعني عملاء أكثر ومكالمات أقل وفريقًا أكثر ارتياحًا.", en: "Easier booking means more customers, fewer calls and a calmer team." },
      features: {
        ar: ["تقويم حجز", "تأكيدات تلقائية", "دفع مقدم", "لوحة إدارة"],
        en: ["Booking calendar", "Automatic confirmations", "Prepayment", "Admin dashboard"],
      },
    },
    {
      id: "personal",
      title: { ar: "المواقع الشخصية", en: "Personal websites" },
      image: "/wd-showcase/personal.webp",
      imageAlt: { ar: "مفهوم تصميمي لموقع شخصي — معرض أعمال وقصة", en: "Design concept for a personal website — portfolio and story" },
      what: { ar: "موقع شخصي يقدمك وقصة أعمالك بأسلوب يليق بك ويبقى مفتوحًا للجميع.", en: "A personal website that presents you and your body of work in a style that suits you — open to everyone, always." },
      why: { ar: "حضورك الرقمي هو معرض أعمالك الدائم أمام كل فرصة قادمة.", en: "Your digital presence is your permanent portfolio in front of every incoming opportunity." },
      features: {
        ar: ["معرض أعمال", "سيرة ومهارات", "مدونة شخصية", "قنوات تواصل"],
        en: ["Portfolio", "Bio & skills", "Personal blog", "Contact channels"],
      },
    },
    {
      id: "platforms",
      title: { ar: "المنصات الرقمية", en: "Digital platforms" },
      image: "/wd-showcase/platforms.webp",
      imageAlt: { ar: "مفهوم تصميمي لمنصة رقمية — لوحة تحكم وتحليلات ومستخدمون", en: "Design concept for a digital platform — dashboard, analytics and users" },
      what: { ar: "منصات ولوحات تحكم وأدوات ويب تُبنى حول عملياتك ومستخدميك.", en: "Platforms, dashboards and web tools built around your operations and users." },
      why: { ar: "عندما يكبر نشاطك تحتاج نظامًا يكبر معه — لا أدوات مبعثرة.", en: "As your business grows you need a system that grows with it — not scattered tools." },
      features: {
        ar: ["لوحات تحكم", "أدوار وصلاحيات", "تقارير وتحليلات", "تكاملات API"],
        en: ["Dashboards", "Roles & permissions", "Reports & analytics", "API integrations"],
      },
    },
  ] as ShowcaseCategory[],
};

/** ── WORLD MAP — الوصول العالمي ───────────────────────────────────────── */

export const WD_WORLD_MAP = {
  kicker: { ar: "الوصول الرقمي", en: "Digital reach" } as L<string>,
  headline: {
    ar: "هل تجد صعوبة في الوصول إلى عملائك؟",
    en: "Struggling to reach your customers?",
  } as L<string>,
  statement: {
    ar: "موقعك يفتح لك باب الوصول.",
    en: "Your website opens the door to reach.",
  } as L<string>,
  copy: {
    ar: "مشروعك ممكن يكون ممتاز، لكن بدون حضور رقمي قوي قد يظل الوصول إليه محدودًا. نحن نبني مواقع تساعد علامتك على الظهور، التعريف بخدماتك، واستقبال فرص جديدة من أماكن أبعد.",
    en: "Your project may be excellent, but without a strong digital presence its reach can stay limited. We build websites that help your brand appear, introduce your services, and receive new opportunities from further away.",
  } as L<string>,
  center: { ar: "مشروعك هنا.", en: "Your project is here." } as L<string>,
  /** city reach labels positioned on the map (percent coords) */
  connections: [
    { id: "riyadh", x: 62.97, y: 38.41, label: { ar: "الرياض", en: "Riyadh" } as L<string>, country: { ar: "السعودية", en: "Saudi Arabia" } as L<string> },
    { id: "abudhabi", x: 65.1, y: 38.57, label: { ar: "أبوظبي", en: "Abu Dhabi" } as L<string>, country: { ar: "الإمارات", en: "UAE" } as L<string> },
    { id: "doha", x: 64.31, y: 37.97, label: { ar: "الدوحة", en: "Doha" } as L<string>, country: { ar: "قطر", en: "Qatar" } as L<string> },
    { id: "kuwait", x: 63.33, y: 34.84, label: { ar: "مدينة الكويت", en: "Kuwait City" } as L<string>, country: { ar: "الكويت", en: "Kuwait" } as L<string> },
    { id: "muscat", x: 66.28, y: 39.23, label: { ar: "مسقط", en: "Muscat" } as L<string>, country: { ar: "عُمان", en: "Oman" } as L<string> },
    { id: "amman", x: 59.98, y: 32.86, label: { ar: "عمّان", en: "Amman" } as L<string>, country: { ar: "الأردن", en: "Jordan" } as L<string> },
    { id: "ankara", x: 59.13, y: 26.79, label: { ar: "أنقرة", en: "Ankara" } as L<string>, country: { ar: "تركيا", en: "Türkiye" } as L<string> },
    { id: "london", x: 49.97, y: 17.94, label: { ar: "لندن", en: "London" } as L<string>, country: { ar: "المملكة المتحدة", en: "United Kingdom" } as L<string> },
    { id: "paris", x: 50.65, y: 19.97, label: { ar: "باريس", en: "Paris" } as L<string>, country: { ar: "فرنسا", en: "France" } as L<string> },
    { id: "berlin", x: 53.73, y: 17.17, label: { ar: "برلين", en: "Berlin" } as L<string>, country: { ar: "ألمانيا", en: "Germany" } as L<string> },
    { id: "rome", x: 53.47, y: 25.27, label: { ar: "روما", en: "Rome" } as L<string>, country: { ar: "إيطاليا", en: "Italy" } as L<string> },
    { id: "madrid", x: 48.97, y: 26.4, label: { ar: "مدريد", en: "Madrid" } as L<string>, country: { ar: "إسبانيا", en: "Spain" } as L<string> },
    { id: "dc", x: 28.6, y: 27.55, label: { ar: "واشنطن العاصمة", en: "Washington DC" } as L<string>, country: { ar: "الولايات المتحدة", en: "United States" } as L<string> },
    { id: "ottawa", x: 28.97, y: 22.58, label: { ar: "أوتاوا", en: "Ottawa" } as L<string>, country: { ar: "كندا", en: "Canada" } as L<string> },
    { id: "brasilia", x: 36.69, y: 69.29, label: { ar: "برازيليا", en: "Brasília" } as L<string>, country: { ar: "البرازيل", en: "Brazil" } as L<string> },
    { id: "rabat", x: 48.1, y: 31.29, label: { ar: "الرباط", en: "Rabat" } as L<string>, country: { ar: "المغرب", en: "Morocco" } as L<string> },
    { id: "abuja", x: 52.08, y: 50.33, label: { ar: "أبوجا", en: "Abuja" } as L<string>, country: { ar: "نيجيريا", en: "Nigeria" } as L<string> },
    { id: "pretoria", x: 57.83, y: 76.9, label: { ar: "بريتوريا", en: "Pretoria" } as L<string>, country: { ar: "جنوب أفريقيا", en: "South Africa" } as L<string> },
    { id: "delhi", x: 71.45, y: 35.36, label: { ar: "نيودلهي", en: "New Delhi" } as L<string>, country: { ar: "الهند", en: "India" } as L<string> },
    { id: "beijing", x: 82.33, y: 26.79, label: { ar: "بكين", en: "Beijing" } as L<string>, country: { ar: "الصين", en: "China" } as L<string> },
    { id: "tokyo", x: 88.8, y: 30.0, label: { ar: "طوكيو", en: "Tokyo" } as L<string>, country: { ar: "اليابان", en: "Japan" } as L<string> },
    { id: "seoul", x: 85.27, y: 28.57, label: { ar: "سول", en: "Seoul" } as L<string>, country: { ar: "كوريا الجنوبية", en: "South Korea" } as L<string> },
    { id: "singapore", x: 78.85, y: 56.26, label: { ar: "سنغافورة", en: "Singapore" } as L<string>, country: { ar: "سنغافورة", en: "Singapore" } as L<string> },
    { id: "canberra", x: 91.42, y: 84.18, label: { ar: "كانبرا", en: "Canberra" } as L<string>, country: { ar: "أستراليا", en: "Australia" } as L<string> },
  ],
  /** the network's RESULT — not a geographic node. Appears once the network
      reaches its stable state, tethered to the network as a final label. */
  finalState: { x: 50, y: 83, label: { ar: "وصول أوسع", en: "Wider reach" } as L<string> },
  /* demo/disclaimer note REMOVED (round-two §7.2): the single remaining
     illustrative-work note lives on the showcase/portfolio section */
  closing: {
    ar: "احصل على حضور رقمي يعرّف الناس بمشروعك أينما كانوا.",
    en: "Get a digital presence that introduces your project to people, wherever they are.",
  } as L<string>,
  invite: { ar: "هل يحتاج نشاطك إلى موقع؟", en: "Does your business need a website?" } as L<string>,
  inviteAction: { ar: "كلمنا.", en: "Talk to us." } as L<string>, /* the one colloquial motivational line */
  cta: { ar: "ابدأ مشروعك", en: "Start your project" } as L<string>,
} as const;

/** ── WHY WEBSITE — لماذا يهم موقعك؟ ──────────────────────────────────── */

export interface WhyWebsitePillar {
  num: string;
  title: L<string>;
  desc: L<string>;
}

export const WD_WHY_WEBSITE = {
  kicker: { ar: "لماذا يهم موقعك؟", en: "Why your website matters" } as L<string>,
  headline: {
    ar: "موقعك ليس مجرد واجهة...",
    en: "Your website is not just an interface...",
  } as L<string>,

  centralBottom: {
    ar: "هو أول تجربة حقيقية يعيشها عميلك مع علامتك.",
    en: "It is the first real experience your customer lives with your brand.",
  } as L<string>,
  pillars: [
    {
      num: "01",
      title: { ar: "تحقيق أهداف مشروعك", en: "Achieve your business goals" },
      desc: { ar: "نصمم تجربة رقمية تخدم أهدافك وتساعد على تحويل زيارات الموقع إلى فرص واستفسارات ذات قيمة.", en: "We design a digital experience that serves your goals and helps turn website visits into valuable opportunities and inquiries." },
    },
    {
      num: "02",
      title: { ar: "تعزيز ثقة عملائك", en: "Build your customers' trust" },
      desc: { ar: "واجهة احترافية ومحتوى واضح وتجربة منظمة تعكس قوة علامتك وتمنح العميل انطباعًا أكثر ثقة.", en: "A professional interface, clear content and an organized experience that reflect the strength of your brand and give the customer a more confident impression." },
    },
    {
      num: "03",
      title: { ar: "جذب الزوار والعملاء", en: "Attract visitors and customers" },
      desc: { ar: "موقع سريع وسهل الاستخدام يساعد الزائر على الوصول إلى المعلومات والخدمات التي يبحث عنها.", en: "A fast, easy-to-use website that helps the visitor reach the information and services they are looking for." },
    },
    {
      num: "04",
      title: { ar: "سهولة الإدارة والتطوير", en: "Easy to manage and grow" },
      desc: { ar: "نبني المواقع بطريقة مرنة تسمح بتحديث المحتوى وتطوير الوظائف مع نمو احتياجات المشروع.", en: "We build websites in a flexible way that allows content updates and feature development as the project's needs grow." },
    },
  ] as WhyWebsitePillar[],
} as const;

/** ── WHAT YOU GET — إيه اللي هتاخده مع موقعك؟ ─────────────────────────── */

export interface WhatYouGetGroup {
  /** stable id — also the React key */
  id: string;
  title: L<string>;
  items: { ar: string[]; en: string[] };
}

export const WHAT_YOU_GET = {
  kicker: { ar: "ماذا تحصل عليه؟", en: "What do you get?" } as L<string>,
  headline: {
    ar: "ما الذي ستحصل عليه مع موقعك؟",
    en: "What do you get with your website?",
  } as L<string>,
  copy: {
    ar: "تسليم متكامل — منظومة رقمية مصممة لتكون جاهزة للعمل وقابلة للتطوير.",
    en: "A complete delivery — a digital system designed to be ready to work and ready to grow.",
  } as L<string>,
  core: {
    kicker: { ar: "موقعك الجديد", en: "Your new website" } as L<string>,
    headline: {
      ar: "منظومة واحدة متكاملة",
      en: "One integrated system",
    } as L<string>,
  },
  groups: [
    {
      id: "experience",
      title: { ar: "التجربة", en: "Experience" },
      items: {
        ar: ["تصميم الواجهة UI", "تصميم تجربة المستخدم UX", "تخطيطات متجاوبة", "تجربة موبايل", "اتساق الواجهة"],
        en: ["UI design", "UX design", "Responsive layouts", "Mobile experience", "Interface consistency"],
      },
    },
    {
      id: "performance",
      title: { ar: "الأداء", en: "Performance" },
      items: {
        ar: ["تحسين الأداء", "صفحات سريعة التحميل", "تحسين الصور", "أساسيات SEO التقنية", "اعتبارات الوصولية"],
        en: ["Performance optimization", "Fast-loading pages", "Image optimization", "Technical SEO basics", "Accessibility considerations"],
      },
    },
    {
      id: "technology",
      title: { ar: "التقنية", en: "Technology" },
      items: {
        ar: ["بنية تطوير حديثة", "اختيار الإطار المناسب", "بنية قابلة للتوسع", "تكامل API عند الحاجة", "جاهزية التحليلات"],
        en: ["Modern development stack", "The right framework choice", "Scalable architecture", "API integration when needed", "Analytics-ready"],
      },
    },
    {
      id: "continuity",
      title: { ar: "الاستمرارية", en: "Continuity" },
      items: {
        ar: ["هيكل إدارة محتوى حيث ينطبق", "اعتبارات الأمان", "كود قابل للصيانة", "تخطيط التوسع المستقبلي", "التسليم والتوثيق"],
        en: ["Content management structure where applicable", "Security considerations", "Maintainable code", "Future expansion planning", "Delivery & documentation"],
      },
    },
  ] as WhatYouGetGroup[],
};

/** ── PROCESS — مراحل تنفيذ المشروع ───────────────────────────────────── */

export interface ProcessStep {
  num: string;
  title: L<string>;
  desc: L<string>;
  /** lucide icon chosen in the component */
  icon: "message" | "wireframe" | "code" | "devices" | "launch";
}

export const WD_PROCESS = {
  kicker: { ar: "OUR PROCESS", en: "OUR PROCESS" } as L<string>,
  headline: { ar: "كيف نطوّر مشروعك؟", en: "How do we build your project?" } as L<string>,
  intro: {
    ar: "نتبع رحلة تطوير واضحة تبدأ بفهم رؤيتك واحتياجات مشروعك، ثم التخطيط والتصميم والتنفيذ والاختبار، وصولًا إلى إطلاق تجربة رقمية جاهزة للنمو والتطور.",
    en: "We follow a clear development journey that starts with understanding your vision and project needs, then planning, design, implementation and testing — leading to a digital experience ready to grow and evolve.",
  } as L<string>,
  steps: [
    {
      num: "01",
      title: { ar: "الاستشارة الأولية", en: "Initial Consultation" },
      desc: { ar: "نبدأ بفهم نشاطك وأهدافك وجمهورك، ونناقش فكرتك لتحديد احتياجات المشروع ونطاق العمل المناسب.", en: "We start by understanding your business, goals and audience, and discuss your idea to define the project's needs and the right scope of work." },
      icon: "message",
    },
    {
      num: "02",
      title: { ar: "التخطيط والاستراتيجية", en: "Planning & Strategy" },
      desc: { ar: "نحدد هيكل الموقع، ونرسم رحلة المستخدم، ونختار الوظائف والاتجاه التقني المناسب لطبيعة مشروعك.", en: "We define the site structure, map the user journey, and choose the features and technical direction that fit your project." },
      icon: "wireframe",
    },
    {
      num: "03",
      title: { ar: "التصميم والتطوير", en: "Design & Development" },
      desc: { ar: "نحول التصور إلى تجربة رقمية تجمع بين تصميم واجهات مدروس وتنفيذ تقني يحقق الوظائف المطلوبة.", en: "We turn the concept into a digital experience combining considered interface design and technical implementation that delivers the required features." },
      icon: "code",
    },
    {
      num: "04",
      title: { ar: "الاختبار وضمان الجودة", en: "Testing & Quality Assurance" },
      desc: { ar: "نختبر الوظائف والأداء والتوافق مع الأجهزة والمتصفحات، ونعالج المشكلات قبل إطلاق الموقع.", en: "We test features, performance and compatibility across devices and browsers, and fix issues before the website launches." },
      icon: "devices",
    },
    {
      num: "05",
      title: { ar: "الإطلاق والدعم", en: "Launch & Support" },
      desc: { ar: "نجهز الموقع للإطلاق ونسلمه بعد التحقق من جاهزيته، مع إمكانية الدعم والتطوير وفق نطاق الاتفاق.", en: "We prepare the website for launch and hand it over after verifying its readiness, with support and development available per the agreed scope." },
      icon: "launch",
    },
  ] as ProcessStep[],
} as const;

/** ── LIVE BUILD — شاهد كيف تتحول الفكرة ──────────────────────────────── */

export const WD_LIVE_BUILD = {
  kicker: { ar: "من الكود إلى التجربة", en: "From code to experience" } as L<string>,
  headline: {
    ar: "شاهد كيف تتحول الفكرة إلى تجربة رقمية",
    en: "Watch the idea become a digital experience",
  } as L<string>,
  copy: {
    ar: "عرض تفاعلي يوضح كيف تتحول القرارات التصميمية والبنية البرمجية إلى واجهة رقمية متجاوبة وجاهزة للاستخدام.",
    en: "An interactive demonstration showing how design decisions and code structure become a responsive digital interface, ready to use.",
  } as L<string>,
  consoleTitle: "experience.tsx" as string,
  files: ["experience.tsx", "experience.css"] as string[],
  /** the three connected pipeline states shown inside the console */
  steps: [
    { id: "code", label: { ar: "البنية", en: "Structure" } as L<string> },
    { id: "build", label: { ar: "التنسيق", en: "Styling" } as L<string> },
    { id: "experience", label: { ar: "التجربة", en: "Experience" } as L<string> },
  ],
  start: { ar: "ابدأ العرض", en: "Start the demo" } as L<string>,
  restart: { ar: "أعد التشغيل", en: "Restart" } as L<string>,
  running: { ar: "جارٍ البناء...", en: "Building..." } as L<string>,
  /** build log lines — authentic developer-console output (LTR, code) */
  logLines: [
    "> initializing project...",
    "> loading components...",
    "> building interface...",
    "> optimizing assets...",
    "> connecting responsive layout...",
    "> experience ready ✓",
  ] as string[],
  indicators: [
    { ar: "متجاوب", en: "Responsive" },
    { ar: "مهيأ لمحركات البحث", en: "SEO-ready" },
    { ar: "قابل للتوسع", en: "Scalable" },
    { ar: "مبني بالمكونات", en: "Component-based" },
    { ar: "محسّن الأداء", en: "Optimized" },
  ] as L<string>[],
  /* demo/disclaimer note REMOVED (round-two §7.2) */
} as const;

/* ── TECHNOLOGY ARCHITECTURE v2 — البنية التقنية (round-two §5.2) ──
 *  Categorized grid (the groups supplied by the owner prompt, plus
 *  tooling & workflow;
 *  weak items removed: Localhost, XAMPP, VS Code, Postman, Bootstrap). */

export interface TechGroup {
  id: string;
  title: L<string>;
  /** short honest descriptor under the group title */
  note?: L<string>;
  techs: string[];
}

export const TECH_ARCH = {
  kicker: { ar: "البنية التقنية", en: "Technology architecture" } as L<string>,
  headline: {
    ar: "نبني باستخدام تقنيات وأدوات حديثة وموثوقة",
    en: "We build with modern, trusted technologies and tools",
  } as L<string>,
  copy: {
    ar: "نختار التقنية المناسبة حسب طبيعة المشروع، الأداء المطلوب، قابلية التوسع، واحتياجات العمل.",
    en: "We choose the right technology based on the nature of the project, the required performance, scalability, and business needs.",
  } as L<string>,
  /** the exact sentence required below the section (§5.2.4) */
  honesty: {
    ar: "نختار من هذه التقنيات ما يناسب المشروع — ولا نستخدم كلها في كل مشروع.",
    en: "We choose from these technologies what suits the project — we do not use all of them in every project.",
  } as L<string>,
  groups: [
    {
      id: "frontend",
      title: { ar: "الواجهة وتطوير الويب", en: "Frontend & Web Development" },
      techs: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Nuxt", "Tailwind CSS", "SASS", "shadcn/ui", "Framer Motion", "GSAP", "Three.js", "React Three Fiber", "Lottie", "Vite", "Redux Toolkit", "React Hook Form", "Zod", "i18next"],
    },
    {
      id: "backend",
      title: { ar: "الخلفية والأنظمة", en: "Backend & Systems" },
      techs: ["Node.js", "Express", "NestJS", "PHP", "Laravel", "Python", "Django", "FastAPI", "GraphQL", "REST APIs", "WebSockets", "tRPC", "Supabase", "Firebase", "JWT & OAuth 2.0", "Webhooks"],
    },
    {
      id: "databases",
      title: { ar: "قواعد البيانات والتخزين", en: "Databases & Storage" },
      techs: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite", "Turso", "Prisma", "Drizzle ORM", "Meilisearch", "Cloudinary"],
    },
    {
      id: "devops",
      title: { ar: "التشغيل والنشر", en: "DevOps & Deployment" },
      techs: ["Docker", "Vercel", "Netlify", "AWS", "Cloudflare", "GitHub Actions", "Nginx", "CI/CD Pipelines", "DNS & SSL", "Uptime Monitoring"],
    },
    {
      id: "tooling",
      title: { ar: "الأدوات وسير العمل", en: "Tooling & Workflow" },
      techs: ["Git", "GitHub", "ESLint", "Prettier", "pnpm", "Turborepo", "Storybook"],
    },
    {
      id: "ecommerce",
      title: { ar: "التجارة الإلكترونية والمدفوعات", en: "E-Commerce & Payments" },
      techs: ["Shopify", "WooCommerce", "Stripe", "Paymob", "Fawry", "Apple Pay & Google Pay"],
    },
    {
      id: "design-quality",
      title: { ar: "التصميم والجودة", en: "Design & Quality" },
      techs: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Playwright", "Jest", "Vitest", "Lighthouse", "axe", "Sentry", "WCAG 2.2 AA"],
    },
    {
      id: "ai",
      title: { ar: "الذكاء الاصطناعي", en: "Artificial Intelligence" },
      note: { ar: "تطوير مدعوم بإمكانات ذكية ضمن سير العمل.", en: "Development supported by intelligent capabilities within the workflow." } as L<string>,
      techs: ["OpenAI API", "Google Gemini", "LangChain", "RAG Pipelines"],
    },
  ] as TechGroup[],
} as const;

/** ── WHY JANUS — لماذا تختار JANUS؟ ──────────────────────────────────── */

export interface ServicePrinciple {
  num: string;
  title: L<string>;
  desc: L<string>;
}

export const WHY_JANUS_SERVICE = {
  kicker: { ar: "مبادئنا في العمل", en: "Our Principles" } as L<string>,
  headline: { ar: "لماذا تختار JANUS؟", en: "Why choose JANUS?" } as L<string>,
  mainTop: { ar: "لا نبني مجرد مواقع.", en: "We don't just build websites." } as L<string>,
  mainRest: {
    ar: "نصمم تجارب رقمية تخدم أهداف عملك وتبني قيمة حقيقية لعلامتك.",
    en: "We design digital experiences that serve your business goals and build real value for your brand.",
  } as L<string>,
  principleLabel: { ar: "مبدأ", en: "Principle" } as L<string>,
  principles: [
    {
      num: "01",
      title: { ar: "الاستراتيجية قبل التصميم", en: "Strategy before design" },
      desc: {
        ar: "نفهم نشاطك وأهدافك وجمهورك، وندرس السوق والمنافسين لتحديد الاتجاه الأنسب للموقع وبناء تجربة رقمية تميّز علامتك.",
        en: "We understand your business, goals and audience, study the market and competitors, and define the right direction for your website — building a digital experience that sets your brand apart.",
      },
    },
    {
      num: "02",
      title: { ar: "تجربة مستخدم مدروسة", en: "A considered user experience" },
      desc: {
        ar: "نبني رحلة واضحة وسهلة تجعل التفاعل مع الموقع أكثر فاعلية وتساعد الزائر على الوصول إلى ما يحتاجه.",
        en: "We build a clear, easy journey that makes interacting with the website more effective and helps the visitor reach what they need.",
      },
    },
    {
      num: "03",
      title: { ar: "تقنية قابلة للتطور", en: "Technology built to evolve" },
      desc: {
        ar: "نبني أساسًا تقنيًا مرنًا يمكن تطويره وتوسيعه مع نمو مشروعك واحتياجاته.",
        en: "We build a flexible technical foundation that can be developed and expanded as your project and its needs grow.",
      },
    },
    {
      num: "04",
      title: { ar: "دعم بعد الإطلاق", en: "Support after launch" },
      desc: {
        ar: "لا ينتهي دورنا عند إطلاق الموقع؛ بل نساعد على الحفاظ على استقراره وتطويره وفق نطاق الدعم المتفق عليه.",
        en: "Our role doesn't end at launch — we help keep the website stable and developing, within the agreed support scope.",
      },
    },
  ] as ServicePrinciple[],
} as const;

/** ── CONSULTATION — الاستشارة ────────────────────────────────────────── */

export const CONSULT = {
  kicker: { ar: "استشارة", en: "Consultation" } as L<string>,
  headline: {
    ar: "لست متأكدًا من نوع الموقع المناسب لمشروعك؟",
    en: "Not sure which type of website suits your project?",
  } as L<string>,
  copy: {
    ar: "أخبرنا عن مشروعك في رسالة، ونرشّح لك الاتجاه الأنسب — بدون أي التزام.",
    en: "Tell us about your project in a message, and we'll recommend the most suitable direction — no commitment whatsoever.",
  } as L<string>,
  image: "/consult/consultation.webp",
  imageAlt: {
    ar: "فريق JANUS جاهز للتحدث عن مشروعك — اضغط للتواصل عبر واتساب",
    en: "The JANUS team ready to talk about your project — click to chat on WhatsApp",
  } as L<string>,
  whatsappUrl: "https://wa.me/201284539192" as string,
  caption: {
    ar: "اضغط على الصورة — نكمل الحديث على واتساب",
    en: "Tap the image — we continue the conversation on WhatsApp",
  } as L<string>,
} as const;

/** ── FINAL CTA — جاهز نبني حضورك الرقمي؟ ─────────────────────────────── */

export const WD_FINAL_CTA = {
  kicker: { ar: "جاهز للخطوة التالية؟", en: "Ready for the next step?" } as L<string>,
  headline:
    { ar: "مشروعك القادم يستحق أن يُبنى بشكل مختلف.", en: "Your next project deserves to be built differently." } as L<string>,
  copy: {
    ar: "أخبرنا عن مشروعك، ونحدد معك الاتجاه الأنسب للموقع أو المنصة التي تحتاجها.",
    en: "Tell us about your project, and we'll define with you the most suitable direction for the website or platform you need.",
  } as L<string>,
  ctaPrimary: { ar: "ابدأ مشروعك", en: "Start your project" } as L<string>,
  ctaSecondary: { ar: "تواصل معنا", en: "Get in touch" } as L<string>,
} as const;
