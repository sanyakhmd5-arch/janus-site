import type { ServiceContent } from "./types";

export const digitalSystems: ServiceContent = {
  slug: "digital-systems",
  num: "04",
  kind: "build",
  visual: "systems",
  name: { ar: "تطوير الأنظمة الرقمية", en: "Digital Systems Development" },
  shortName: { ar: "الأنظمة الرقمية", en: "Digital Systems" },
  tagline: {
    ar: "أنظمة رقمية مخصّصة تُبسّط العمليات وتحسّن سير العمل.",
    en: "Custom digital systems that simplify operations and improve workflows.",
  },
  heroTitle: {
    ar: "كل عمليات شركتك.. في نظام واحد، صُمّم لأجلك.",
    en: "All your company's operations — in one system, designed for you.",
  },
  intro: {
    ar: [
      "خلف كل نشاط ناجح عملياتُ يومية تُدار — غالبًا على جداول بيانات ومحادثات وذاكرة أشخاص. نبني الأنظمة الرقمية التي تُحوّل تلك العمليات إلى سير عمل واضح: من نقاط البيع والمخازن، إلى أنظمة الحجز والإدارة ولوحات المتابعة.",
      "لا نبيع برمجيات جاهزة نُزيّنها بشعارك. نبدأ من طريقة عملك الفعلية، ثم نبني نظامًا يحترمها ويُحسّنها — بأدوار وصلاحيات وتقارير تجعل صاحب القرار يرى عمله كاملًا لأول مرة.",
    ],
    en: [
      "Behind every successful business there are daily operations — usually run on spreadsheets, chat messages and people's memory. We build the digital systems that turn those operations into clear workflow: from point of sale and inventory to booking, management and dashboards.",
      "We do not sell off-the-shelf software decorated with your logo. We start from how you actually work, then build a system that respects and improves it — with roles, permissions and reports that let a decision-maker see their whole operation clearly for the first time.",
    ],
  },
  provides: {
    ar: [
      { title: "أنظمة نقاط البيع والكاشير", desc: "بيع سريع في الفرع، مع إدارة طلبات وربط مباشر بالمخزون والفاتورة." },
      { title: "أنظمة المخازن والمخزون", desc: "معرفة دقيقة بما تملكه: أصناف، كميات، تنبيهات نفاد، وحركة مخزنية موثّقة." },
      { title: "أنظمة الحجز والمواعيد", desc: "حجوزات عملاء موثّقة مع تقويم واضح وتنبيهات تلقائية للطرفين." },
      { title: "لوحات الإدارة والمتابعة", desc: "مؤشرات أداء حيّة تجمع بياناتك في مكان واحد قابل للفهم والقرار." },
      { title: "أدوات داخلية للفِرق", desc: "أدوات مخصّصة تُنهي التشتّت: مهام، موافقات، وتوثيق داخلي." },
      { title: "التكامل بين الأنظمة", desc: "ربط أدواتك الحالية لتتحدث مع بعضها بدل أن تتكرر البيانات في كل مكان." },
    ],
    en: [
      { title: "POS & cashier systems", desc: "Fast in-store selling, with order management and a direct link to inventory and invoicing." },
      { title: "Inventory & warehouse systems", desc: "Exact knowledge of what you own: items, quantities, low-stock alerts and documented movement." },
      { title: "Booking & appointment systems", desc: "Recorded customer bookings with a clear calendar and automatic reminders for both sides." },
      { title: "Management dashboards", desc: "Live KPIs that gather your data in one place you can understand and act on." },
      { title: "Internal team tools", desc: "Custom tools that end the scatter: tasks, approvals and internal documentation." },
      { title: "Systems integration", desc: "Connecting your existing tools so they talk to each other, instead of data being duplicated everywhere." },
    ],
  },
  capabilities: {
    ar: [
      "أنظمة نقاط البيع (POS)",
      "إدارة المخزون",
      "أنظمة الحجز والمواعيد",
      "لوحات تحكّم ومؤشرات أداء",
      "إدارة الصلاحيات والأدوار",
      "تقارير مخصّصة",
      "تكامل واجهات API",
      "ترحيل البيانات",
      "العمل دون اتصال ثم المزامنة",
      "دعم تقني مستمر",
    ],
    en: [
      "Point of sale (POS)",
      "Inventory management",
      "Booking & scheduling",
      "Dashboards & KPIs",
      "Roles & permissions",
      "Custom reporting",
      "API integrations",
      "Data migration",
      "Offline-first with sync",
      "Ongoing technical support",
    ],
  },
  useCases: {
    ar: [
      { title: "متجر يبيع في أكثر من قناة", desc: "نقطة بيع ومخزون يتحدثان مع المتجر الإلكتروني — رصيد واحد حقيقي في كل مكان." },
      { title: "عيادة أو مركز خدمة", desc: "حجز مواعيد، ملفات عملاء، وتذكيرات تقلّل الغياب وتنظّم اليوم." },
      { title: "شركة تُدار على جداول البيانات", desc: "الانتقال من ملفات متضاربة إلى نظام واحد بصلاحيات وتقارير موثوقة." },
      { title: "عمليات ميدانية", desc: "تطبيق/نظام للفرق الميدانية: مهام، زيارات، وتقارير لحظية من الموقع." },
    ],
    en: [
      { title: "A store selling on multiple channels", desc: "POS and inventory talking to the online store — one true stock balance everywhere." },
      { title: "A clinic or service centre", desc: "Appointments, client records and reminders that reduce no-shows and organize the day." },
      { title: "A company run on spreadsheets", desc: "The move from conflicting files to one system with permissions and trustworthy reports." },
      { title: "Field operations", desc: "A system for field teams: tasks, visits and live reporting from the site." },
    ],
  },
  process: {
    ar: [
      { title: "نفهم العمليات", desc: "نجلس مع من يمارس العمل اليومي — لا من يراقبه من بعيد — ونرسم العملية كما هي فعلًا." },
      { title: "نُصمّم الحل", desc: "نموذج قابل للتجربة قبل البناء، حتى ترى النظام وتلمسه قبل إنفاق كامل الميزانية." },
      { title: "نبني تدريجيًا", desc: "إصدارات قصيرة تعمل مبكرًا، ونستقبل الملاحظات من مستخدمين حقيقيين." },
      { title: "نُرحّل وندرّب", desc: "نقل بياناتك القديمة بأمان، وتدريب فريقك حتى يصبح النظام ملك يديهم." },
      { title: "نبقى معك", desc: "دعم وتطوير مستمر — النظام الحيّ يكبر مع عملك أو يصبح عبئًا." },
    ],
    en: [
      { title: "Understand the operations", desc: "We sit with the people who do the work daily — not those who watch from afar — and map the process as it truly is." },
      { title: "Design the solution", desc: "A working prototype before the build, so you see and touch the system before full budget is spent." },
      { title: "Build incrementally", desc: "Short releases that work early, with feedback from real users." },
      { title: "Migrate & train", desc: "Safe transfer of your existing data, and training until the system lives in your team's hands." },
      { title: "Stay with you", desc: "Ongoing support and development — a living system grows with your business or becomes a burden." },
    ],
  },
  tech: {
    ar: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "SQLite", "REST / GraphQL APIs"],
    en: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "SQLite", "REST / GraphQL APIs"],
  },
  benefits: {
    ar: [
      { title: "رؤية كاملة لعملياتك", desc: "تقارير حيّة وصادقة — تعرف ما لديك وما يحدث دون انتظار نهاية الشهر." },
      { title: "أخطاء أقل", desc: "النظام لا ينسى ولا يُخطئ في الجمع — ينهي أخطاء الإدخال اليدوي المتكررة." },
      { title: "وقتٌ يستردّه فريقك", desc: "كل دقيقة تُصرف في العمل اليدوي المتكرر هي دقيقة مأخوذة من العمل المهم." },
      { title: "ملكية كاملة", desc: "النظام ملك لك: بياناتك عندك، ومصدره لك، وتطويره بيدك متى شئت." },
    ],
    en: [
      { title: "Full visibility of operations", desc: "Live, honest reports — know what you have and what is happening without waiting for month-end." },
      { title: "Fewer errors", desc: "The system does not forget and does not miscount — ending repeated manual-entry mistakes." },
      { title: "Time your team reclaims", desc: "Every minute spent on repetitive manual work is a minute taken from the work that matters." },
      { title: "Complete ownership", desc: "The system is yours: your data, your source code, and development whenever you choose." },
    ],
  },
  faq: {
    ar: [
      { q: "هل تصممون النظام بالكامل حسب طبيعة شركتنا؟", a: "نعم، نبدأ بفهم طريقة العمل والاحتياجات، ثم نحدد وظائف النظام وتصميمه ونطاق تطويره بما يناسب نشاطك." },
      { q: "هل يمكن ربط النظام بأدوات أخرى نستخدمها؟", a: "يمكن دراسة ربط النظام بالأدوات والخدمات الحالية وفق الإمكانات التقنية ووسائل التكامل المتاحة." },
      { q: "ماذا عن بياناتنا القديمة؟", a: "نراجع مصادر البيانات وصيغها، ثم نحدد آلية ترحيل مناسبة بعد تقييمها والاتفاق على خطوات التنفيذ." },
      { q: "هل يمكن إضافة وظائف جديدة مستقبلًا؟", a: "نراعي قابلية التطوير عند تصميم الحل، ويمكن توسيع النظام وفق المتطلبات الجديدة ونطاق العمل." },
      { q: "هل توفرون التدريب والدعم الفني؟", a: "يمكن تضمين التدريب والدعم في نطاق المشروع وفق احتياجات فريقك واتفاق التنفيذ." },
    ],
    en: [
      { q: "Do you design the entire system around our company's nature?", a: "Yes. We start by understanding how you work and what you need, then define the system's functions, design and development scope to fit your activity." },
      { q: "Can the system connect to other tools we already use?", a: "We can study connecting the system to your existing tools and services, based on technical feasibility and the integration options available." },
      { q: "What about our existing data?", a: "We review your data sources and formats, then define a suitable migration approach after assessment and agreement on the execution steps." },
      { q: "Can new functions be added in the future?", a: "We design with extensibility in mind — the system can be expanded according to new requirements and scope of work." },
      { q: "Do you provide training and technical support?", a: "Training and support can be included in the project scope, based on your team's needs and the execution agreement." },
    ],
  },
};
