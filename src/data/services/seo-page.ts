import type { L } from "@/lib/i18n";

/**
 * /services/seo — Task-46-FINAL content (recovered 2026-11-23).
 * Arabic copy is verbatim-approved from the master brief; English is the
 * approved translation layer. FAQ answers are responsible — no invented
 * promises. Do not rewrite approved copy.
 */

export const SEO_WHATSAPP = "https://wa.me/201127214631" as const;

export const SEO_PAGE = {
  meta: {
    title: { ar: "تحسين محركات البحث (SEO)", en: "Search Engine Optimization (SEO)" } as L<string>,
    description: {
      ar: "استراتيجية SEO متكاملة من جانوس تجمع بين التحسين التقني وتطوير المحتوى وتحليل الأداء؛ لتعزيز ظهور موقعك في نتائج البحث وجذب زيارات أكثر ارتباطًا بخدماتك.",
      en: "An integrated SEO strategy from JANUS combining technical optimization, content development and performance analysis — strengthening your visibility in search and attracting the visits that matter.",
    } as L<string>,
  },

  /* ---------------------------------------------------------- 1 — HERO */
  hero: {
    breadcrumb: { ar: "الرئيسية / الخدمات / تحسين محركات البحث", en: "Home / Services / SEO" } as L<string>,
    kicker: { ar: "خدمة تحسين محركات البحث — SEO", en: "SEO SERVICE" } as L<string>,
    title: {
      ar: "خلّي عملاءك يلاقوك وقت ما يبحثوا عن خدماتك.",
      en: "Let your customers find you the moment they search for your services.",
    } as L<string>,
    titleLines: {
      ar: ["خلّي عملاءك يلاقوك", "وقت ما يبحثوا عن خدماتك."],
      en: ["Let your customers find you", "the moment they search for your services."],
    } as L<string[]>,
    hl: { ar: "عملاءك", en: "find you" } as L<string>,
    desc: {
      ar: "في JANUS نساعدك على تعزيز ظهور موقعك في نتائج محركات البحث من خلال استراتيجية SEO متكاملة تجمع بين التحسين التقني، وتطوير المحتوى، وتحليل الأداء؛ للوصول إلى جمهورك المستهدف وزيادة فرص نمو أعمالك.",
      en: "At JANUS we help strengthen your website's visibility in search results through an integrated SEO strategy that combines technical optimization, content development and performance analysis — reaching your target audience and growing your business opportunities.",
    } as L<string>,
    ctaPrimary: { ar: "ابدأ تطوير ظهورك الرقمي.", en: "Start improving your digital visibility." } as L<string>,
    ctaSecondary: { ar: "اطلب استشارة.", en: "Request a consultation." } as L<string>,
    imgAlt: {
      ar: "مشهد SEO سينمائي: حاسوب محمول ولوحة تحليلات وكرة رقمية وعدسة مكبرة ومؤشرات نمو",
      en: "Cinematic SEO scene: laptop with analytics, digital globe, magnifier and growth indicators",
    } as L<string>,
  },

  /* ------------------------------------------- 2 — SERVICE DESCRIPTION */
  desc: {
    heading: { ar: "وصف الخدمة", en: "Service Description" } as L<string>,
    paragraphs: {
      ar: [
        "في JANUS لا نعمل فقط على تحسين ترتيب موقعك، بل نطوّر الطريقة التي يصل بها عملاؤك المحتملون إلى نشاطك التجاري.",
        "نقدم استراتيجية متكاملة لتحسين محركات البحث (SEO)، تبدأ بفهم طبيعة نشاطك وتحليل موقعك ودراسة المنافسين، ثم تحديد الكلمات المفتاحية المناسبة التي يبحث عنها جمهورك المستهدف.",
        "نعمل على تحسين البنية التقنية للموقع، وتطوير المحتوى وهيكلة الصفحات، وتعزيز تجربة المستخدم؛ بما يساعد على تحسين ظهور موقعك في نتائج البحث وجذب زيارات أكثر ارتباطًا بخدماتك.",
        "ولا يتوقف العمل عند الظهور فقط، بل نتابع أداء الموقع ونحلل البيانات ونحدد فرص التطوير؛ بهدف تحويل الزيارات إلى استفسارات وعملاء، وبناء حضور رقمي قابل للنمو على المدى الطويل.",
      ],
      en: [
        "At JANUS we do not merely work on improving your website's ranking — we develop the way your potential customers reach your business.",
        "We deliver an integrated search engine optimization strategy that starts with understanding your business, analyzing your website and studying competitors, then defining the right keywords your target audience actually searches for.",
        "We improve your site's technical foundation, develop its content and page structure, and strengthen the user experience — helping your site rank better in search results and attract visits more closely related to your services.",
        "And the work does not stop at visibility: we monitor performance, analyze data and identify development opportunities — turning visits into enquiries and customers, and building a digital presence that can grow long-term.",
      ],
    } as L<string[]>,
    imgAlt: {
      ar: "أخصائي تحسين محركات بحث يعمل وسط شاشات تحليلات ولوحات كلمات مفتاحية",
      en: "An SEO specialist at work surrounded by analytics screens and keyword panels",
    } as L<string>,
  },

  /* -------------------------------------------------- 3 — WHAT WE OFFER */
  provides: {
    heading: { ar: "ماذا نقدم في خدمة SEO؟", en: "What We Offer in Our SEO Service" } as L<string>,
    desc: {
      ar: "مجموعة متكاملة من الخدمات التي نعمل من خلالها على تحسين ظهور موقعك وجذب الزيارات المناسبة وتحقيق نتائج مستدامة لنشاطك.",
      en: "A complete set of services we use to improve your website's visibility, attract the right visits and achieve sustainable results for your business.",
    } as L<string>,
    cards: [
      {
        title: { ar: "تحليل الموقع والكلمات المفتاحية", en: "Website & Keyword Analysis" } as L<string>,
        desc: {
          ar: "نفهم نشاطك ونحلل موقعك ومنافسيك، ونحدد الكلمات المفتاحية الأكثر تأثيرًا للوصول إلى جمهورك المستهدف.",
          en: "We understand your business, analyze your website and competitors, and identify the most impactful keywords for reaching your target audience.",
        } as L<string>,
        img: "/services/seo/provides/analysis.webp",
        alt: { ar: "لوحة تحليل وعدسة فوق نتائج البحث", en: "Analytics panel and magnifier over search results" } as L<string>,
      },
      {
        title: { ar: "تحسين الموقع تقنيًا", en: "Technical Website Optimization" } as L<string>,
        desc: {
          ar: "نعمل على تحسين سرعة الموقع وبنيته التقنية وأدائه، ومعالجة المشكلات التي تؤثر على ظهوره وتجربة المستخدم.",
          en: "We improve your site's speed, technical structure and performance, and resolve the issues that affect its visibility and user experience.",
        } as L<string>,
        img: "/services/seo/provides/technical.webp",
        alt: { ar: "بنية تقنية وتروس إعدادات مع مؤشر سرعة", en: "Technical structure with gears and a speed gauge" } as L<string>,
      },
      {
        title: { ar: "تحسين المحتوى والصفحات", en: "Content & Page Optimization" } as L<string>,
        desc: {
          ar: "نطور محتوى الصفحات وعناوينها ووصفها وهيكلها، ونحسن الروابط الداخلية بما يتوافق مع نية البحث.",
          en: "We develop page content, titles, descriptions and structure, and improve internal links to align with search intent.",
        } as L<string>,
        img: "/services/seo/provides/content.webp",
        alt: { ar: "صفحات محتوى بعناوين وكتل هيكلة", en: "Content pages with headings and layout blocks" } as L<string>,
      },
      {
        title: { ar: "متابعة الأداء والتطوير", en: "Performance Follow-up & Development" } as L<string>,
        desc: {
          ar: "نراقب نتائج الظهور والزيارات وأداء الكلمات المفتاحية، ونحدد فرص التحسين المستمر.",
          en: "We monitor visibility, visits and keyword performance, and identify opportunities for continuous improvement.",
        } as L<string>,
        img: "/services/seo/provides/growth.webp",
        alt: { ar: "مؤشرات نمو صاعدة بأسهم مضيئة", en: "Rising growth indicators with glowing arrows" } as L<string>,
      },
    ],
  },

  /* ----------------------------------------------------- 4 — SEO AREAS */
  fields: {
    heading: { ar: "مجالات تحسين محركات البحث", en: "SEO Optimization Areas" } as L<string>,
    desc: {
      ar: "نعمل على جميع جوانب SEO لضمان ظهور أقوى ومستدام لموقعك في نتائج البحث.",
      en: "We work on every aspect of SEO to ensure a stronger, sustainable presence for your website in search results.",
    } as L<string>,
    introAlt: {
      ar: "منظومة أدوات SEO متكاملة حول لوحة مركزية",
      en: "A complete set of SEO tools around a central panel",
    } as L<string>,
    areas: [
      {
        term: "Technical SEO",
        title: { ar: "التحسين التقني", en: "Technical SEO" } as L<string>,
        desc: {
          ar: "تحسين البنية التقنية للموقع وسرعته وقابلية الزحف والفهرسة وتجربة الاستخدام.",
          en: "Improving the site's technical structure, speed, crawlability, indexing and usability.",
        } as L<string>,
        img: "/services/seo/seo-fields/technical.webp",
      },
      {
        term: "On-Page SEO",
        title: { ar: "تحسين الصفحات الداخلية", en: "On-Page SEO" } as L<string>,
        desc: {
          ar: "تحسين العناوين والوصف وهيكلة الصفحات والمحتوى والروابط الداخلية.",
          en: "Optimizing titles, descriptions, page structure, content and internal links.",
        } as L<string>,
        img: "/services/seo/seo-fields/on-page.webp",
      },
      {
        term: "Content SEO",
        title: { ar: "تحسين المحتوى", en: "Content SEO" } as L<string>,
        desc: {
          ar: "تطوير محتوى مفيد ومنظم ومتوافق مع نية البحث واحتياجات الجمهور.",
          en: "Developing useful, well-organized content aligned with search intent and audience needs.",
        } as L<string>,
        img: "/services/seo/seo-fields/content.webp",
      },
      {
        term: "Local SEO",
        title: { ar: "تحسين الظهور المحلي", en: "Local SEO" } as L<string>,
        desc: {
          ar: "تحسين ظهور النشاط التجاري في عمليات البحث المحلية وخرائط البحث، وتطوير بيانات النشاط التجاري والتقييمات والمعلومات المحلية.",
          en: "Improving your business's presence in local searches and search maps, and developing business data, reviews and local information.",
        } as L<string>,
        img: "/services/seo/seo-fields/local.webp",
      },
      {
        term: "Off-Page SEO",
        title: { ar: "تحسين عوامل الظهور الخارجية", en: "Off-Page SEO" } as L<string>,
        desc: {
          ar: "بناء حضور رقمي موثوق خارج الموقع عبر الروابط الطبيعية والإشارات للعلامة التجارية والعلاقات الرقمية والمحتوى الخارجي.",
          en: "Building trusted digital presence beyond your website through natural links, brand signals, digital relationships and external content.",
        } as L<string>,
        img: "/services/seo/seo-fields/off-page.webp",
      },
    ],
  },

  /* ---------------------------------------------------- 5 — METHODOLOGY */
  method: {
    heading: { ar: "كيف نعمل على تطوير موقعك؟", en: "How We Improve Your Website" } as L<string>,
    desc: {
      ar: "نتبع منهجية متكاملة تجمع بين التحليل، والتخطيط، والتنفيذ، والقياس لنحقق أفضل النتائج ونضمن نموًا مستدامًا لعلامتك الرقمية.",
      en: "We follow an integrated methodology combining analysis, planning, execution and measurement to achieve the best results and sustainable growth for your digital brand.",
    } as L<string>,
    centreWord: "SEO",
    stages: [
      {
        title: { ar: "تحليل الوضع الحالي", en: "Current-State Analysis" } as L<string>,
        desc: { ar: "دراسة أداء الموقع وتحديد نقاط القوة والمشكلات وفرص التحسين.", en: "Studying site performance and identifying strengths, issues and improvement opportunities." } as L<string>,
      },
      {
        title: { ar: "دراسة الجمهور والمنافسين", en: "Audience & Competitor Study" } as L<string>,
        desc: { ar: "فهم الجمهور المستهدف والمنافسين والكلمات المفتاحية ونية البحث.", en: "Understanding the target audience, competitors, keywords and search intent." } as L<string>,
      },
      {
        title: { ar: "إعداد الاستراتيجية", en: "Strategy Preparation" } as L<string>,
        desc: { ar: "وضع خطة التحسين وتحديد الأولويات والأهداف.", en: "Building the improvement plan and defining priorities and goals." } as L<string>,
      },
      {
        title: { ar: "تنفيذ التحسينات", en: "Implementing Improvements" } as L<string>,
        desc: { ar: "تطوير الجوانب التقنية وتحسين المحتوى والصفحات.", en: "Developing the technical aspects and improving content and pages." } as L<string>,
      },
      {
        title: { ar: "قياس النتائج", en: "Measuring Results" } as L<string>,
        desc: { ar: "متابعة الأداء ومؤشرات الظهور والزيارات والكلمات المفتاحية.", en: "Monitoring performance, visibility, visits and keyword indicators." } as L<string>,
      },
      {
        title: { ar: "التطوير المستمر", en: "Continuous Development" } as L<string>,
        desc: { ar: "تحليل النتائج وتحديد فرص جديدة وتحديث الاستراتيجية باستمرار.", en: "Analyzing results, identifying new opportunities and continuously updating the strategy." } as L<string>,
      },
    ],
  },

  /* ---------------------------------------------------- 6 — PERFORMANCE */
  perf: {
    heading: { ar: "كيف نتابع أداء موقعك؟", en: "How We Monitor Your Website Performance" } as L<string>,
    desc: {
      ar: "نراقب أداء موقعك بشكل مستمر عبر مؤشرات دقيقة، ونحلل النتائج لنحدد فرص التحسين ونضمن نموًا مستدامًا في الظهور والزيارات.",
      en: "We continuously monitor your website through precise indicators, analyze results to identify improvement opportunities and ensure sustainable growth in visibility and visits.",
    } as L<string>,
    laptopLabel: { ar: "لوحة متابعة أداء موقعك", en: "Your website performance dashboard" } as L<string>,
    laptopBrand: { ar: "جانوس › تحليلات", en: "JANUS › Analytics" } as L<string>,
    disclaimer: {
      ar: "بيانات الواجهة توضيحية فقط ولا تمثل نتائج فعلية.",
      en: "Interface data is illustrative only and does not represent actual results.",
    } as L<string>,
    cards: [
      {
        title: { ar: "تحليل الظهور", en: "Search Visibility" } as L<string>,
        desc: { ar: "مراقبة ترتيب موقعك في نتائج البحث، وفهم تطور ظهوره أمام الجمهور المستهدف.", en: "Monitoring your site's ranking in search results and understanding how its visibility evolves before your target audience." } as L<string>,
        img: "/services/seo/performance/visibility.webp",
      },
      {
        title: { ar: "متابعة الكلمات المفتاحية", en: "Keyword Tracking" } as L<string>,
        desc: { ar: "تحليل أداء الكلمات المستهدفة ومدى تطور ترتيبها في نتائج البحث.", en: "Analyzing the performance of targeted keywords and how their rankings evolve in search results." } as L<string>,
        img: "/services/seo/performance/keywords.webp",
      },
      {
        title: { ar: "قياس الزيارات العضوية", en: "Organic Traffic" } as L<string>,
        desc: { ar: "تحليل حجم الزيارات وجودتها ومصادرها وسلوك المستخدمين داخل الموقع.", en: "Analyzing visit volume, quality, sources and user behaviour inside the website." } as L<string>,
        img: "/services/seo/performance/visits.webp",
      },
      {
        title: { ar: "تقييم أداء الصفحات", en: "Page Performance" } as L<string>,
        desc: { ar: "مراجعة سرعة الصفحات وتجربة المستخدم وكفاءة المحتوى.", en: "Reviewing page speed, user experience and content efficiency." } as L<string>,
        img: "/services/seo/performance/pages.webp",
      },
      {
        title: { ar: "تحديد فرص التحسين", en: "Optimization Opportunities" } as L<string>,
        desc: { ar: "استخراج التوصيات العملية لرفع الأداء وتحقيق نتائج أفضل.", en: "Extracting practical recommendations to raise performance and achieve better results." } as L<string>,
        img: "/services/seo/performance/opportunities.webp",
      },
    ],
  },

  /* ------------------------------------------------------- 7 — WHY JANUS */
  why: {
    heading: { ar: "لماذا تختار جانوس؟", en: "Why Choose JANUS?" } as L<string>,
    desc: {
      ar: "لأننا نقدم حلولًا متكاملة تجمع بين الاستراتيجية، والإبداع، والأداء القابل للقياس لنمو علامتك في العالم الرقمي.",
      en: "Because we deliver integrated solutions combining strategy, creativity and measurable performance for your brand's growth in the digital world.",
    } as L<string>,
    values: [
      { title: { ar: "استراتيجية دقيقة", en: "Precise Strategy" } as L<string>, desc: { ar: "فهم عميق لأهدافك وتحويلها إلى خطة عمل واضحة وفعالة.", en: "A deep understanding of your goals turned into a clear, effective plan of action." } as L<string> },
      { title: { ar: "فريق متخصص", en: "Specialized Team" } as L<string>, desc: { ar: "خبرات متنوعة في التسويق الرقمي والمحتوى والإنتاج الإعلامي.", en: "Diverse expertise in digital marketing, content and media production." } as L<string> },
      { title: { ar: "جودة واحترافية", en: "Quality & Professionalism" } as L<string>, desc: { ar: "معايير عالية في التنفيذ واهتمام بأدق التفاصيل.", en: "High execution standards with attention to the finest details." } as L<string> },
      { title: { ar: "نتائج قابلة للقياس", en: "Measurable Results" } as L<string>, desc: { ar: "نحول الجهود إلى أرقام ومؤشرات واضحة لقياس العائد الحقيقي.", en: "We turn effort into clear numbers and indicators to measure real returns." } as L<string> },
      { title: { ar: "حلول متكاملة", en: "Integrated Solutions" } as L<string>, desc: { ar: "استراتيجية ومحتوى وتصميم وتنفيذ تحت سقف واحد.", en: "Strategy, content, design and execution under one roof." } as L<string> },
      { title: { ar: "تطوير مستمر", en: "Continuous Development" } as L<string>, desc: { ar: "تحسين دائم للأداء ومواكبة أحدث تحديثات السوق والمنصات.", en: "Constant performance improvement, keeping pace with the latest market and platform updates." } as L<string> },
    ],
  },

  /* --------------------------------------------- 8 — BEYOND VISIBILITY */
  beyond: {
    heading: { ar: "الظهور في البحث هو البداية، وليس النهاية.", en: "Search visibility is the beginning, not the end." } as L<string>,
    desc: {
      ar: "هدفنا لا يقتصر على رفع ترتيب موقعك فقط، بل على جذب زيارات ذات قيمة، وتقديم تجربة مميزة للمستخدم، وتحويل هذا الاهتمام إلى فرص حقيقية لنمو أعمالك.",
      en: "Our goal is not only to raise your site's ranking, but to attract valuable visits, deliver a distinctive user experience and turn that attention into real growth opportunities for your business.",
    } as L<string>,
    serpBrand: { ar: "جانوس › خدمات تحسين محركات البحث", en: "JANUS › SEO Services" } as L<string>,
    serpQuery: { ar: "شريك SEO لاحتياج نشاطك…", en: "SEO partner for your business needs…" } as L<string>,
    serpResultTitle: { ar: "JANUS — استراتيجية SEO متكاملة لنمو ظهورك", en: "JANUS — An integrated SEO strategy for your visibility growth" } as L<string>,
    serpResultUrl: { ar: "janus › services › seo", en: "janus › services › seo" } as L<string>,
    stages: [
      { title: { ar: "نتائج البحث", en: "Search Results" } as L<string>, desc: { ar: "العثور على نشاطك من خلال البحث.", en: "Finding your business through search." } as L<string> },
      { title: { ar: "زيارة الموقع", en: "Website Visit" } as L<string>, desc: { ar: "الوصول إلى صفحة تقدم تجربة واضحة وسهلة.", en: "Landing on a page that offers a clear, easy experience." } as L<string> },
      { title: { ar: "التفاعل مع المحتوى", en: "Content Engagement" } as L<string>, desc: { ar: "استكشاف الخدمات والتفاعل مع المحتوى.", en: "Exploring services and engaging with the content." } as L<string> },
      { title: { ar: "فرصة التواصل", en: "Conversion Opportunity" } as L<string>, desc: { ar: "تحويل الزيارة إلى استفسار أو فرصة تواصل.", en: "Turning the visit into an enquiry or a contact opportunity." } as L<string> },
    ],
    imgAlt: { ar: "مكتب احترافي بحاسوب محمول يعرض نتائج بحث", en: "A professional office with a laptop showing search results" } as L<string>,
  },

  /* -------------------------------------------------------------- 9 — FAQ */
  faq: {
    heading: { ar: "أسئلة شائعة حول تحسين محركات البحث", en: "Frequently Asked Questions About SEO" } as L<string>,
    desc: {
      ar: "إجابات لأهم الأسئلة التي تساعدك على فهم الخدمة وطريقة عملنا والنتائج المتوقعة.",
      en: "Answers to the key questions that help you understand the service, the way we work and expected results.",
    } as L<string>,
    items: [
      {
        q: { ar: "ما هي مدة ظهور النتائج في جوجل؟", en: "How long does it take to see results on Google?" } as L<string>,
        a: { ar: "تختلف مدة ظهور النتائج حسب حالة الموقع والمنافسة والكلمات المستهدفة وحجم التحسينات المطلوبة. SEO عملية تراكمية تحتاج إلى متابعة وتحسين مستمر.", en: "The time to see results varies with the website's condition, competition, targeted keywords and the scope of improvements required. SEO is a cumulative process that needs ongoing follow-up and continuous improvement." } as L<string>,
      },
      {
        q: { ar: "هل يمكن ضمان الوصول إلى الصفحة الأولى؟", en: "Can first-page ranking be guaranteed?" } as L<string>,
        a: { ar: "لا يمكن ضمان ترتيب محدد في نتائج محركات البحث؛ لأن الترتيب يتأثر بعوامل متعددة وتحديثات مستمرة. نعمل على تحسين عوامل الظهور وفق أفضل الممارسات.", en: "A specific ranking in search results cannot be guaranteed, since rankings are affected by many factors and constant updates. We work on improving visibility factors according to best practices." } as L<string>,
      },
      {
        q: { ar: "ما الفرق بين SEO والإعلانات المدفوعة؟", en: "What is the difference between SEO and paid ads?" } as L<string>,
        a: { ar: "SEO يركز على تحسين الظهور العضوي في نتائج البحث، بينما الإعلانات المدفوعة توفر ظهورًا إعلانيًا مقابل ميزانية. ويمكن استخدامهما معًا وفق أهداف النشاط.", en: "SEO focuses on improving organic visibility in search results, while paid advertising provides ad-based visibility for a budget. Both can be used together depending on the business's goals." } as L<string>,
      },
      {
        q: { ar: "هل تناسب الخدمة جميع أنواع المواقع؟", en: "Does the service suit all types of websites?" } as L<string>,
        a: { ar: "يمكن تطبيق استراتيجيات SEO على أنواع متعددة من المواقع، لكن الخطة تختلف حسب طبيعة النشاط والمحتوى والجمهور المستهدف وحالة الموقع التقنية.", en: "SEO strategies can be applied to many types of websites, but the plan differs according to the nature of the business, its content, target audience and the site's technical condition." } as L<string>,
      },
    ],
  },

  /* --------------------------------------------------------- 10 — CTA */
  cta: {
    heading: { ar: "ابدأ تطوير ظهور نشاطك التجاري.", en: "Start improving your business's visibility." } as L<string>,
    desc: {
      ar: "دعنا نساعدك على بناء استراتيجية SEO تناسب أهداف نشاطك وتمنح موقعك فرصة أفضل للوصول إلى جمهورك.",
      en: "Let us help you build an SEO strategy that fits your business goals and gives your website a better chance of reaching your audience.",
    } as L<string>,
    primary: { ar: "تواصل معنا", en: "Contact Us" } as L<string>,
    secondary: { ar: "اطّلع على الباقات", en: "Explore Packages" } as L<string>,
  },
} as const;

export type SeoPageData = typeof SEO_PAGE;
