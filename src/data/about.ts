import type { L } from "@/lib/i18n";

export const ABOUT_HUB = {
  heroTitle: { ar: "عن JANUS.", en: "About JANUS." } as L<string>,
  heroCopy: {
    ar: "شركة عالمية تعمل بين الاستراتيجية والإبداع والتقنية والتسويق — منظورانِ، واتجاهٌ واحد.",
    en: "A global company working across strategy, creativity, technology and marketing — two perspectives, one direction.",
  } as L<string>,
  intro: {
    ar: [
      "JANUS ليست وكالة تقليدية، وليست شركة برمجيات، وليست مكتب تصميم. نحن المكان الذي تلتقي فيه هذه العوالم حول هدف واحد: أن تنجح العلامات التجارية في العالم الرقمي بناءً ونموًّا.",
      "اسمنا من يانوس — الوجهين المتقابلين اللذين يرمزان للنظر إلى الماضي والمستقبل معًا. هذا هو مبدؤنا في العمل: ننظر إلى العمل من منظور أصحابه ومن منظور جمهوره، نرى الجانب التقني والجانب الإنساني، ونوازن بين طموح الرؤية وواقعية التنفيذ.",
    ],
    en: [
      "JANUS is not a traditional agency, nor a software house, nor a design studio. We are where those worlds meet around one goal: brands succeeding in the digital world — built and grown.",
      "Our name comes from Janus — the two opposing faces symbolizing looking at past and future at once. That is our working principle: we look at a business from its owners' perspective and its audience's, we see the technical side and the human side, and we balance the ambition of vision with the realism of execution.",
    ],
  },
  pillars: [
    {
      num: "01",
      title: { ar: "نبني", en: "We build" },
      desc: {
        ar: "المواقع والتطبيقات والأنظمة والهويات — الأصول الرقمية التي يقوم عليها كل شيء.",
        en: "Websites, apps, systems and identities — the digital assets everything stands on.",
      },
    },
    {
      num: "02",
      title: { ar: "نُنمّي", en: "We grow" },
      desc: {
        ar: "التسويق والاستراتيجية والمحتوى — ما يجعل هذه الأصول تتحرّك وتُثمر.",
        en: "Marketing, strategy and content — what sets those assets in motion and makes them bear fruit.",
      },
    },
    {
      num: "03",
      title: { ar: "ننظر مرتين", en: "We look twice" },
      desc: {
        ar: "كل قرار يُراجع من زاويتين قبل أن يتقدّم في اتجاه واحد.",
        en: "Every decision is reviewed from two angles before moving in one direction.",
      },
    },
  ],
} as const;

/* ============ /about/story — approved reference content ============ */

export const ABOUT_STORY = {
  heroKicker: { ar: "قصتنا", en: "OUR STORY" } as L<string>,
  heroTitle: { ar: "لكل شركة قصة.", en: "Every company has a story." } as L<string>,
  heroSub: {
    ar: "وراء كل اسم حكاية، ووراء حكايتنا رؤية تنظر في اتجاهين.",
    en: "Behind every name is a story — and behind ours is a vision that looks in two directions.",
  } as L<string>,
  heroImage: "/pages/story-hero.webp",
  heroAlt: {
    ar: "مشهد من الماضي إلى المستقبل: ذكريات وكاميرات قديمة تقود إلى بوابة مضيئة تكشف مدينة المستقبل",
    en: "A scene from past to future: memories and old cameras leading to a glowing gateway revealing a future city",
  } as L<string>,
  storyKicker: { ar: "الحكاية", en: "THE STORY" } as L<string>,
  storyTitle: { ar: "يانوس؛ الوجهان اللذان صنعا اسمًا.", en: "Janus; the two faces behind a name." } as L<string>,
  storyFigure: "/pages/story-figure.webp",
  storyFigureAlt: {
    ar: "يانوس ذو الوجهين ينظر إلى الماضي والمستقبل",
    en: "Two-faced Janus looking at past and future",
  } as L<string>,
  storyBody: {
    ar: [
      "من الحضارة الرومانية القديمة، استلهمنا شخصية يانوس (Janus)، الذي عُرف بوجهين متعاكسين؛ أحدهما ينظر إلى الماضي، والآخر يتطلع إلى المستقبل.",
      "ارتبط يانوس بالبوابات والبدايات والانتقال من مرحلة إلى أخرى. وكان وجهه المزدوج رمزًا لفكرة فريدة؛ أن تنظر إلى ما مضى لتفهمه، وتتطلع إلى ما هو قادم لتستعد له.",
    ],
    en: [
      "From ancient Roman civilization, we drew inspiration from Janus — known for two opposing faces: one looking back at the past, the other gazing toward the future.",
      "Janus was associated with gateways, beginnings, and the transition from one stage to another. His doubled face symbolized a unique idea: to look at what has passed in order to understand it, and to look toward what is coming in order to prepare for it.",
    ],
  },
  storyKeyline: {
    ar: "من هنا جاء اختيارنا لاسم JANUS.",
    en: "From here came our choice of the name JANUS.",
  } as L<string>,
  storyBody2: {
    ar: [
      "لم يكن الاسم مجرد اختيار مميز، بل تعبيرًا عن فلسفة نؤمن بها: أن الرؤية الحقيقية لا تتوقف عند الحاضر، بل تبدأ بفهم الماضي وتحليل تجاربه، وإدراك الحاضر وتحدياته، واستشراف المستقبل وفرصه.",
      "نريد أن ننظر إلى كل مشروع من أكثر من زاوية، ونفهم احتياجاته بعمق، ونجمع بين التكنولوجيا والتسويق والاستراتيجية والإبداع لنقدم حلولًا تساعد على بناء مستقبل أفضل.",
    ],
    en: [
      "The name was never just a distinctive choice — it is an expression of a philosophy we believe in: true vision does not stop at the present; it begins with understanding the past and analyzing its lessons, grasping the present and its challenges, and foreseeing the future and its opportunities.",
      "We want to look at every project from more than one angle, understand its needs in depth, and bring together technology, marketing, strategy and creativity to deliver solutions that help build a better future.",
    ],
  },
  philosophyKicker: { ar: "فلسفة JANUS", en: "JANUS PHILOSOPHY" } as L<string>,
  philosophyTitle: { ar: "ثلاثة أبعاد، رؤية واحدة.", en: "Three dimensions, one vision." } as L<string>,
  philosophySub: {
    ar: "كإله البوابات الذي يرى في اتجاهين، نعمل عبر الزمن بثلاثة أبعاد لا تنفصل.",
    en: "Like the god of gateways who sees in two directions, we work across time in three inseparable dimensions.",
  } as L<string>,
  dimensions: [
    {
      badge: "PAST",
      title: { ar: "الماضي", en: "The Past" } as L<string>,
      desc: {
        ar: "نحلل ما حدث، ونتعلم من التجارب، ونفهم العوامل التي صنعت الواقع.",
        en: "We analyze what happened, learn from experience, and understand the factors that shaped reality.",
      },
      image: "/pages/philosophy-past.webp",
      alt: { ar: "الماضي — PAST", en: "The Past" } as L<string>,
    },
    {
      badge: "PRESENT",
      title: { ar: "الحاضر", en: "The Present" } as L<string>,
      desc: {
        ar: "نقرأ الواقع، ونفهم المتغيرات والاحتياجات، ونتخذ قرارات مبنية على رؤية واضحة.",
        en: "We read the present, understand its changes and needs, and make decisions grounded in clear vision.",
      },
      image: "/pages/philosophy-present.webp",
      alt: { ar: "الحاضر — PRESENT", en: "The Present" } as L<string>,
    },
    {
      badge: "FUTURE",
      title: { ar: "المستقبل", en: "The Future" } as L<string>,
      desc: {
        ar: "نستشرف الاتجاهات والفرص، ونخطط لما هو قادم، ونحوّل الرؤى إلى واقع.",
        en: "We anticipate trends and opportunities, plan for what is coming, and turn vision into reality.",
      },
      image: "/pages/philosophy-future.webp",
      alt: { ar: "المستقبل — FUTURE", en: "The Future" } as L<string>,
    },
  ],
  closingLine: "JANUS — See Beyond. Think Ahead. Build Forward.",
  closingAr: "نرى أبعد، نفكر للمستقبل، ونبني ما هو قادم.",
} as const;

/* ============ /about/mission — approved reference content ============ */

export const ABOUT_MISSION = {
  heroKicker: { ar: "رسالتنا", en: "ABOUT JANUS" } as L<string>,
  heroTitle: { ar: "رسالتنا.", en: "Our Mission." } as L<string>,
  heroSub: {
    ar: "رؤية استراتيجية وتكنولوجيا وتسويق وإبداع — نحوّلها إلى قيمة حقيقية.",
    en: "Strategic vision, technology, marketing and creativity — turned into real value.",
  } as L<string>,
  heroImage: "/pages/mission-hero.webp",
  heroAlt: {
    ar: "تمثال يانوس ذو الوجهين تحت قوس حجري وهدف مضيء — رمز الرسالة",
    en: "Two-faced Janus statue under a stone arch with a glowing target — a symbol of the mission",
  } as L<string>,
  missionKicker: { ar: "رسالتنا", en: "OUR MISSION" } as L<string>,
  missionTitle: { ar: "رسالتنا في يانوس", en: "Our Mission at JANUS" } as L<string>,
  missionBody: {
    ar: "نساعد الشركات والعلامات التجارية على التطور والنمو من خلال الجمع بين الرؤية الاستراتيجية والتكنولوجيا والتسويق والإبداع، وتحويل احتياجاتها وتحدياتها إلى حلول متكاملة ذات قيمة حقيقية.",
    en: "At JANUS, we help businesses and brands evolve and grow by bringing together strategic vision, technology, marketing, and creativity—turning their needs and challenges into integrated solutions that deliver real value.",
  } as L<string>,
  illustration: "/pages/mission-illustration.webp",
  illustrationAlt: {
    ar: "رسم توضيحي لسهم نحو الهدف",
    en: "An illustration of an arrow toward the target",
  } as L<string>,
  pillarsKicker: { ar: "ركائز رسالتنا", en: "OUR MISSION PILLARS" } as L<string>,
  pillarsTitle: { ar: "ركائز رسالتنا", en: "Our Mission Pillars" } as L<string>,
  pillars: [
    {
      title: { ar: "شراكة حقيقية", en: "True Partnership" } as L<string>,
      desc: {
        ar: "نعمل معك كشريك استراتيجي في رحلة التطوير والنمو.",
        en: "We work with you as a strategic partner in the journey of development and growth.",
      },
    },
    {
      title: { ar: "نمو مستدام", en: "Sustainable Growth" } as L<string>,
      desc: {
        ar: "نحوّل الرؤية إلى نتائج ملموسة وقيمة طويلة الأمد.",
        en: "We turn vision into tangible results and lasting value.",
      },
    },
    {
      title: { ar: "حلول مبتكرة", en: "Innovative Solutions" } as L<string>,
      desc: {
        ar: "نبتكر أفكارًا وحلولًا تواكب التغيرات وتفتح فرصًا جديدة.",
        en: "We craft ideas and solutions that keep pace with change and open new opportunities.",
      },
    },
    {
      title: { ar: "حلول متكاملة", en: "Integrated Solutions" } as L<string>,
      desc: {
        ar: "نجمع بين الاستراتيجية والتكنولوجيا والتسويق والإبداع في منظومة واحدة.",
        en: "We bring strategy, technology, marketing and creativity together in one system.",
      },
    },
  ],
} as const;

/* ============ /about/goals — approved reference content ============ */

export const ABOUT_GOALS = {
  heroKicker: { ar: "أهدافنا", en: "OUR GOALS" } as L<string>,
  heroTitle: { ar: "أهدافنا.", en: "Our Goals." } as L<string>,
  heroSub: {
    ar: "نضع أهدافنا لتكون اتجاهًا واضحًا لما نسعى إلى بنائه؛ حلول ذات قيمة، وعلاقات تقوم على الثقة، ونمو يتطور باستمرار.",
    en: "We set our goals as a clear direction for what we strive to build: solutions of real value, relationships built on trust, and growth that keeps evolving.",
  } as L<string>,
  heroImage: "/pages/goals-hero.webp",
  heroAlt: {
    ar: "هدف رماية مضيء وسطح جبل يعلوه علم — رحلة نحو أهداف واضحة",
    en: "A glowing archery target and a mountain summit with a flag — a journey toward clear goals",
  } as L<string>,
  constellationLabel: { ar: "أهدافنا الخمسة المترابطة", en: "Our five interconnected goals" } as L<string>,
  goals: [
    {
      title: { ar: "بناء أعمال تترك قيمة", en: "Meaningful Work" } as L<string>,
      en: "Meaningful Work",
      desc: {
        ar: "نطمح إلى تقديم أعمال تجمع بين الجودة والابتكار والاهتمام بالتفاصيل، وتترك قيمة واضحة لدى من نخدمهم.",
        en: "We aspire to deliver work that combines quality, innovation and attention to detail — leaving clear value with those we serve.",
      },
    },
    {
      title: { ar: "شراكات تدوم", en: "Lasting Partnerships" } as L<string>,
      en: "Lasting Partnerships",
      desc: {
        ar: "نسعى إلى بناء علاقات قائمة على الثقة والشفافية والشراكة طويلة الأمد.",
        en: "We seek to build relationships founded on trust, transparency and long-term partnership.",
      },
    },
    {
      title: { ar: "حضور يتجاوز الحدود", en: "Global Reach, Arab Roots" } as L<string>,
      en: "Global Reach, Arab Roots",
      desc: {
        ar: "نتطلع إلى تقديم حلول بمعايير عالمية، تنطلق من فهم عميق للأسواق والثقافة العربية.",
        en: "We aim to deliver solutions of world-class standards, rooted in a deep understanding of Arab markets and culture.",
      },
    },
    {
      title: { ar: "تطور لا يتوقف", en: "Continuous Evolution" } as L<string>,
      en: "Continuous Evolution",
      desc: {
        ar: "نؤمن بأن التطور لا يتوقف؛ لذلك نسعى إلى التعلم ومواكبة التقنيات والاتجاهات المتغيرة.",
        en: "We believe growth never stops; we keep learning and keeping pace with changing technologies and trends.",
      },
    },
    {
      title: { ar: "فريق يصنع الفرق", en: "A Team That Makes a Difference" } as L<string>,
      en: "A Team That Makes a Difference",
      desc: {
        ar: "نطمح إلى بناء بيئة تجمع أصحاب المهارات والرؤى المختلفة، وتدفعهم للعمل بروح التعاون والمسؤولية.",
        en: "We aspire to build an environment that brings together people of different skills and visions, driving them to work in a spirit of collaboration and responsibility.",
      },
    },
  ],
  closing: { ar: "خمسة أهداف، اتجاه واحد.", en: "Five goals, one direction." } as L<string>,
} as const;
