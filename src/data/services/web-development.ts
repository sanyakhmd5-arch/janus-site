import type { ServiceContent } from "./types";

export const webDevelopment: ServiceContent = {
  slug: "web-development",
  num: "01",
  kind: "build",
  visual: "web",
  name: { ar: "تطوير مواقع الويب", en: "Web Development" },
  shortName: { ar: "تطوير المواقع", en: "Web Development" },
  tagline: {
    ar: "تجارب رقمية مصمّمة حول أهداف العمل وسهولة الاستخدام والأداء.",
    en: "Digital experiences designed around business goals, usability and performance.",
  },
  heroTitle: {
    ar: "مواقعُ تُبنى لتعمل بجدّيةٍ كما يعمل عملك.",
    en: "Websites built to work as hard as your business does.",
  },
  intro: {
    ar: [
      "الموقع الإلكتروني ليس بروشورًا رقميًا؛ إنه الممثّل الدائم لعلامتك التجارية، وأول لقاء بينك وبين جمهورك. في JANUS نبني مواقع تجمع بين وضوح الاستراتيجية وجودة التنفيذ التقني — لتتحوّل الزيارة إلى انطباع، والانطباع إلى إجراء.",
      "نبدأ كل مشروع من سؤال واحد: ما الذي يجب أن يحقّقه هذا الموقع لعملك؟ من الإجابة نُشتقّ البنية والتصميم والتقنية، لا العكس. النتيجة موقع سريع وواضح وجميل، مهيّأ للبحث، وقابل للتطوّر مع نموّ عملك.",
    ],
    en: [
      "A website is not a digital brochure; it is the permanent representative of your brand and the first meeting between you and your audience. At JANUS we build websites that combine strategic clarity with technical excellence — turning a visit into an impression, and an impression into action.",
      "Every project starts with one question: what must this website achieve for your business? From the answer we derive the structure, the design and the technology — never the other way around. The result is a fast, clear and beautiful site, ready for search and built to evolve as your business grows.",
    ],
  },
  provides: {
    ar: [
      { title: "مواقع الشركات والتسويق", desc: "مواقع سريعة وأنيقة تُظهر تموضعك وتحوّل الزائر إلى عميل محتمل." },
      { title: "المتاجر الإلكترونية", desc: "واجهات بيع مصمّمة حول رحلة الشراء — من تصفّح المنتج حتى إتمام الطلب." },
      { title: "تطبيقات وب وبوابات", desc: "أدوات مخصّصة ومناطق عملاء ولوحات تحكّم تُبنى حول عملياتك." },
      { title: "منصات المحتوى", desc: "مواقع تحريرية بأنظمة إدارة محتوى حديثة تجعل النشر سهلًا ومرتّبًا." },
      { title: "تحسين الأداء", desc: "معالجة مؤشرات Core Web Vitals وسرعة التحميل لأننا نعرف ثمن كل ثانية." },
      { title: "الرعاية والصيانة", desc: "دعم مستمر وتحديثات دورية تحافظ على موقعك آمنًا ومحدّثًا." },
    ],
    en: [
      { title: "Corporate & marketing websites", desc: "Fast, elegant sites that communicate your positioning and convert visitors into leads." },
      { title: "E-commerce", desc: "Storefronts designed around the buying journey — from product browsing to completed order." },
      { title: "Web applications & portals", desc: "Custom tools, client areas and dashboards built around your operations." },
      { title: "Content platforms", desc: "Editorial sites on modern content management systems that make publishing simple and structured." },
      { title: "Performance optimization", desc: "Core Web Vitals and load-time work, because we know the price of every second." },
      { title: "Care & maintenance", desc: "Ongoing support and scheduled updates that keep your site secure and current." },
    ],
  },
  capabilities: {
    ar: [
      "Next.js و React",
      "توليد المحتوى من الخادم (SSR / ISR)",
      "أنظمة إدارة محتوى Headless",
      "المتاجر الإلكترونية",
      "ربط واجهات API",
      "أداء الويب و Core Web Vitals",
      "إمكانية الوصول (WCAG)",
      "مواقع ثنائية اللغة RTL / LTR",
      "إعداد التحليلات والقياس",
      "تحويل التصاميم إلى واجهات دقيقة",
    ],
    en: [
      "Next.js & React",
      "Server-side rendering (SSR / ISR)",
      "Headless CMS integration",
      "E-commerce",
      "API integrations",
      "Web performance & Core Web Vitals",
      "Accessibility (WCAG)",
      "Bilingual RTL / LTR builds",
      "Analytics & measurement setup",
      "High-fidelity design implementation",
    ],
  },
  useCases: {
    ar: [
      { title: "شركة جديدة تدخل السوق", desc: "أول حضور رقمي يعكس طموح العلامة ويؤسّس لنموّها القادم." },
      { title: "موقع قديم لا يوازي العلامة", desc: "إعادة بناء تُنقذ ما يصلح، وتستبدل ما استُهلك، دون البدء من الصفر إن لم يلزم." },
      { title: "نشاط ينتقل إلى البيع أونلاين", desc: "متجر يُبنى حول المنتجات والجمهور والعمليات، لا قالبًا جاهزًا يُفرَغ فيه أي شيء." },
      { title: "فريق يريد تحكّمًا في محتواه", desc: "لوحة تحكّم واضحة تُتيح النشر والتعديل دون الاعتماد على مطوّر لكل سطر." },
    ],
    en: [
      { title: "A new company entering the market", desc: "A first digital presence that reflects the brand's ambition and sets up its next stage of growth." },
      { title: "An outdated site that undersells the brand", desc: "A rebuild that rescues what works and replaces what is worn out — without starting from zero unless needed." },
      { title: "A business moving online for the first time", desc: "A store built around your products, audience and operations — not a template filled with whatever fits." },
      { title: "A team that wants control of its content", desc: "A clear admin panel that makes publishing and editing possible without a developer for every line." },
    ],
  },
  process: {
    ar: [
      { title: "نستكشف ونُعرّف", desc: "أهداف العمل، الجمهور، المحتوى المتاح، والقيود — كلها تُوثَّق قبل التصميم." },
      { title: "نبنى الهيكل", desc: "خريطة الموقع وتدفّق المستخدم وهيكل الصفحات، بُنية تخدم الهدف لا تزيّنه." },
      { title: "نُصمّم", desc: "نظام بصري متكامل: شاشات أساسية، حالات تفاعل، وتجاوب كامل مع كل المقاسات." },
      { title: "نُطوّر", desc: "تنفيذ تقني نظيف مع مراجعات دورية يمكنك رؤيتها ومسلمات واضحة." },
      { title: "نُطلق وندعم", desc: "اختبار شامل، إطلاق متدرّج، ثم دعم مستمر بعد الحياة الأولى للموقع." },
    ],
    en: [
      { title: "Discover & define", desc: "Business goals, audience, available content and constraints — all documented before design." },
      { title: "Architect", desc: "Site map, user flows and page structure — a skeleton that serves the goal, not decorates it." },
      { title: "Design", desc: "A complete visual system: key screens, interaction states and full responsive behaviour." },
      { title: "Build", desc: "Clean technical implementation with regular reviews you can see and clear milestones." },
      { title: "Launch & support", desc: "Thorough testing, a gradual release, then ongoing care after the site's first weeks of life." },
    ],
  },
  tech: {
    ar: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "أنظمة إدارة محتوى Headless", "Vercel"],
    en: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Headless CMS", "Vercel"],
  },
  benefits: {
    ar: [
      { title: "سرعة تُحسّ بالفرق", desc: "الأداء جزء من التجربة وجزء من ترتيبك في البحث — نبني الاثنين معًا." },
      { title: "أصل رقمي تملكه", desc: "موقعك ملك لك بالكامل: الكود والبيانات والاستضافة — لا إيجار مؤبد لمنصّة." },
      { title: "أساس SEO متين", desc: "بنية تقنية سليمة من اليوم الأول تجعل عمل تحسين البحث لاحقًا أسرع وأجدى." },
      { title: "جاهز للغتين", desc: "خبرة أصيلة في المواقع العربية والإنجليزية — RTL و LTR دون حلول ترقيعية." },
    ],
    en: [
      { title: "Speed you can feel", desc: "Performance is part of the experience and part of your ranking — we build both." },
      { title: "An asset you own", desc: "Your site is fully yours: code, data and hosting — no endless platform rent." },
      { title: "A solid SEO foundation", desc: "A correct technical base from day one makes later search work faster and more effective." },
      { title: "Bilingual by design", desc: "Genuine Arabic and English website experience — RTL and LTR without patches." },
    ],
  },
  faq: {
    ar: [
      { q: "كم يستغرق بناء الموقع؟", a: "يعتمد على النطاق. المواقع التعريفية تُنجز عادةً خلال أسابيع قليلة، أما المنصات والمتاجر فتحتاج وقتًا أطول. نضع جدولًا زمنيًا واضحًا في العرض الفني قبل بدء العمل، ونلتزم به." },
      { q: "هل أستطيع تعديل المحتوى بنفسي؟", a: "نعم. نبني المواقع على أنظمة إدارة محتوى تُتيح لك التحكّم في النصوص والصور والصفحات، مع تدريب قصير يشرح كل شيء." },
      { q: "هل تعيدون تصميم مواقع قائمة؟", a: "نعم. نبدأ بتقييم شامل للموقع الحالي: ما يُستبقى، وما يُحسَّن، وما يجب إعادة بنائه — ثم نقدّم توصية صريحة بالخيارات وتكاليفها." },
      { q: "من يملك الموقع بعد الإطلاق؟", a: "أنت تملك كل شيء: الكود المصدري، التصاميم، البيانات، وحقوق الاستضافة. نؤمن أن الموقع أصل من أصول عملك." },
      { q: "ماذا تحتاجون مني للبدء؟", a: "هدف واضح من الموقع، ما تملكه من محتوى وهوية بصرية، وأي أمثلة أعجبتك أو لم تعجبك — والباقي نبنه معك." },
    ],
    en: [
      { q: "How long does a website project take?", a: "It depends on scope. Marketing sites are typically delivered within a few weeks, while platforms and stores take longer. We agree on a clear timeline in the proposal before starting — and we stick to it." },
      { q: "Can I update the content myself?", a: "Yes. We build on content management systems that give you control over text, images and pages, plus a short training session that covers everything you need." },
      { q: "Do you redesign existing websites?", a: "Yes. We start with a full assessment of your current site — what to keep, what to improve and what to rebuild — then give you an honest recommendation with options and costs." },
      { q: "Who owns the website after launch?", a: "You own everything: source code, designs, data and hosting rights. We believe your website is one of your business assets." },
      { q: "What do you need from me to start?", a: "A clear goal for the site, whatever content and brand assets you already have, and any examples you like or dislike — we build the rest together." },
    ],
  },
};
