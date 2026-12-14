import type { ServiceContent } from "./types";

export const mobileAppDevelopment: ServiceContent = {
  slug: "mobile-app-development",
  num: "03",
  kind: "build",
  visual: "mobile",
  name: { ar: "تطوير تطبيقات الهاتف", en: "Mobile App Development" },
  shortName: { ar: "تطبيقات الهاتف", en: "Mobile Apps" },
  tagline: {
    ar: "تجارب هاتف حديثة مصمّمة حول المستخدم واحتياجات العمل.",
    en: "Modern mobile experiences designed around users and business needs.",
  },
  heroTitle: {
    ar: "تطبيقٌ يسكن جيب عميلك، ويستحق مكانه.",
    en: "An app that lives in your customer's pocket — and deserves to.",
  },
  intro: {
    ar: [
      "التطبيق الناجح ليس نسخة مصغّرة من موقع؛ إنه منتجٌ له منطقه الخاص: سياق الاستخدام، لحظة الحاجة، والإيماءة الواحدة التي يجب أن تنجح. نصمّم ونطوّر تطبيقات تُبنى حول هذه اللحظات.",
      "من النموذج الأولي إلى المتاجر، نرافق المشروع كاملًا: تجربة استخدام مدروسة، واجهة أنيقة، بنية تقنية نظيفة، ثم إطلاق ومراقبة وتحسين مستمر بعد النشر.",
    ],
    en: [
      "A successful app is not a shrunken website; it is a product with its own logic — the context of use, the moment of need, and the single gesture that must work. We design and build apps around those moments.",
      "From prototype to the app stores, we accompany the whole journey: considered UX, an elegant interface, a clean technical base, then launch, monitoring and continuous improvement after release.",
    ],
  },
  provides: {
    ar: [
      { title: "تطبيقات iOS و Android", desc: "قاعدة كود واحدة بجودة تجربة عالية على المنصتين، أو تطوير أصلي عند الحاجة." },
      { title: "نماذج أولية MVP", desc: "نسخة أولى ذكية تختبر الفكرة في السوق الحقيقي دون إنفاق كامل." },
      { title: "تجربة الاستخدام وتصميم الواجهة", desc: "رحلة مستخدم مرسومة بإتقان قبل كتابة أول سطر كود." },
      { title: "البنية الخلفية وواجهات API", desc: "خدمات خلفية آمنة وقابلة للتوسّع تُدير بيانات التطبيق ومنطقه." },
      { title: "النشر في المتاجر", desc: "إدارة عملية النشر ومتطلبات Apple وGoogle حتى وصول التطبيق للمستخدم." },
      { title: "التحديثات والصيانة", desc: "دورة تحسين مستمرة بعد الإطلاق مبنية على استخدام حقيقي وقياس." },
    ],
    en: [
      { title: "iOS & Android apps", desc: "A single codebase with a high-quality experience on both platforms — or native development when it is truly needed." },
      { title: "MVP builds", desc: "A smart first version that tests the idea in the real market without full spending." },
      { title: "UX & UI design", desc: "A user journey drawn with care before the first line of code is written." },
      { title: "Backend & APIs", desc: "Secure, scalable services that run your app's data and logic." },
      { title: "Store publishing", desc: "Managing the release process and Apple's and Google's requirements until the app reaches users." },
      { title: "Updates & maintenance", desc: "A continuous post-launch improvement cycle based on real usage and measurement." },
    ],
  },
  capabilities: {
    ar: [
      "React Native",
      "Flutter",
      "تطوير أصلي iOS / Android",
      "تصميم أنظمة التصميم للتطبيقات",
      "البنية الخلفية و API",
      "المصادقة والإشعارات",
      "العمل دون اتصال",
      "ربط خدمات الدفع",
      "النشر في المتاجر",
      "القياس داخل التطبيق",
    ],
    en: [
      "React Native",
      "Flutter",
      "Native iOS / Android",
      "App design systems",
      "Backend & API architecture",
      "Authentication & notifications",
      "Offline-first behaviour",
      "Payment integrations",
      "Store submission & release",
      "In-app analytics",
    ],
  },
  useCases: {
    ar: [
      { title: "خدمة تريد أن تكون في متناول العميل دائمًا", desc: "تطبيق يضع خدمتك على الشاشة الرئيسية، حيث القرار يتّخذ." },
      { title: "فكرة مشروع تحتاج اختبارًا سريعًا", desc: "MVP يُبنى خلال أسابيع يجيب عن سؤال السوق قبل إنفاق الميزانية الكاملة." },
      { title: "عمليات داخلية على الهاتف", desc: "تطبيق للفريق: مهام، موافقات، وتقارير ميدانية في أي وقت وأي مكان." },
      { title: "أداة ويب تريد امتدادًا للهاتف", desc: "امتداد مدروس لمنتجك الحالي لا إعادة اختراع له." },
    ],
    en: [
      { title: "A service that should live within reach", desc: "An app that puts your service on the home screen — where decisions happen." },
      { title: "A startup idea that needs fast validation", desc: "An MVP built in weeks answers the market's question before spending the full budget." },
      { title: "Internal operations on mobile", desc: "An app for your team: tasks, approvals and field reporting, anywhere and anytime." },
      { title: "A web tool that wants a mobile extension", desc: "A considered extension of your existing product — not a reinvention of it." },
    ],
  },
  process: {
    ar: [
      { title: "نُعرّف المنتج", desc: "المشكلة، المستخدم، والنجاح المحدد — نحدّد ما يخرج في النسخة الأولى وما يؤجَّل." },
      { title: "نرسم التجربة", desc: "مسارات استخدام ومخططات تفاعلية يمكنك تجربتها بيدك قبل التطوير." },
      { title: "نُصمّم الواجهة", desc: "نظام بصري متسق يليق بعلامتك ومريح للاستخدام اليومي." },
      { title: "نُطوّر ونختبر", desc: "بناء متدرّج مع اختبار على أجهزة حقيقية وحالات واقعية." },
      { title: "نُطلق ونُحسّن", desc: "نشر في المتاجر، ثم مراقبة الاستخدام الفعلي وتحسين مستمر." },
    ],
    en: [
      { title: "Define the product", desc: "The problem, the user and a defined success — we agree what ships in v1 and what waits." },
      { title: "Shape the experience", desc: "User flows and interactive prototypes you can try with your own hands before development." },
      { title: "Design the interface", desc: "A consistent visual system worthy of your brand and comfortable for daily use." },
      { title: "Build & test", desc: "Incremental builds, tested on real devices in realistic conditions." },
      { title: "Launch & improve", desc: "Store release, then watching real usage and improving continuously." },
    ],
  },
  tech: {
    ar: ["React Native", "Flutter", "Swift", "Kotlin", "Node.js", "Firebase", "PostgreSQL"],
    en: ["React Native", "Flutter", "Swift", "Kotlin", "Node.js", "Firebase", "PostgreSQL"],
  },
  benefits: {
    ar: [
      { title: "قاعدة كود واحدة، منصتان", desc: "حيث يناسب المشروع، نبنى مرة واحدة بجودة عالية على iOS و Android معًا." },
      { title: "سرعة في الوصول للسوق", desc: "عمليات مرتّبة ونطاق مُحكم يوصلان فكرتك للمستخدمين مبكرًا." },
      { title: "قابلية توسّع من اليوم الأول", desc: "بنية تقنية لا تنهار حين ينجح التطبيق — بل تستعدّ لنجاحه." },
      { title: "قرارات مبنية على الاستخدام", desc: "قياس داخل التطبيق يخبرنا بما يستخدمه الناس فعلًا، فنطوّر ما يهم." },
    ],
    en: [
      { title: "One codebase, two platforms", desc: "Where the project allows it, we build once with high quality on both iOS and Android." },
      { title: "Speed to market", desc: "Orderly process and disciplined scope bring your idea to users early." },
      { title: "Scalable from day one", desc: "A technical base that does not collapse when the app succeeds — it prepares for it." },
      { title: "Decisions based on usage", desc: "In-app measurement tells us what people actually use, so we improve what matters." },
    ],
  },
  faq: {
    ar: [
      { q: "هل تطبيق واحد يكفي لمتجرَي Apple وGoogle؟", a: "في معظم الحالات نعم — نبني بقاعدة واحدة تعمل بجودة عالية على المنصتين. وحين تتطلب ميزة معيّنة تطويرًا أصليًا، نوضّح ذلك بشفافية مع خياراته." },
      { q: "كم تبلغ تكلفة تطوير تطبيق؟", a: "تعتمد على النطاق: عدد الشاشات، التعقيد الوظيفي، والبنية الخلفية. لهذا نبدأ بمحادثة تعريفية ثم نُقدّم عرضًا مفصّلًا يوضّح ماذا تدفع مقابل ماذا." },
      { q: "ماذا بعد نشر التطبيق؟", a: "الرعاية المستمرة جزء من جدية العمل: تحديثات للأنظمة الجديدة، معالجة ملاحظات المستخدمين، وتحسينات مبنية على بيانات الاستخدام. نتفق على إيقاعها معك." },
      { q: "هل تساعدون في متطلبات المتاجر؟", a: "نعم، من حسابات المطورين إلى سياسات النشر ومراجعة التطبيق — نرافقك حتى القبول." },
      { q: "هل تعملون على تحديث تطبيق قائم؟", a: "نعم بعد تقييم تقني للكود الحالي. إن كان الأساس سليمًا نبني عليه، وإن كان العبء أكبر من قيمته سنخبرك بصراحة ونقترح البديل." },
    ],
    en: [
      { q: "Is one app enough for both Apple and Google stores?", a: "In most cases, yes — we build on a single base that performs well on both platforms. When a specific feature truly requires native development, we say so transparently, with its options." },
      { q: "How much does app development cost?", a: "It depends on scope: number of screens, functional complexity and backend needs. That is why we start with a discovery conversation, then send a detailed proposal showing exactly what you pay for." },
      { q: "What happens after the app is published?", a: "Ongoing care is part of serious work: updates for new OS versions, handling user feedback and improvements based on usage data. We agree on its rhythm together." },
      { q: "Do you help with store requirements?", a: "Yes — from developer accounts to publishing policies and app review, we stay with you until acceptance." },
      { q: "Do you update existing apps?", a: "Yes, after a technical assessment of the current code. If the foundation is sound we build on it; if the burden outweighs its value we will tell you honestly and propose the alternative." },
    ],
  },
};
