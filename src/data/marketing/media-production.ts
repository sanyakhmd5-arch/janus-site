import type { ServiceContent } from "@/data/services/types";

export const mediaProduction: ServiceContent = {
  slug: "media-production",
  num: "03",
  kind: "grow",
  visual: "media",
  name: { ar: "الإنتاج الإعلامي", en: "Media Production" },
  shortName: { ar: "الإنتاج الإعلامي", en: "Media Production" },
  tagline: {
    ar: "محتوى بصري أصيل يُنتَج بعناية — تصويرًا وفيديو وموشن جرافيك.",
    en: "Original visual content, carefully produced — photography, video and motion graphics.",
  },
  heroTitle: {
    ar: "صورةٌ واحدة صادقة أقوى من ألف شعار.",
    en: "One honest image is stronger than a thousand slogans.",
  },
  intro: {
    ar: [
      "في زمن يمرّ فيه المحتوى سريعًا، الجودة البصرية لم تعد رفاهية — إنها لغة التوقف. نُنتج محتوى بصريًا أصيلًا لعلامتك: تصويرًا احترافيًا، وفيديوهات تُحكي لا تُلصق، وموشن جرافيك يُبسّط المعقّد.",
      "لا نعتمد على مواد جاهزة مسروقة من بنك صور — علامتك تستحق محتواها الخاص. من الفكرة والسيناريو إلى التصوير والمونتاج والتسليم، نُدير دورة الإنتاج كاملة بمعايير احترافية.",
    ],
    en: [
      "In a time when content passes by fast, visual quality is no longer a luxury — it is the language of stopping. We produce original visual content for your brand: professional photography, videos that tell rather than paste, and motion graphics that simplify the complex.",
      "We do not rely on borrowed stock material — your brand deserves its own content. From idea and script to shooting, editing and delivery, we run the full production cycle to professional standards.",
    ],
  },
  provides: {
    ar: [
      { title: "التصوير الاحترافي", desc: "تصوير منتجات وبورتريه مؤسسي وتغطية فعاليات — بعدسة تحترم علامتك." },
      { title: "إنتاج الفيديو", desc: "فيديوهات تعريفية وإعلانية وقصص علامة — من السيناريو حتى النسخة النهائية." },
      { title: "الموشن جرافيك", desc: "تحويل الأفكار المعقّدة إلى حركة بصرية بسيطة ومفهومة وجميلة." },
      { title: "محتوى المنصات الاجتماعية", desc: "مقاطع قصيرة مصمّمة لكل منصة، بإيقاع يفهمه جمهورها." },
      { title: "الهوية الحركية", desc: "شعارك يتحرّك بحياة: مقدمات، انتقالات، وعناصر هوية متحركة." },
      { title: "إدارة ما بعد الإنتاج", desc: "مونتاج وتلوين ومؤثرات وترجمة — اللمسة الأخيرة التي تُكمل العمل." },
    ],
    en: [
      { title: "Professional photography", desc: "Product, corporate portrait and event photography — through a lens that respects your brand." },
      { title: "Video production", desc: "Introductory, advertising and brand-story videos — from script to final cut." },
      { title: "Motion graphics", desc: "Turning complex ideas into simple, understandable, beautiful visual motion." },
      { title: "Social platform content", desc: "Short pieces designed per platform, in the rhythm its audience understands." },
      { title: "Motion identity", desc: "Your logo comes alive: intros, transitions and animated identity elements." },
      { title: "Post-production", desc: "Editing, colour, effects and subtitles — the finishing touch that completes the work." },
    ],
  },
  capabilities: {
    ar: [
      "كتابة السيناريو",
      "الإخراج والإشراف الفني",
      "التصوير الميداني والاستوديو",
      "المونتاج والتلوين",
      "الموشن جرافيك والأنيميشن",
      "التعليق الصوتي",
      "الموسيقى التصويرية المرخّصة",
      "الترجمة والسبتايتل",
      "إتقان الملفات لكل منصة",
      "أرشيف المواد الخام",
    ],
    en: [
      "Scriptwriting",
      "Direction & art supervision",
      "Field & studio shooting",
      "Editing & colour grading",
      "Motion graphics & animation",
      "Voice-over",
      "Licensed music",
      "Subtitling & translation",
      "Platform-ready mastering",
      "Raw footage archiving",
    ],
  },
  useCases: {
    ar: [
      { title: "علامة تحتاج مكتبة بصرها", desc: "جلسة إنتاج تُؤسّس مخزون صور وفيديوهات يخدم شهورًا من النشر." },
      { title: "إطلاق يحتاج فيديو يُشاهَد", desc: "فيديو إطلاق يجمع الفكرة والعاطفة والهوية في زمن قصير." },
      { title: "منتج معقّد يحتاج تبسيطًا", desc: "موشن جرافيك يشرح في دقيقة ما تعجز الكتيّبات عن شرحه." },
      { title: "فعالية تستحق التوثيق", desc: "تغطية احترافية تحوّل يومًا واحدًا إلى محتوى يُستخدم طويلًا." },
    ],
    en: [
      { title: "A brand needs a visual library", desc: "A production session building a photo and video stock that serves months of publishing." },
      { title: "A launch needs a video people watch", desc: "A launch video gathering idea, emotion and identity into a short runtime." },
      { title: "A complex product needs simplifying", desc: "Motion graphics explaining in a minute what brochures fail to explain." },
      { title: "An event deserves documentation", desc: "Professional coverage turning one day into content used for a long time." },
    ],
  },
  process: {
    ar: [
      { title: "نفهم الغاية", desc: "أين سيُستخدم المحتوى ومن سيشاهده — الإنتاج بلا هدف إنفاق مكلف." },
      { title: "نكتب ونُخرج", desc: "سيناريو ومخطط بصري يُعتمدان قبل أي تصوير." },
      { title: "نُصوّر", desc: "أيام تصوير منظّمة بفريق محترف — باحترام وقت المكان والأشخاص." },
      { title: "نُبدع في المونتاج", desc: "قصّ وتلوين وصوت، مع جولات مراجعة واضحة معك." },
      { title: "نُسلّم لكل منصة", desc: "نسخ بصيغ ومقاسات كل منصة، مع أرشيف موادك الخام." },
    ],
    en: [
      { title: "Understand the purpose", desc: "Where the content will live and who will watch it — production without a goal is expensive spending." },
      { title: "Write & direct", desc: "A script and visual plan approved before any shooting." },
      { title: "Shoot", desc: "Organized shooting days with a professional team — respecting the location's and the people's time." },
      { title: "Craft the edit", desc: "Cut, colour and sound, with clear review rounds alongside you." },
      { title: "Deliver per platform", desc: "Versions in every platform's formats, with your raw footage archived." },
    ],
  },
  tech: null,
  benefits: {
    ar: [
      { title: "محتوى تملكه وحده", desc: "صورك وفيديوهاتك لك وحدك — لا مواد جاهزة يشاركك فيها منافسوك." },
      { title: "اتساق بصري احترافي", desc: "ألوان وإخراج موحّد يجعل كل محتوى يبدو من عائلة واحدة: عائلتك." },
      { title: "استثمار يدوم", desc: "مكتبة بصرية جيدة تُستخدم لأشهر وسنوات عبر منصات متعددة." },
      { title: "رسالة أبسط وأقوى", desc: "الفيديو الجيد يختصر مسافات الشرح ويصل للمشاعر مباشرة." },
    ],
    en: [
      { title: "Content you alone own", desc: "Your photos and videos are yours only — not stock material shared with your competitors." },
      { title: "Professional visual consistency", desc: "Unified colour and direction that makes every piece look like one family: yours." },
      { title: "A lasting investment", desc: "A good visual library serves months and years across multiple platforms." },
      { title: "A simpler, stronger message", desc: "Good video shortens the distance of explanation and reaches feelings directly." },
    ],
  },
  faq: {
    ar: [
      { q: "هل تصوّرون في مقرّنا أو موقعنا؟", a: "نعم، نُصوّر في الموقع أو الاستوديو حسب طبيعة المحتوى — وننسّق معكم اللوجستيات بالكامل بما فيها التصاريح إن لزمت." },
      { q: "من يكتب السيناريو؟", a: "نحن — بالتنسيق معكم. نبدأ بورشة فهم للرسالة، ثم نقدّم نصًّا ومخططًا بصريًا يُعتمدان قبل التصوير." },
      { q: "ماذا نستلم في النهاية؟", a: "النسخ النهائية بصيغ ومقاسات كل منصة ستُستخدم عليها، ونسخ أرشيفية عالية الجودة، وموادكم الخام بحسب الاتفاق." },
      { q: "هل تستخدمون موسيقى مرخّصة؟", a: "دائمًا. نستخدم موسيقى ومؤثرات مرخّصة للاستخدام التجاري بشكل سليم — لا مخاطر قانونية على علامتك." },
      { q: "هل تنتجون بالعربية والإنجليزية؟", a: "نعم، بما في ذلك النصوص والتعليق الصوتي والترجمة — نتعامل مع اللغتين كأصلين لا كترجمة شكلية." },
    ],
    en: [
      { q: "Do you shoot at our office or location?", a: "Yes — on location or in a studio depending on the content, and we coordinate all logistics with you, including permits when needed." },
      { q: "Who writes the script?", a: "We do — in coordination with you. We start with a message workshop, then present a script and visual plan approved before shooting." },
      { q: "What do we receive at the end?", a: "Final versions in the formats and sizes of each platform they will live on, high-quality archival copies, and your raw footage as agreed." },
      { q: "Do you use licensed music?", a: "Always. We use properly licensed music and effects for commercial use — no legal risks hanging over your brand." },
      { q: "Do you produce in Arabic and English?", a: "Yes, including scripts, voice-over and subtitles — we treat both languages as originals, not cosmetic translations." },
    ],
  },
};
