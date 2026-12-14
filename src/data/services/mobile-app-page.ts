import type { L } from "@/lib/i18n";

export const MAD_PAGE = {
  heroKicker: { ar: "جانوس · تطوير تطبيقات الهاتف", en: "JANUS · Mobile App Development" } as L<string>,
  heroTitle: { ar: "فكرتك تستحق أن تكون بين يدي عملائك.", en: "Your idea deserves to live in your customers' hands." } as L<string>,
  heroDesc: {
    ar: "نطوّر في جانوس تطبيقات احترافية لنظامي iOS و Android — من الفكرة والتصميم، مرورًا بالتطوير والتكامل، وحتى الإطلاق في المتاجر. منتج رقمي متكامل يليق بعلامتك، ويخدم عملاءك أينما كانوا.",
    en: "At JANUS we develop professional iOS and Android applications — from idea and design, through development and integration, to launch on the app stores. A complete digital product worthy of your brand, serving your customers wherever they are.",
  } as L<string>,
  heroCta: { ar: "ابدأ مشروعك الآن", en: "Start Your Project Now" } as L<string>,
  heroCta2: { ar: "اكتشف طريقة عملنا", en: "Explore Our Process" } as L<string>,
  platforms: { ar: "iOS · Android · Cross-Platform", en: "iOS · Android · Cross-Platform" } as L<string>,
  platformChips: [
    { ar: "iOS", en: "iOS" },
    { ar: "Android", en: "Android" },
    { ar: "عبر المنصات", en: "Cross-Platform" },
  ],
  notifTitle: { ar: "إشعار جديد", en: "New notification" } as L<string>,
  notifBody: { ar: "تم تأكيد طلبك بنجاح", en: "Your order has been confirmed" } as L<string>,

  valueKicker: { ar: "القيمة الحقيقية", en: "The Real Value" } as L<string>,
  valueTitlePre: { ar: "أكثر من مجرد", en: "More Than Just an" } as L<string>,
  valueTitleHl: { ar: "تطبيق", en: "App" } as L<string>,
  valueIntro: {
    ar: "التطبيق الناجح ليس واجهة على الهاتف فحسب، إنه نقطة تواصل دائمة بين عملائك وخدماتك، وأداة تعمل من أجل عملياتك، وتجربة تُبنى لتُحسّن، وفرصة نمو تتجدد مع كل استخدام.",
    en: "A successful app is not merely an interface on a phone — it is a lasting connection between your customers and your services, a tool that works for your operations, an experience built to be refined, and a growth opportunity that renews with every use.",
  } as L<string>,
  valueItems: [
    {
      title: { ar: "يوصّل عملاءك بخدماتك", en: "Connects customers to your services" } as L<string>,
      desc: { ar: "يضع علامتك على الشاشة الرئيسية حيث تُتخذ القرارات.", en: "Puts your brand on the home screen, where decisions happen." } as L<string>,
    },
    {
      title: { ar: "يبسّط عملياتك", en: "Simplifies your operations" } as L<string>,
      desc: { ar: "مهام وموافقات وتقارير تعمل في أي وقت ومن أي مكان.", en: "Tasks, approvals and reports that run anytime, anywhere." } as L<string>,
    },
    {
      title: { ar: "يرفع تجربة المستخدم", en: "Elevates the user experience" } as L<string>,
      desc: { ar: "رحلة استخدام سلسة وسريعة تترك انطباعًا يدوم.", en: "A smooth, fast journey that leaves a lasting impression." } as L<string>,
    },
    {
      title: { ar: "يفتح فرصًا للنمو", en: "Opens opportunities for growth" } as L<string>,
      desc: { ar: "قناة مباشرة لعملائك قابلة للتوسع مع كل مرحلة من نمو أعمالك.", en: "A direct channel to your customers, scaling with every stage of your business growth." } as L<string>,
    },
  ],

  typesKicker: { ar: "ماذا نبني؟", en: "What We Build" } as L<string>,
  typesTitle: { ar: "أنواع التطبيقات التي نبنيها.", en: "Types of Applications We Build." } as L<string>,
  typesSub: {
    ar: "لكل فكرة طبيعتها. نبني نوع التطبيق الذي يخدم هدفك فعلًا — بالتفاصيل التي تصنع الفرق.",
    en: "Every idea has its own nature. We build the type of app that truly serves your goal — with the details that make the difference.",
  } as L<string>,
  types: [
    {
      en: "E-commerce",
      ar: "التجارة الإلكترونية",
      title: { ar: "تطبيقات التجارة الإلكترونية", en: "E-commerce Applications" } as L<string>,
      desc: {
        ar: "متجر متكامل في جيب عميلك: تصفّح سلس، سلة ذكية، ودفع آمن يكتمل بضغطة واحدة.",
        en: "A complete store in your customer's pocket: effortless browsing, a smart cart, and secure checkout that completes in one tap.",
      } as L<string>,
      flow: [
        { ar: "المنتجات", en: "Products" },
        { ar: "السلة", en: "Cart" },
        { ar: "الدفع", en: "Checkout" },
      ],
    },
    {
      en: "Service & Booking",
      ar: "الخدمات والحجوزات",
      title: { ar: "تطبيقات الخدمات والحجوزات", en: "Service & Booking Applications" } as L<string>,
      desc: {
        ar: "حجوزات فورية ومواعيد مرتبة: يعمل العميل معك في أي وقت، وتدير وقتك بذكاء.",
        en: "Instant bookings and orderly appointments: your customers reach you anytime, while you manage your time intelligently.",
      } as L<string>,
      flow: [
        { ar: "المواعيد", en: "Schedule" },
        { ar: "التذكير", en: "Reminders" },
        { ar: "التأكيد", en: "Confirmation" },
      ],
    },
    {
      en: "Enterprise",
      ar: "الأعمال والشركات",
      title: { ar: "تطبيقات الأعمال والشركات", en: "Business & Enterprise Applications" } as L<string>,
      desc: {
        ar: "أدوات داخلية تُسرّع عمل فريقك: مهام، موافقات، وتقارير لحظية من الميدان.",
        en: "Internal tools that accelerate your team: tasks, approvals, and live reports from the field.",
      } as L<string>,
      flow: [
        { ar: "الفريق", en: "Team" },
        { ar: "الموافقات", en: "Approvals" },
        { ar: "التقارير", en: "Reports" },
      ],
    },
    {
      en: "On-Demand",
      ar: "حسب الطلب",
      title: { ar: "التطبيقات حسب الطلب", en: "On-Demand Applications" } as L<string>,
      desc: {
        ar: "خدمة تصل عند الطلب: طلب سريع، تتبّع لحظي، وتنفيذ فوري يستحق ثقة عميلك.",
        en: "Service on demand: quick requests, live tracking, and instant fulfilment worthy of your customer's trust.",
      } as L<string>,
      flow: [
        { ar: "الطلب", en: "Request" },
        { ar: "التتبّع", en: "Tracking" },
        { ar: "التقييم", en: "Rating" },
      ],
    },
    {
      en: "MVP & Startup",
      ar: "الشركات الناشئة",
      title: { ar: "تطبيقات الشركات الناشئة والنسخ الأولية", en: "MVP & Startup Applications" } as L<string>,
      desc: {
        ar: "نسخة أولى ذكية تختبر فكرتك في السوق الحقيقي، ببنية جاهزة للتوسّع حين ينجح المنتج.",
        en: "A smart first version that tests your idea in the real market, on a base ready to scale when the product succeeds.",
      } as L<string>,
      flow: [
        { ar: "الفكرة", en: "Idea" },
        { ar: "الاختبار", en: "Validation" },
        { ar: "التوسّع", en: "Scale" },
      ],
    },
  ],

  capKicker: { ar: "القدرات", en: "Capabilities" } as L<string>,
  capTitle: { ar: "ماذا يمكن أن يفعل تطبيقك؟", en: "What Can Your App Do?" } as L<string>,
  capSub: {
    ar: "قدرات جاهزة نبنيها في قلب تطبيقك، لتقديم تجربة كاملة منذ أول إطلاق.",
    en: "Ready capabilities we build into the heart of your app, delivering a complete experience from the very first launch.",
  } as L<string>,
  /* interactive showcase: explore subheading + preview caption label */
  capExplore: { ar: "استكشف قدرات تطبيقك", en: "Explore your app's capabilities" } as L<string>,
  capPreviewLabel: { ar: "معاينة تفاعلية", en: "Interactive preview" } as L<string>,
  capabilities: [
    {
      title: { ar: "تسجيل المستخدمين وإدارة الحسابات", en: "Registration & Account Management" } as L<string>,
      desc: { ar: "إنشاء حسابات سريع، تسجيل دخول آمن، وإدارة ملفات مرنة.", en: "Fast sign-up, secure sign-in, and flexible profile management." } as L<string>,
    },
    {
      title: { ar: "المدفوعات الإلكترونية والاشتراكات", en: "Payments & Subscriptions" } as L<string>,
      desc: { ar: "بوابات دفع واشتراكات متكررة تُدار بأمان وسلاسة.", en: "Payment gateways and recurring subscriptions, managed securely and smoothly." } as L<string>,
    },
    {
      title: { ar: "الإشعارات الفورية", en: "Push Notifications" } as L<string>,
      desc: { ar: "تواصل ذكي يصل عملاءك في اللحظة المناسبة.", en: "Smart communication that reaches your customers at the right moment." } as L<string>,
    },
    {
      title: { ar: "الخرائط وخدمات الموقع", en: "Maps & Location Services" } as L<string>,
      desc: { ar: "تحديد مواقع وتتبّع وخدمات مبنية على مكان المستخدم.", en: "Location detection, tracking, and services built around where the user is." } as L<string>,
    },
    {
      title: { ar: "المراسلة والتواصل", en: "Messaging & Communication" } as L<string>,
      desc: { ar: "محادثات مباشرة ودعم فوري داخل التطبيق.", en: "Direct conversations and instant support inside the app." } as L<string>,
    },
    {
      title: { ar: "لوحات المعلومات والتقارير", en: "Dashboards & Reporting" } as L<string>,
      desc: { ar: "بيانات واضحة تتحوّل إلى قرارات أذكى.", en: "Clear data that turns into smarter decisions." } as L<string>,
    },
    {
      title: { ar: "واجهات API والتكامل مع الأنظمة", en: "API & System Integrations" } as L<string>,
      desc: { ar: "ربط تطبيقك بأنظمتك وخدماتك الخارجية بسلاسة تامة.", en: "Connecting your app to your systems and external services, seamlessly." } as L<string>,
    },
  ],

  techKicker: { ar: "التقنية والتجربة", en: "Technology & Experience" } as L<string>,
  techTitle: { ar: "أين تلتقي التقنية بتجربة المستخدم.", en: "Where Technology Meets User Experience." } as L<string>,
  techSub: {
    ar: "ثلاث ركائز نحرص عليها في كل تطبيق نبنيه — لأن التقنية الجيدة هي التي تُحَس ولا تُرى.",
    en: "Three pillars we hold onto in every app we build — because good technology is felt, not seen.",
  } as L<string>,
  techPillars: [
    {
      title: { ar: "iOS و Android", en: "iOS & Android" } as L<string>,
      desc: {
        ar: "نبني بالتقنية التي تخدم مشروعك: تطوير أصلي عند الحاجة، أو حلول عبر المنصات تصل إلى جمهورك على النظامين بجودة واحدة.",
        en: "We build with the technology that serves your project: native development when truly needed, or cross-platform solutions that reach your audience on both systems with one quality bar.",
      } as L<string>,
    },
    {
      title: { ar: "تصميم يبدأ من المستخدم", en: "User-Centered Design" } as L<string>,
      desc: {
        ar: "واجهات بديهية ورحلات استخدام سلسة، مصمّمة حول سلوك مستخدمك الحقيقي لا حول افتراضاتنا.",
        en: "Intuitive interfaces and smooth journeys, designed around your users' real behaviour — not our assumptions.",
      } as L<string>,
    },
    {
      title: { ar: "قابلية التوسّع", en: "Built to Scale" } as L<string>,
      desc: {
        ar: "بنية تقنية تنمو مع أعمالك: مُصمّمة لتستوعب النمو منذ اليوم الأول، دون إعادة بناء عند كل مرحلة.",
        en: "A technical base that grows with your business: designed to absorb growth from day one, without rebuilding at every stage.",
      } as L<string>,
    },
  ],

  journeyKicker: { ar: "رحلة التطوير", en: "The Journey" } as L<string>,
  journeyTitle: { ar: "من الفكرة إلى الإطلاق.", en: "From Idea to Launch." } as L<string>,
  journeySub: {
    ar: "خمس مراحل واضحة، تعرف في كل واحدة منها أين وصل مشروعك وما الخطوة التالية.",
    en: "Five clear stages — at each one you know exactly where your project stands and what comes next.",
  } as L<string>,
  stages: [
    {
      title: { ar: "فهم الفكرة والمتطلبات", en: "Understanding the Idea & Requirements" } as L<string>,
      desc: {
        ar: "نستمع أولًا: المشكلة، الجمهور، والنجاح كما تعرفه أنت — ثم نحوّل ذلك إلى متطلبات واضحة.",
        en: "We listen first: the problem, the audience, and the success as you define it — then turn it into clear requirements.",
      } as L<string>,
    },
    {
      title: { ar: "تخطيط المنتج وتجربة الاستخدام", en: "Product Planning & User Experience" } as L<string>,
      desc: {
        ar: "نرسم رحلة المستخدم ونبني مخططًا تفاعليًا تجرّبه بيدك قبل كتابة أي سطر كود.",
        en: "We map the user journey and build an interactive prototype you can try with your own hands before a single line of code.",
      } as L<string>,
    },
    {
      title: { ar: "تصميم الواجهة والنماذج", en: "UI Design & Prototyping" } as L<string>,
      desc: {
        ar: "نظام بصري متكامل يليق بعلامتك، ونماذج عالية الدقة تحمل هوية منتجك.",
        en: "A complete visual system worthy of your brand, and high-fidelity prototypes that carry your product's identity.",
      } as L<string>,
    },
    {
      title: { ar: "التطوير والتكامل مع الأنظمة", en: "Development & System Integration" } as L<string>,
      desc: {
        ar: "بناء متدرّج بكود نظيف، وربط كامل بالخدمات الخلفية والأنظمة الخارجية.",
        en: "Incremental builds with clean code, fully connected to backend services and external systems.",
      } as L<string>,
    },
    {
      title: { ar: "الاختبار والإطلاق في المتاجر", en: "Testing & Store Launch" } as L<string>,
      desc: {
        ar: "اختبار على أجهزة حقيقية، ثم نشر مدروس في App Store و Google Play حتى يصل تطبيقك إلى المستخدم.",
        en: "Testing on real devices, then a considered release on the App Store and Google Play until your app reaches its users.",
      } as L<string>,
    },
  ],
  journeyClosing: {
    ar: "من الاجتماع الأول حتى ظهور تطبيقك في المتاجر — رحلة واحدة واضحة.",
    en: "From the first meeting to your app appearing in the stores — one clear journey.",
  } as L<string>,

  whyKicker: { ar: "فلسفتنا", en: "Our Philosophy" } as L<string>,
  whyTitle: { ar: "لماذا جانوس؟", en: "Why JANUS?" } as L<string>,
  whyIntro: {
    ar: "ننظر إلى مشروعك من وجهتين: اليوم الذي تُطلق فيه، والغد الذي تنمو فيه — ثم نتقدّم في اتجاه واحد: نجاح منتجك.",
    en: "We look at your project from two perspectives: the day you launch, and the tomorrow you grow into — then we move in one direction: your product's success.",
  } as L<string>,
  whyItems: [
    {
      title: { ar: "تفكير استراتيجي قبل التنفيذ", en: "Strategic Thinking Before Execution" } as L<string>,
      desc: { ar: "لا نكتب سطر كود قبل أن نفهم «لماذا». الهدف أولًا، ثم القرار التقني الصحيح.", en: "No line of code is written before we understand the \u201cwhy\u201d. The goal first — then the right technical decision." } as L<string>,
    },
    {
      title: { ar: "تجربة تُبنى حول المستخدم", en: "User-Centered Experience" } as L<string>,
      desc: { ar: "كل شاشة تجيب عن سؤال واحد: هل تجعل حياة مستخدمك أسهل؟", en: "Every screen answers a single question: does it make your user's life easier?" } as L<string>,
    },
    {
      title: { ar: "تقنية تناسب المشروع", en: "Technology Suited to the Project" } as L<string>,
      desc: { ar: "لا حلول جاهزة للجميع؛ نختار الأداة التي تخدم طبيعة مشروعك وميزانيته ومستقبله.", en: "No one-size-fits-all: we choose the tool that serves your project's nature, budget and future." } as L<string>,
    },
    {
      title: { ar: "شراكة مستمرة بعد الإطلاق", en: "Continuous Partnership After Launch" } as L<string>,
      desc: { ar: "الإطلاق بداية العلاقة لا نهايتها: تحديثات وتحسينات ودعم يواكب نموّ منتجك.", en: "Launch is the beginning of the relationship, not its end: updates, improvements and support that keep pace with your product's growth." } as L<string>,
    },
  ],
  whyClosing: { ar: "منظوران، واتجاه واحد.", en: "Two perspectives. One direction." } as L<string>,

  faqKicker: { ar: "أسئلة شائعة", en: "FAQ" } as L<string>,
  faqTitle: { ar: "أسئلة قبل أن نبدأ.", en: "Questions Before We Begin." } as L<string>,
  faqSub: {
    ar: "إجابات صريحة عن أكثر ما يسألنا عنه أصحاب المشاريع قبل أول اجتماع.",
    en: "Straight answers to what project owners ask us most before the first meeting.",
  } as L<string>,
  faqNote: {
    ar: "سؤالك غير موجود هنا؟ اكتبه لنا مباشرة — نجيب بصراحة ووضوح.",
    en: "Your question isn't here? Write to us directly — we answer with honesty and clarity.",
  } as L<string>,
  faq: [
    {
      q: { ar: "كم تبلغ تكلفة تطوير تطبيق؟", en: "How much does it cost to develop an app?" } as L<string>,
      a: {
        ar: "تعتمد التكلفة على النطاق: عدد الشاشات، التعقيد الوظيفي، والبنية الخلفية. لهذا نبدأ بمحادثة تعريفية، ثم نُقدّم عرضًا مفصّلًا يوضّح ماذا تدفع مقابل ماذا بالضبط.",
        en: "Cost depends on scope: the number of screens, functional complexity, and the backend behind it. That is why we start with a discovery conversation, then send a detailed proposal that shows exactly what you pay for.",
      } as L<string>,
    },
    {
      q: { ar: "كم يستغرق تطوير التطبيق؟", en: "How long does development take?" } as L<string>,
      a: {
        ar: "النسخ الأولية (MVP) تُبنى عادةً خلال أسابيع، بينما تحتاج المنتجات المتكاملة وقتًا أطول لضمان الجودة في كل تفصيلة. بعد مرحلة التخطيط نضع جدولًا زمنيًا واضحًا لكل مرحلة، ونلتزم به.",
        en: "MVP versions are typically built within weeks, while complete products need longer to guarantee quality in every detail. After the planning stage we set a clear timeline for every stage — and we commit to it.",
      } as L<string>,
    },
    {
      q: { ar: "ما الفرق بين التطوير الأصلي والعابر للمنصات؟ وما الأنسب لمشروعي؟", en: "Native or cross-platform — which is right for my project?" } as L<string>,
      a: {
        ar: "في معظم الحالات نبني بقاعدة واحدة تعمل بجودة عالية على iOS و Android معًا، ما يوفّر الوقت والتكلفة. وحين تتطلب ميزة معيّنة تطويرًا أصليًا (Swift أو Kotlin)، نوضّح ذلك بشفافية مع خياراته ومبرراته.",
        en: "In most cases we build on a single base that performs well on both iOS and Android, saving time and cost. When a specific feature truly requires native development (Swift or Kotlin), we say so transparently — with its options and reasons.",
      } as L<string>,
    },
    {
      q: { ar: "هل تساعدون في نشر التطبيق على المتاجر؟", en: "Do you help with publishing on the app stores?" } as L<string>,
      a: {
        ar: "نعم — من حسابات المطورين إلى سياسات النشر ومراجعة التطبيق في App Store و Google Play، نرافقك خطوة بخطوة حتى القبول.",
        en: "Yes — from developer accounts to publishing policies and app review on the App Store and Google Play, we stay with you step by step until acceptance.",
      } as L<string>,
    },
    {
      q: { ar: "ماذا عن الصيانة والدعم بعد الإطلاق؟", en: "What about maintenance and support after launch?" } as L<string>,
      a: {
        ar: "الرعاية المستمرة جزء من جدية العمل: تحديثات للأنظمة الجديدة، معالجة ملاحظات المستخدمين، وتحسينات مبنية على بيانات الاستخدام الفعلي. نتفق معك على إيقاعها منذ البداية.",
        en: "Ongoing care is part of serious work: updates for new OS versions, handling user feedback, and improvements based on real usage data. We agree on its rhythm with you from the start.",
      } as L<string>,
    },
  ],

  ctaKicker: { ar: "الخطوة التالية", en: "The Next Step" } as L<string>,
  ctaTitle: { ar: "ابدأ بناء تطبيقك الآن.", en: "Start Building Your App Now." } as L<string>,
  ctaSub: {
    ar: "شاركنا فكرتك، ولنتحدث عن كيف نحوّلها معًا إلى منتج رقمي ناجح يصل إلى أيدي عملائك.",
    en: "Share your idea with us — and let's talk about how we can turn it, together, into a successful digital product that reaches your customers' hands.",
  } as L<string>,
  ctaBtn: { ar: "ابدأ مشروعك الآن", en: "Start Your Project Now" } as L<string>,
  ctaBtn2: { ar: "تحدّث معنا مباشرة", en: "Talk to Us Directly" } as L<string>,
} as const;
