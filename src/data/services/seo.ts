import type { ServiceContent } from "./types";

export const seo: ServiceContent = {
  slug: "seo",
  num: "02",
  kind: "build",
  visual: "seo",
  name: { ar: "تحسين محركات البحث", en: "SEO" },
  shortName: { ar: "تحسين محركات البحث", en: "SEO" },
  tagline: {
    ar: "ظهورٌ في البحث يُبنى على أساس تقني ومحتوى نافع وتحسين مستدام.",
    en: "Search visibility built on technical foundations, useful content and sustainable optimization.",
  },
  heroTitle: {
    ar: "الظهور الذي يُبنى ببطءٍ، ويبقى طويلًا.",
    en: "Visibility that is built slowly, and lasts long.",
  },
  intro: {
    ar: [
      "تحسين محركات البحث ليس حيلةً تقنية تُشترى مرة واحدة؛ إنه انضباط طويل الأمد في بنية موقعك ومحتواه وتجربة مستخدميه. في JANUS نتعامل مع الـ SEO كجزء من هندسة العمل الرقمي، لا كخدمة منفصلة تُلصق من الخارج.",
      "لا نَعِد بالمركز الأول على Google — لا يملك أحد هذا الوعد بصدق. ما نفعله هو بناء أساس تقني سليم، ومحتوى يستحق القراءة والظهور، وقياس واضح للتقدّم عبر الزمن. هذه هي الطريقة التي تدوم.",
    ],
    en: [
      "Search engine optimization is not a one-time technical trick; it is a long discipline of structure, content and user experience. At JANUS we treat SEO as part of the engineering of your digital presence — not a separate service glued on from the outside.",
      "We do not promise first place on Google — nobody honestly can. What we do is build a sound technical foundation, content that deserves to be read and found, and clear measurement of progress over time. That is the approach that lasts.",
    ],
  },
  provides: {
    ar: [
      { title: "تدقيق تقني شامل", desc: "فحص كامل للموقع: سرعة، فهرسة، بنية، روابط، وبيانات منظّمة — مع خطة إصلاح مرتّبة بالأولوية." },
      { title: "تحسين الصفحات", desc: "عناوين وأوصاف وهيكل عناوين محتوى يخدم القارئ أولًا ومحرك البحث ثانيًا." },
      { title: "استراتيجية المحتوى", desc: "خريطة مواضيع مبنية على ما يبحث به جمهورك فعلًا، لا على ما نظنّ أنه يبحث به." },
      { title: "SEO المحلي", desc: "ظهورك في نتائج منطقتك وخرائطها — أساسي للخدمات والأنشطة المحلية." },
      { title: "SEO المتاجر الإلكترونية", desc: "تحسين صفحات المنتجات والتصنيفات وهيكلة الشراء في المتاجر." },
      { title: "التقارير والقياس", desc: "تقارير دورية تفهمها: ماذا تحرّك، وماذا يعني، وماذا نفعل تاليًا." },
    ],
    en: [
      { title: "Full technical audit", desc: "A complete site review — speed, indexing, structure, links and structured data — with a prioritized fix plan." },
      { title: "On-page optimization", desc: "Titles, descriptions and heading structure that serve the reader first and the search engine second." },
      { title: "Content strategy", desc: "A topic map built on what your audience actually searches for — not what we assume they do." },
      { title: "Local SEO", desc: "Your presence in local results and maps — essential for services and local businesses." },
      { title: "E-commerce SEO", desc: "Optimization of product pages, categories and the purchase structure of online stores." },
      { title: "Reporting & measurement", desc: "Regular reports you can actually understand: what moved, what it means, and what we do next." },
    ],
  },
  capabilities: {
    ar: [
      "تدقّق فني كامل",
      "تحليل الكلمات المفتاحية",
      "خرائط المواقع وrobots.txt",
      "البيانات المنظّمة (Schema)",
      "تحسين Core Web Vitals",
      "تحليل المنافسين",
      "SEO المحلي",
      "SEO المتاجر",
      "قياس GA4 وSearch Console",
      "خطط محتوى بحثية",
    ],
    en: [
      "Full technical audits",
      "Keyword research",
      "Sitemaps & robots.txt",
      "Structured data (Schema)",
      "Core Web Vitals optimization",
      "Competitor analysis",
      "Local SEO",
      "E-commerce SEO",
      "GA4 & Search Console",
      "Search-driven content plans",
    ],
  },
  useCases: {
    ar: [
      { title: "موقع جديد لم يُفهرس بعد", desc: "تأسيس صحيح من البداية: بنية، فهرسة، وبيانات منظّمة تجعل البداية أسرع." },
      { title: "تراجع في الزيارات", desc: "تشخيص هادئ لأسباب التراجع قبل أي حل — أحيانًا المشكلة تقنيّة وأحيانًا محتوى." },
      { title: "التوسّع في سوق جديد", desc: "فهم سلوك البحث في السوق المستهدف، بلغته وكلماته الخاصة." },
      { title: "محتوى كثير بلا زيارات", desc: "إعادة توجيه المحتوى نحو ما يُبحث فعلًا، مع تحسين ما يستحق الإنقاذ." },
    ],
    en: [
      { title: "A new site that is not indexed yet", desc: "A correct start from day one: structure, indexing and structured data that make the beginning faster." },
      { title: "A decline in traffic", desc: "A calm diagnosis of the cause before any fix — sometimes technical, sometimes content." },
      { title: "Expansion into a new market", desc: "Understanding search behaviour in the target market, in its own language and keywords." },
      { title: "Plenty of content, no traffic", desc: "Redirecting content toward what is actually searched, and improving what deserves rescue." },
    ],
  },
  process: {
    ar: [
      { title: "نُشخّص", desc: "تدقيق تقني وتحليل ظروف حالية — لا توصيات عامة بل نتائج خاصة بموقعك." },
      { title: "نُخطّط", desc: "أولويات مبنية على الأثر والجهد: ماذا نُصلح أولًا ولماذا." },
      { title: "نُنفّذ", desc: "إصلاحات تقنية وتحسينات صفحات، بتنسيق وثيق مع فريقك أو من طرفنا بالكامل." },
      { title: "نبني المحتوى", desc: "محتوى يستحق الترتيب لأنه يستحق القراءة — بلغة جمهورك." },
      { title: "نقيس ونُحسّن", desc: "دورة مستمرة: قياس، تعلّم، تعديل. الـ SEO ماراثون نُدير إيقاعه بذكاء." },
    ],
    en: [
      { title: "Diagnose", desc: "A technical audit and analysis of the current situation — specific findings for your site, not generic advice." },
      { title: "Plan", desc: "Priorities based on impact and effort: what we fix first, and why." },
      { title: "Implement", desc: "Technical fixes and page optimization, in close coordination with your team or fully on our side." },
      { title: "Build content", desc: "Content that deserves its ranking because it deserves to be read — in your audience's language." },
      { title: "Measure & improve", desc: "A continuous cycle: measure, learn, adjust. SEO is a marathon, and we pace it intelligently." },
    ],
  },
  tech: {
    ar: ["Google Search Console", "GA4", "Lighthouse", "Screaming Frog", "Ahrefs / Semrush", "Schema.org"],
    en: ["Google Search Console", "GA4", "Lighthouse", "Screaming Frog", "Ahrefs / Semrush", "Schema.org"],
  },
  benefits: {
    ar: [
      { title: "زيارات تُبنى وتتراكم", desc: "خلاف الإعلانات، الجهد في البحث يتراكم — ما تبنيه هذا الشهر يخدمك بعده بسنين." },
      { title: "ثقة أعلى بتكلفة أدنى", desc: "الظهور الطبيعي يحمل ثقة لا تُشترى بإعلان، وبمرور الوقت بتكلفة أقل للزيارة." },
      { title: "فهم أعمق لجمهورك", desc: "بيانات البحث تخبرك بلغة عملائك واحتياجاتهم — معلومات تخدم كل نشاطك التسويقي." },
      { title: "قرارات مبنية على بيانات", desc: "تقارير دورية واضحة تحوّل الـ SEO من صندوق أسود إلى أداة قرار." },
    ],
    en: [
      { title: "Traffic that compounds", desc: "Unlike advertising, search effort accumulates — what you build this month serves you for years." },
      { title: "Higher trust, lower cost", desc: "Organic presence carries trust that ads cannot buy, and over time a lower cost per visit." },
      { title: "Deeper audience insight", desc: "Search data reveals your customers' language and needs — insight that serves all your marketing." },
      { title: "Decisions driven by data", desc: "Clear, regular reporting turns SEO from a black box into a decision tool." },
    ],
  },
  faq: {
    ar: [
      { q: "متى تظهر نتائج الـ SEO؟", a: "بصدق: التحسينات التقنية قد تُثمر خلال أسابيع، أما بناء الترتيب التنافسي فيستغرق أشهرًا. أي جهة تعدك بنتائج فورية في البحث تبيعك وهمًا، ونحن لا نبيع الأوهام." },
      { q: "هل تضمنون المركز الأول؟", a: "لا. لا أحد يملك هذا الضمان لأن ترتيب البحث قرار تتخذه المحركات وفق عشرات العوامل. ما نضمنه منهجية عمل واضحة، وتقدّم قابلًا للقياس، وشفافية كاملة في التقارير." },
      { q: "هل يتعارض الـ SEO مع إعلاناتي؟", a: "بالعكس؛ الاثنان يتكاملان. الإعلانات تمنحك بيانات سريعة عن الكلمات المصداقية، والـ SEO يبني عليها حضورًا دائمًا بتكلفة متناقصة." },
      { q: "ماذا تحتاجون من فريقنا؟", a: "وصول إلى الموقع وأدوات القياس، وجهة اتصال للموافقات، ومشاركتنا بما تعرفونه عن عملائكم. الباقي علينا." },
      { q: "هل تعملون على المواقع العربية؟", a: "نعم، وهو أحد اختصاصاتنا. نُحسّن المحتوى العربي بفهم حقيقي لسلوك البحث بالعربية، مع مراعاة خصوصية الصياغة والبنية." },
    ],
    en: [
      { q: "When will SEO results appear?", a: "Honestly: technical fixes can bear fruit within weeks, while building competitive rankings takes months. Anyone promising instant search results is selling an illusion — and we do not sell illusions." },
      { q: "Do you guarantee first position?", a: "No. Nobody owns that guarantee, because rankings are decided by search engines across dozens of factors. What we guarantee is a clear methodology, measurable progress and full transparency in reporting." },
      { q: "Does SEO conflict with my ads?", a: "The opposite — they complement each other. Ads give you fast data on converting keywords; SEO builds permanent presence on them at a decreasing cost." },
      { q: "What do you need from our team?", a: "Access to the site and measurement tools, a contact for approvals, and whatever you already know about your customers. The rest is on us." },
      { q: "Do you work on Arabic websites?", a: "Yes — it is one of our specialities. We optimize Arabic content with a genuine understanding of Arabic search behaviour, respecting the language's structure and phrasing." },
    ],
  },
};
