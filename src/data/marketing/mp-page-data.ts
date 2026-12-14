import type { L } from "@/lib/i18n";

/**
 * /marketing/media-production — approved redesign content (2026-11-26 brief).
 *
 * Arabic copy is VERBATIM from the approved master brief — do not rewrite,
 * paraphrase, shorten or extend it. English is the translation layer that
 * preserves the existing bilingual behavior of the route.
 *
 * ORTHOGRAPHY NOTES (flagged in the final report, per the brief's own notes):
 *  - works.filters[4] keeps the EXACT transcription «فيديومات تعريفية»
 *    (brief notes the likely intended «فيديوهات تعريفية»; team pick pending).
 *  - cap.chips[0] keeps the EXACT transcription «تسليم بجودة عالية عالية»
 *    (brief notes the optional correction «تسليم بجودة عالية»; team pick
 *    pending).
 *
 * CONTENT HONESTY: no invented clients, projects, view counts, production
 * statistics, awards, testimonials, equipment specs or delivery promises
 * anywhere in this file. The works collage is illustrative concept art, not
 * proof of completed client work (brief §22).
 *
 * FAQ: only the five approved QUESTIONS are production content. The answers
 * are BLOCKED pending owner approval — the accordion body renders a visibly
 * marked "pending" state, never invented answers (brief §15).
 */

export const MP_PAGE = {
  meta: {
    title: {
      ar: "الإنتاج الإعلامي والتصوير والمونتاج الاحترافي",
      en: "Media Production, Photography & Professional Editing",
    } as L<string>,
    description: {
      ar: "اكتشف خدمات الإنتاج الإعلامي في JANUS، من تطوير الأفكار وكتابة السيناريو إلى التصوير والمونتاج والموشن جرافيك والإعلانات التجارية، لإنتاج محتوى بصري احترافي.",
      en: "Discover JANUS media production services — from idea development and scriptwriting to shooting, editing, motion graphics and commercials — for professional visual content.",
    } as L<string>,
  },

  /* ------------------------------------------------------------ 1 HERO */
  hero: {
    crumbHub: { ar: "خدماتنا", en: "Our Services" } as L<string>,
    crumbHere: { ar: "الإنتاج الإعلامي", en: "Media Production" } as L<string>,
    titleLines: {
      ar: ["الإنتاج الإعلامي الاحترافي", "لصناعة محتوى بصري يُعزز علامتك."],
      en: ["Professional media production", "for visual content that empowers your brand."],
    } as L<string[]>,
    /** Approved accent phrase — rendered in the accent blue. */
    hl: { ar: "يُعزز علامتك.", en: "empowers your brand." } as L<string>,
    desc: {
      ar: "من الفكرة والسيناريو، إلى التصوير والمونتاج وما بعد الإنتاج، نحوِّل رؤيتك إلى محتوى مرئي احترافي يروي قصتك ويصل لجمهورك بوضوح وتأثير.",
      en: "From the idea and the script, to shooting, editing and post-production — we turn your vision into professional visual content that tells your story and reaches your audience with clarity and impact.",
    } as L<string>,
    ctaPrimary: { ar: "ابدأ إنتاج محتواك الآن", en: "Start producing your content now" } as L<string>,
    ctaSecondary: { ar: "شاهد أعمالنا", en: "See our work" } as L<string>,
  },

  /* --------------------------------------- 2 WHAT IS MEDIA PRODUCTION */
  concept: {
    heading: { ar: "ما هو الإنتاج الإعلامي؟", en: "What is media production?" } as L<string>,
    para: {
      ar: "هو عملية متكاملة لتحويل الأفكار إلى محتوى مرئي احترافي يقدم رسالتك بأسلوب إبداعي يجذب الجمهور، ويعزز حضور علامتك عبر مختلف المنصات الرقمية.",
      en: "It is an integrated process that turns ideas into professional visual content — delivering your message in a creative style that attracts the audience and strengthens your brand's presence across digital platforms.",
    } as L<string>,
    imgAlt: {
      ar: "رسم ثلاثي الأبعاد لمشغل فيديو زجاجي شفاف يعرض مشهدًا جبليًا مع زر تشغيل وصور مصغرة عائمة وشريط موجات وعدسة كاميرا",
      en: "3D illustration of a transparent glass video player showing a mountain scene with a play button, floating thumbnails, a waveform bar and a camera lens",
    } as L<string>,
    benefits: [
      { title: { ar: "قصة مؤثرة", en: "A moving story" } as L<string>, icon: "sparkles" },
      { title: { ar: "محتوى احترافي", en: "Professional content" } as L<string>, icon: "badge" },
      { title: { ar: "جودة سينمائية", en: "Cinematic quality" } as L<string>, icon: "film" },
      { title: { ar: "تأثير أكبر", en: "Greater impact" } as L<string>, icon: "trend" },
    ],
  },

  /* ----------------------------------------- 3 OUR PRODUCTION SERVICES */
  services: {
    heading: { ar: "خدماتنا في الإنتاج الإعلامي", en: "Our media production services" } as L<string>,
    sub: {
      ar: "حلول إنتاج متكاملة تغطي احتياجات العلامات التجارية.",
      en: "Integrated production solutions covering brands' needs.",
    } as L<string>,
    items: [
      {
        img: "/marketing/media-production/icons/svc-camera.png",
        w: 1149,
        h: 902,
        imgAlt: {
          ar: "رسم ثلاثي الأبعاد لكاميرا سينما زجاجية شفافة",
          en: "3D illustration of a transparent glass cinema camera",
        } as L<string>,
        title: { ar: "إنتاج الفيديو الاحترافي", en: "Professional video production" } as L<string>,
        desc: { ar: "تنفيذ فيديوهات احترافية لقصتك أو خدمتك.", en: "Producing professional videos for your story or service." } as L<string>,
      },
      {
        img: "/marketing/media-production/icons/svc-script.png",
        w: 924,
        h: 959,
        imgAlt: {
          ar: "رسم ثلاثي الأبعاد لسيناريو وقلم زجاجيين شفافين",
          en: "3D illustration of a transparent glass script and pen",
        } as L<string>,
        title: { ar: "كتابة السيناريو والفكرة الإبداعية", en: "Scriptwriting & the creative idea" } as L<string>,
        desc: { ar: "تطوير فكرة وسيناريو محكم يخدم أهدافك.", en: "Developing a tight idea and script that serve your goals." } as L<string>,
      },
      {
        img: "/marketing/media-production/icons/svc-megaphone.png",
        w: 1091,
        h: 920,
        imgAlt: {
          ar: "رسم ثلاثي الأبعاد لمكبر صوت إعلاني زجاجي شفاف",
          en: "3D illustration of a transparent glass advertising megaphone",
        } as L<string>,
        title: { ar: "الإعلانات التجارية", en: "Commercial advertising" } as L<string>,
        desc: { ar: "إنتاج إعلانات مرئية احترافية تعزز الوعي وتدعم المبيعات.", en: "Producing professional video ads that raise awareness and support sales." } as L<string>,
      },
      {
        img: "/marketing/media-production/icons/svc-motion.png",
        w: 923,
        h: 952,
        imgAlt: {
          ar: "رسم ثلاثي الأبعاد لعناصر موشن جرافيك زجاجية شفافة متحركة",
          en: "3D illustration of moving transparent glass motion-graphics elements",
        } as L<string>,
        title: { ar: "موشن جرافيك", en: "Motion graphics" } as L<string>,
        desc: { ar: "فيديوهات متحركة تطلق رسالتك ببساطة وإبداع.", en: "Animated videos that launch your message with simplicity and creativity." } as L<string>,
      },
      {
        img: "/marketing/media-production/icons/svc-edit.png",
        w: 883,
        h: 793,
        imgAlt: {
          ar: "رسم ثلاثي الأبعاد لشاشة مونتاج زجاجية شفافة بمؤقتات ومسارات",
          en: "3D illustration of a transparent glass editing screen with timers and tracks",
        } as L<string>,
        title: { ar: "المونتاج وما بعد الإنتاج", en: "Editing & post-production" } as L<string>,
        desc: { ar: "تحرير احترافي، تلوين، ومؤثرات بصرية مقنعة.", en: "Professional editing, color grading and convincing visual effects." } as L<string>,
      },
      {
        img: "/marketing/media-production/icons/svc-lens.png",
        w: 811,
        h: 1000,
        imgAlt: {
          ar: "رسم ثلاثي الأبعاد لعدسة كاميرا احترافية زجاجية شفافة",
          en: "3D illustration of a transparent glass professional camera lens",
        } as L<string>,
        title: { ar: "التصوير الاحترافي", en: "Professional photography" } as L<string>,
        desc: { ar: "تصوير منتجات، فعاليات، وهوية بصرية عالية الجودة.", en: "Product, event and visual-identity photography of the highest quality." } as L<string>,
      },
    ],
  },

  /* ------------------------------------------------- 4 OUR WORK SAMPLES */
  works: {
    heading: { ar: "نماذج من أعمالنا", en: "Samples of our work" } as L<string>,
    sub: {
      ar: "مجموعة مختارة من مشاريعنا في مجالات مختلفة.",
      en: "A selected collection of our projects across different fields.",
    } as L<string>,
    imgAlt: {
      ar: "كولاج إبداعي بأربع لقطات مائلة: متسلق جبال، وقارورة عطر، وسيارة رياضية، وبرج مدينة",
      en: "Creative collage of four tilted shots: a mountain hiker, a perfume bottle, a sports car and a city tower",
    } as L<string>,
    /** Visual-only concept chips — the brief ships no real gallery data,
     *  so they render as non-interactive design chips (never fake buttons). */
    filters: [
      { ar: "جميع الأعمال", en: "All work" } as L<string>,
      { ar: "إعلانات تجارية", en: "Commercials" } as L<string>,
      { ar: "تصوير منتجات", en: "Product photography" } as L<string>,
      { ar: "موشن جرافيك", en: "Motion graphics" } as L<string>,
      { ar: "فيديومات تعريفية", en: "Introductory videos" } as L<string>,
    ],
  },

  /* ------------------------------------------- 5 PRODUCTION CAPABILITIES */
  cap: {
    heading: { ar: "قدراتنا الإنتاجية", en: "Our production capabilities" } as L<string>,
    sub: {
      ar: "إمكانيات متكاملة لتقديم محتوى احترافي بمعايير عالية.",
      en: "Integrated capabilities for delivering professional content to a high standard.",
    } as L<string>,
    imgAlt: {
      ar: "رسم ثلاثي الأبعاد لاستوديو مونتاج زجاجي شفاف بشاشتين مزدوجتين ومكتب تلوين وسماعات وعدسة كاميرا",
      en: "3D illustration of a transparent glass editing studio with dual monitors, a grading desk, headphones and a camera lens",
    } as L<string>,
    chips: [
      { title: { ar: "تسليم بجودة عالية عالية", en: "High-quality delivery" } as L<string>, icon: "badge" },
      { title: { ar: "مونتاج وتلوين متقدم", en: "Advanced editing & grading" } as L<string>, icon: "sliders" },
      { title: { ar: "إنتاج متعدد الأنواع", en: "Multi-genre production" } as L<string>, icon: "layers" },
      { title: { ar: "استوديو تصوير مجهز", en: "Equipped shooting studio" } as L<string>, icon: "aperture" },
      { title: { ar: "معدات تصوير احترافية", en: "Professional shooting equipment" } as L<string>, icon: "camera" },
      { title: { ar: "فريق إبداعي متخصص", en: "Specialized creative team" } as L<string>, icon: "users" },
    ],
  },

  /* -------------------------------------------------- 6 WORKFLOW STAGES */
  how: {
    heading: { ar: "مراحل العمل", en: "Workflow stages" } as L<string>,
    sub: {
      ar: "من الفكرة إلى التسليم، بخطوات واضحة واحترافية.",
      en: "From idea to delivery, in clear, professional steps.",
    } as L<string>,
    stages: [
      { num: "01", title: { ar: "تطوير الفكرة والتصور الإبداعي", en: "Idea development & creative vision" } as L<string>, icon: "bulb" },
      { num: "02", title: { ar: "إعداد السيناريو والخطة", en: "Preparing the script & the plan" } as L<string>, icon: "file" },
      { num: "03", title: { ar: "التصوير والإنتاج", en: "Shooting & production" } as L<string>, icon: "video" },
      { num: "04", title: { ar: "المونتاج وما بعد الإنتاج", en: "Editing & post-production" } as L<string>, icon: "calendar" },
      { num: "05", title: { ar: "التسليم والدعم", en: "Delivery & support" } as L<string>, icon: "badgecheck" },
    ],
  },

  /* ------------------------------------ 7 WHEN DO YOU NEED IT */
  when: {
    heading: { ar: "متى تحتاج إلى الإنتاج الإعلامي؟", en: "When do you need media production?" } as L<string>,
    cases: [
      {
        img: "/marketing/media-production/fit/fit-binoculars.png",
        w: 1133,
        h: 926,
        imgAlt: { ar: "رسم ثلاثي الأبعاد لنظارة مقربة زجاجية شفافة", en: "3D illustration of a transparent glass pair of binoculars" } as L<string>,
        title: { ar: "التوسع في سوق جديد", en: "Expanding into a new market" } as L<string>,
      },
      {
        img: "/marketing/media-production/fit/fit-target.png",
        w: 1107,
        h: 1105,
        imgAlt: { ar: "رسم ثلاثي الأبعاد لهدف زجاجي شفاف", en: "3D illustration of a transparent glass target" } as L<string>,
        title: { ar: "تعزيز هوية علامتك", en: "Strengthening your brand identity" } as L<string>,
      },
      {
        img: "/marketing/media-production/fit/fit-cart.png",
        w: 1124,
        h: 1137,
        imgAlt: { ar: "رسم ثلاثي الأبعاد لعربة تسوق زجاجية شفافة", en: "3D illustration of a transparent glass shopping cart" } as L<string>,
        title: { ar: "دعم المبيعات والحملات", en: "Supporting sales & campaigns" } as L<string>,
      },
      {
        img: "/marketing/media-production/fit/fit-rocket.png",
        w: 712,
        h: 1204,
        imgAlt: { ar: "رسم ثلاثي الأبعاد لصاروخ زجاجي شفاف", en: "3D illustration of a transparent glass rocket" } as L<string>,
        title: { ar: "إطلاق منتج جديد", en: "Launching a new product" } as L<string>,
      },
    ],
  },

  /* --------------------------------------------- 8 WHY JANUS HERE */
  why: {
    heading: { ar: "لماذا JANUS في الإنتاج الإعلامي؟", en: "Why JANUS for media production?" } as L<string>,
    benefits: [
      {
        img: "/marketing/media-production/icons/why-eye.png",
        w: 1103,
        h: 735,
        imgAlt: { ar: "رسم ثلاثي الأبعاد لعين زجاجية شفافة", en: "3D illustration of a transparent glass eye" } as L<string>,
        title: { ar: "رؤية إبداعية مختلفة", en: "A different creative vision" } as L<string>,
      },
      {
        img: "/marketing/media-production/icons/why-people.png",
        w: 1088,
        h: 774,
        imgAlt: { ar: "رسم ثلاثي الأبعاد لمجموعة أشخاص زجاجيين شفافين", en: "3D illustration of a group of transparent glass people" } as L<string>,
        title: { ar: "فريق إنتاج متكامل", en: "A complete production team" } as L<string>,
      },
      {
        img: "/marketing/media-production/icons/why-gem.png",
        w: 968,
        h: 754,
        imgAlt: { ar: "رسم ثلاثي الأبعاد لجوهرة زجاجية شفافة", en: "3D illustration of a transparent glass gem" } as L<string>,
        title: { ar: "تأثير بصري احترافي", en: "Professional visual impact" } as L<string>,
      },
      {
        img: "/marketing/media-production/icons/why-gear.png",
        w: 794,
        h: 817,
        imgAlt: { ar: "رسم ثلاثي الأبعاد لترس زجاجي شفاف", en: "3D illustration of a transparent glass gear" } as L<string>,
        title: { ar: "جودة عالية في كل التفاصيل", en: "High quality in every detail" } as L<string>,
      },
    ],
  },

  /* --------------------------------------- 9 WHAT DOES YOUR BRAND GAIN */
  gains: {
    heading: { ar: "ماذا تضيف لعلامتك؟", en: "What does it add to your brand?" } as L<string>,
    imgAlt: {
      ar: "رسم ثلاثي الأبعاد لبكرة فيلم سينمائي زجاجية شفافة بشريط فيلم ملتف",
      en: "3D illustration of a transparent glass cinema film reel with a curling filmstrip",
    } as L<string>,
    items: [
      { num: "01", text: { ar: "محتوى بصري يعكس قيمة علامتك.", en: "Visual content that reflects your brand's value." } as L<string> },
      { num: "02", text: { ar: "زيادة التفاعل والوعي لدى جمهورك.", en: "Greater engagement and awareness among your audience." } as L<string> },
      { num: "03", text: { ar: "تعزيز الثقة والمصداقية في السوق.", en: "Strengthened trust and credibility in the market." } as L<string> },
      { num: "04", text: { ar: "دعم أهدافك التسويقية بفعالية أكبر.", en: "More effective support for your marketing goals." } as L<string> },
    ],
  },

  /* -------------------------------------------------------- 10 FAQ */
  faq: {
    heading: { ar: "الأسئلة الشائعة", en: "Frequently asked questions" } as L<string>,
    pendingLabel: { ar: "قيد الاعتماد", en: "Pending approval" } as L<string>,
    pendingNote: {
      ar: "سيتم نشر الإجابة المعتمدة هنا فور اعتمادها من فريق المحتوى.",
      en: "The approved answer will be published here as soon as the content team approves it.",
    } as L<string>,
    questions: [
      { q: { ar: "ما أنواع المحتوى الذي يمكن إنتاجه؟", en: "What types of content can be produced?" } as L<string> },
      { q: { ar: "كم يستغرق تنفيذ المشروع؟", en: "How long does a project take?" } as L<string> },
      { q: { ar: "هل تقدمون تصويرا في مواقع خارجية؟", en: "Do you offer on-location shooting?" } as L<string> },
      { q: { ar: "هل تشمل الخدمة كتابة السيناريو؟", en: "Does the service include scriptwriting?" } as L<string> },
      { q: { ar: "كيف يتم تسليم الملفات النهائية؟", en: "How are the final files delivered?" } as L<string> },
    ],
  },

  /* --------------------------------------------------- 11 FINAL CTA */
  cta: {
    heading: { ar: "حوِّل فكرتك إلى محتوى بصري مؤثر.", en: "Turn your idea into influential visual content." } as L<string>,
    desc: {
      ar: "نُنتج لك محتوى احترافي يروي قصتك، ويصل إلى جمهورك، ويعزز علامتك.",
      en: "We produce professional content that tells your story, reaches your audience and strengthens your brand.",
    } as L<string>,
    imgAlt: {
      ar: "رسم فني لرأس رخامي أبيض ودرع زجاجي أزرق بخلفية شفافة",
      en: "Artwork of a white marble head and a blue glass shield on a transparent background",
    } as L<string>,
    primary: { ar: "ابدأ مشروعك الآن", en: "Start your project now" } as L<string>,
  },
};
