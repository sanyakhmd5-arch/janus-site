import type { ServiceContent } from "@/data/services/types";

export const marketingStrategy: ServiceContent = {
  slug: "marketing-strategy",
  num: "02",
  kind: "grow",
  visual: "strategy",
  name: { ar: "الاستراتيجية التسويقية", en: "Marketing Strategy" },
  shortName: { ar: "الاستراتيجية التسويقية", en: "Marketing Strategy" },
  tagline: {
    ar: "تموضع واضح وخطة مبنية على فهم الجمهور قبل إنفاق أي ميزانية.",
    en: "Clear positioning and an audience-first plan — before any budget is spent.",
  },
  heroTitle: {
    ar: "قرارٌ ذكي قبل كل دولار يُصرف.",
    en: "A smart decision before every dollar is spent.",
  },
  intro: {
    ar: [
      "معظم الميزانيات التسويقية المهدورة لم تفتقر إلى تنفيذ، بل إلى قرار. من نحن؟ لمن نتحدث؟ وماذا نريد منه أن يفعل؟ قبل الحملات والمحتوى، نبني معك الإجابات — استراتيجية تربط كل نشاط تسويقي بهدف عملٍ واضح.",
      "لا نُسلّم مستندًا يُحفظ في درج؛ نُسلّم خريطة قرار حيّة: أين تنافس، وبأي رسالة، وعبر أي قنوات، وكيف تعرف أنك تنجح. ثم نمشي معك في أول خطوات تنفيذها.",
    ],
    en: [
      "Most wasted marketing budgets did not lack execution — they lacked a decision. Who are we? Who are we talking to? What do we want them to do? Before campaigns and content, we build the answers with you: a strategy connecting every marketing activity to a clear business goal.",
      "We do not hand over a document that lives in a drawer; we hand over a living decision map: where you compete, with which message, through which channels, and how you will know you are winning. Then we walk the first steps of execution with you.",
    ],
  },
  provides: {
    ar: [
      { title: "التموضع والرسالة", desc: "لماذا أنت — جملة واحدة صادقة يصعب منافستها لأنها حقيقية." },
      { title: "بحث الجمهور", desc: "من هم عملاؤك فعلًا، ماذا يخيفهم ويريدون، وكيف يتخذون قرارهم." },
      { title: "خريطة القنوات", desc: "أين يستحق الظهور ولماذا — وأين لا يستحق، وهذا أهم." },
      { title: "خطة المحتوى", desc: "أعمدة محتوى تخدم التموضع وتُبنى عليها أشهر من النشر." },
      { title: "مؤشرات النجاح", desc: "أرقام متفق عليها سلفًا تجعل «النجاح» كلمة قابلة للقياس." },
      { title: "خارطة الطريق", desc: "ماذا يحدث في 90 يومًا القادمة، بترتيب منطقي وميزانية واقعية." },
    ],
    en: [
      { title: "Positioning & message", desc: "Why you — one honest sentence that is hard to compete with, because it is true." },
      { title: "Audience research", desc: "Who your customers really are, what they fear and want, and how they decide." },
      { title: "Channel map", desc: "Where you deserve to appear and why — and where you do not, which matters more." },
      { title: "Content plan", desc: "Content pillars that serve the positioning and fuel months of publishing." },
      { title: "Success metrics", desc: "Numbers agreed in advance that make \"success\" a measurable word." },
      { title: "Roadmap", desc: "What happens in the next 90 days, in a logical order and a realistic budget." },
    ],
  },
  capabilities: {
    ar: [
      "بناء التموضع",
      "بحوث الجمهور والسوق",
      "تحليل المنافسين",
      "هيكلة الرسائل",
      "أطر القنوات التسويقية",
      "خطط المحتوى",
      "تحديد مؤشرات الأداء",
      "خطط 90 يومًا",
      "تسعير وتغليف العروض",
      "مراجعات دورية",
    ],
    en: [
      "Positioning development",
      "Audience & market research",
      "Competitor analysis",
      "Message architecture",
      "Channel frameworks",
      "Content planning",
      "KPI definition",
      "90-day plans",
      "Offer packaging & pricing",
      "Regular reviews",
    ],
  },
  useCases: {
    ar: [
      { title: "علامة جديدة قبل الإنفاق", desc: "أساس قرار قبل أول حملة — أرخص درس في التسويق." },
      { title: "إنفاق قائم بلا نتائج واضحة", desc: "مراجعة صريحة: أين يذهب المال ولماذا لا يعود." },
      { title: "دخول سوق أو منطقة جديدة", desc: "فهم السوق الجديد بلغته وثقافته قبل نقله رسالتك إليه." },
      { title: "علامة تقول «كل شيء للجميع»", desc: "التركيز الشجاع: من نخدم حقًا وبأي كلمة نُذكَر." },
    ],
    en: [
      { title: "A new brand before spending", desc: "A decision foundation before the first campaign — the cheapest lesson in marketing." },
      { title: "Existing spend, unclear results", desc: "An honest review: where the money goes and why it does not come back." },
      { title: "Entering a new market or region", desc: "Understanding the new market in its own language and culture before carrying your message into it." },
      { title: "A brand that says \"everything for everyone\"", desc: "Courageous focus: who do we truly serve, and with which word are we remembered." },
    ],
  },
  process: {
    ar: [
      { title: "نفهم الوضع الحالي", desc: "أين كنت، أين أنت، وماذا جرّبت — بلا تجميل ولا محاسبة." },
      { title: "نبحث", desc: "جمهورك ومنافسوك وسوقك — من مصادر حقيقية لا افتراضات." },
      { title: "نقرّر", desc: "ورشة قرار معك: التموضع والرسالة والقنوات — نُرسيها سويًا." },
      { title: "نُخطّط", desc: "خطة 90 يومًا قابلة للتنفيذ بميزانيتك وفريقك الواقعي." },
      { title: "نراجع", desc: "نقاط تفتيش دورية تُصحّح المسار قبل أن يتحوّل إلى عادة." },
    ],
    en: [
      { title: "Understand the current state", desc: "Where you have been, where you are and what you have tried — no cosmetics, no blame." },
      { title: "Research", desc: "Your audience, competitors and market — from real sources, not assumptions." },
      { title: "Decide", desc: "A decision workshop with you: positioning, message and channels — laid together." },
      { title: "Plan", desc: "A 90-day plan executable with your actual budget and team." },
      { title: "Review", desc: "Regular checkpoints that correct the course before it becomes a habit." },
    ],
  },
  tech: null,
  benefits: {
    ar: [
      { title: "إنفاق أقل هدرًا", desc: "كل نشاط له سبب — وهذا وحده يُنقذ جزءًا كبيرًا من الميزانيات." },
      { title: "اتساق يُبنى عليه", desc: "فريقك وفريقنا يعملان من خريطة واحدة — لا اجتهادات متضاربة." },
      { title: "قرارات أسرع", desc: "حين تكون المعايير واضحة، يصبح الخلاف حول «أفضل» لا حول «ماذا»." },
      { title: "أساس يخدم سنوات", desc: "التموضع الصحيح يُبنى مرة ويُستثمر طويلًا." },
    ],
    en: [
      { title: "Less wasted spend", desc: "Every activity has a reason — this alone saves a large part of budgets." },
      { title: "Consistency to build on", desc: "Your team and ours work from one map — no conflicting improvisations." },
      { title: "Faster decisions", desc: "When the criteria are clear, the debate becomes about \"better\", not \"what\"." },
      { title: "A foundation that serves years", desc: "Correct positioning is built once and invested in for a long time." },
    ],
  },
  faq: {
    ar: [
      { q: "هل أستطيع تنفيذ الخطة بفريقي الداخلي؟", a: "بالتأكيد — نصمّم الخطة لتُنفَّذ. ونضيف تدريبًا وجلسات مراجعة دورية إن أردت الطريق ذاتيًا، أو نتولى التنفيذ معك إن اخترت ذلك." },
      { q: "كم تستغرق الاستراتيجية؟", a: "عادةً من ثلاثة إلى ستة أسابيع حسب حجم البحث المطلوب. الهدف خريطة قرار صحيحة، لا مستندًا ضخمًا لا يقرؤه أحد." },
      { q: "ما الفرق بين الاستراتيجية وخطة الحملة؟", a: "الاستراتيجية قرار الاتجاه: لمن وبأي رسالة ولماذا. خطة الحملة تنفيذ موسمي داخل هذا الاتجاه. نحن نبدأ من القرار لأن تنفيذًا ممتازًا لاتجاه خاطئ يُسمّى هدرًا." },
      { q: "هل تشمل تسعير منتجاتنا؟", a: "نعمل على تغليف العروض وهيكلة القيمة ضمن الاستراتيجية عند الحاجة، وبالتنسيق مع فريقكم المالي في التفاصيل الدقيقة." },
      { q: "ماذا لو تغيّر السوق بعد الخطة؟", a: "الخطة الحيّة تتغيّر — لهذا نُدخل نقاط مراجعة دورية. المراجعة ليست اعترافًا بالفشل بل جزء من التصميم." },
    ],
    en: [
      { q: "Can we execute the plan with our in-house team?", a: "Absolutely — the plan is designed to be executed. We add training and periodic review sessions if you want to go self-serve, or we carry the execution with you if you prefer." },
      { q: "How long does the strategy take?", a: "Usually three to six weeks depending on the research required. The goal is a correct decision map — not a massive document nobody reads." },
      { q: "What is the difference between strategy and a campaign plan?", a: "Strategy is the direction decision: for whom, with which message and why. A campaign plan is a seasonal execution inside that direction. We start with the decision because excellent execution of a wrong direction is called waste." },
      { q: "Does it include pricing our products?", a: "We work on offer packaging and value structure within the strategy when needed, coordinating with your finance team on the fine details." },
      { q: "What if the market changes after the plan?", a: "A living plan changes — which is why we build in periodic review points. Review is not an admission of failure; it is part of the design." },
    ],
  },
};
