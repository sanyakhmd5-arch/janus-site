/**
 * Digital Systems page — Task 29 full-page content (bilingual AR/EN).
 * Arabic is the primary language; English translations adapt naturally.
 * All copy follows the approved JANUS tone. Numbers in the hero/dashboard
 * are illustrative interface data only.
 */
import type { L } from "@/lib/i18n";

export const DS_PAGE = {
  /* ── Hero ── */
  heroLines: [
    { ar: "كل عمليات شركتك..", en: "All your company's operations —" } as L<string>,
    { ar: "في نظام واحد، صُمّم لأجلك.", en: "in one system, designed for you." } as L<string>,
  ],
  heroDesc: {
    ar: "نصمم ونطور حلولًا برمجية مخصصة لطبيعة أعمالك، تربط المبيعات والمخزون والعملاء والفرق والتقارير في منظومة واحدة، لتدير أعمالك بوضوح وتحكم أكبر.",
    en: "We design and develop software solutions tailored to the nature of your business — connecting sales, inventory, customers, teams and reports in one integrated system, so you run your business with clarity and greater control.",
  } as L<string>,
  heroCtaPrimary: { ar: "ابدأ مشروعك", en: "Start Your Project" } as L<string>,
  heroCtaSecondary: { ar: "اكتشف الأنظمة", en: "Explore the Systems" } as L<string>,

  /* ── Trust / value strip ── */
  trust: [
    { key: "custom", label: { ar: "أنظمة مخصصة حسب طبيعة عملك", en: "Custom systems for the way you work" } as L<string> },
    { key: "integrated", label: { ar: "تكامل كامل بين عملياتك", en: "Full integration across your operations" } as L<string> },
    { key: "scalable", label: { ar: "قابلية التطوير مع نمو شركتك", en: "Built to scale as your company grows" } as L<string> },
    { key: "support", label: { ar: "دعم فني وتطوير مستمر", en: "Ongoing support and development" } as L<string> },
  ],

  /* ── The problem ── */
  problemKicker: { ar: "التحدي", en: "The challenge" } as L<string>,
  problemHeadline: {
    ar: "معظم الشركات لا ينقصها العمل... بل تحتاج إلى طريقة أفضل لإدارته.",
    en: "Most companies don't lack work — they need a better way to run it.",
  } as L<string>,
  problemSub: {
    ar: "حين تعمل المبيعات والمخزون والحجوزات والفرق عبر أدوات منفصلة، تتكرر البيانات وتتبعثر التفاصيل، ويصبح من الصعب تكوين صورة واضحة عن كل ما يحدث داخل الشركة.",
    en: "When sales, inventory, bookings and teams run through separate tools, data gets duplicated, details scatter, and it becomes hard to form a clear picture of everything happening inside the company.",
  } as L<string>,
  challengeLabel: { ar: "أين يظهر التشتّت؟", en: "Where fragmentation shows" } as L<string>,
  challenges: [
    { ar: "بيانات موزعة بين جداول وبرامج ومحادثات.", en: "Data spread across spreadsheets, apps and chats." } as L<string>,
    { ar: "إدخال المعلومة نفسها في أكثر من مكان.", en: "The same information entered in more than one place." } as L<string>,
    { ar: "صعوبة متابعة الطلبات والمخزون في الوقت المناسب.", en: "Difficulty tracking orders and inventory on time." } as L<string>,
    { ar: "تقارير متفرقة لا تمنح الإدارة صورة موحدة.", en: "Scattered reports that give management no unified picture." } as L<string>,
  ],
  solutionKicker: { ar: "الحل مع JANUS", en: "The JANUS solution" } as L<string>,
  solutionTitle: { ar: "منظومة واحدة تربط كل عملياتك.", en: "One system connecting all your operations." } as L<string>,
  solutionText: {
    ar: "نصمم نظامًا برمجيًا مخصصًا يجمع العمليات التي يحتاجها نشاطك، ويربط البيانات وسير العمل بين الأقسام في بيئة واحدة، بصلاحيات وتقارير تناسب طريقة عملك.",
    en: "We design custom software that gathers the operations your activity needs — linking data and workflow across departments in one environment, with permissions and reports that fit the way you work.",
  } as L<string>,
  solutionNodes: [
    { key: "sales", label: { ar: "المبيعات ونقاط البيع", en: "Sales & POS" } as L<string> },
    { key: "stock", label: { ar: "المخزون والمستودعات", en: "Inventory & Warehouses" } as L<string> },
    { key: "clients", label: { ar: "إدارة العملاء", en: "Customer Management" } as L<string> },
    { key: "bookings", label: { ar: "الحجوزات والمواعيد", en: "Bookings & Appointments" } as L<string> },
    { key: "reports", label: { ar: "التقارير والتحليلات", en: "Reports & Analytics" } as L<string> },
    { key: "teams", label: { ar: "إدارة العمليات والفرق", en: "Operations & Teams" } as L<string> },
  ],

  /* ── Systems we build (Task 33: showcase cards with custom 3D illustrations;
     decorative numbering removed by explicit user request — no `num` here) ── */
  systemsKicker: { ar: "الأنظمة", en: "The systems" } as L<string>,
  systemsHeadline: { ar: "أنظمة نصممها حسب احتياج أعمالك.", en: "Systems designed around what your business needs." } as L<string>,
  systemsSub: {
    ar: "لكل نشاط طريقة عمل مختلفة، لذلك لا نعتمد قالبًا واحدًا للجميع. نحدد احتياجاتك ونبني الأنظمة التي تساعدك على إدارة عملياتك بكفاءة.",
    en: "Every business works differently, so we never force one template on everyone. We define your needs, then build the systems that help you run your operations efficiently.",
  } as L<string>,
  systems: [
    {
      key: "inventory",
      img: "/images/digital-systems/inventory-management.png",
      title: { ar: "إدارة المخزون والمستودعات", en: "Inventory & Warehouse Management" } as L<string>,
      desc: {
        ar: "متابعة الأصناف والكميات وحركة المخزون والتنبيهات، مع ربط البيانات بالمبيعات والعمليات ذات الصلة.",
        en: "Track items, quantities, stock movement and alerts — with data linked to sales and related operations.",
      } as L<string>,
      alt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لنظام إدارة المخزون والمستودعات، بلوحة بيانات الأصناف والكميات",
        en: "3D illustration of the inventory and warehouse management system with an items and quantities dashboard",
      } as L<string>,
    },
    {
      key: "pos",
      img: "/images/digital-systems/pos-sales.png",
      title: { ar: "المبيعات ونقاط البيع (POS)", en: "Sales & Point of Sale (POS)" } as L<string>,
      desc: {
        ar: "إدارة عمليات البيع والطلبات والفواتير، وربط نقاط البيع بالمخزون والتقارير.",
        en: "Manage selling, orders and invoicing — with POS terminals connected to inventory and reports.",
      } as L<string>,
      alt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لنظام المبيعات ونقاط البيع، بشاشة عمليات البيع والفواتير",
        en: "3D illustration of the sales and point-of-sale system with a sales terminal screen",
      } as L<string>,
    },
    {
      key: "booking",
      img: "/images/digital-systems/booking-management.png",
      title: { ar: "أنظمة الحجوزات والمواعيد", en: "Bookings & Appointments" } as L<string>,
      desc: {
        ar: "تنظيم الحجوزات والجداول والمواعيد وإدارة بيانات العملاء والتنبيهات.",
        en: "Organize bookings, schedules and appointments — with customer records and notifications.",
      } as L<string>,
      alt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لنظام الحجوزات والمواعيد، بجدول الحجوزات والتقويم",
        en: "3D illustration of the bookings and appointments system with a schedule calendar",
      } as L<string>,
    },
    {
      key: "crm",
      img: "/images/digital-systems/crm-management.png",
      title: { ar: "إدارة العملاء (CRM)", en: "Customer Management (CRM)" } as L<string>,
      desc: {
        ar: "تنظيم بيانات العملاء ومتابعة التواصل والطلبات وسجل التعاملات.",
        en: "Organize customer data and follow up on communication, orders and relationship history.",
      } as L<string>,
      alt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لنظام إدارة العملاء، بلوحة بيانات العملاء وسجل التعاملات",
        en: "3D illustration of the customer management system with a clients dashboard",
      } as L<string>,
    },
    {
      key: "hr",
      img: "/images/digital-systems/human-resources.png",
      title: { ar: "إدارة الموارد البشرية", en: "HR Management" } as L<string>,
      desc: {
        ar: "تنظيم بيانات الموظفين والدوام والرواتب والإجازات والإجراءات الداخلية وفق نطاق النظام المطلوب.",
        en: "Organize employee records, attendance, payroll, leave and internal procedures within the required system scope.",
      } as L<string>,
      alt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لنظام إدارة الموارد البشرية، ببيانات الموظفين والدوام والرواتب",
        en: "3D illustration of the HR management system with employee, attendance and payroll data",
      } as L<string>,
    },
    {
      key: "operations",
      img: "/images/digital-systems/operations-teams.png",
      title: { ar: "إدارة العمليات والفرق", en: "Operations & Team Management" } as L<string>,
      desc: {
        ar: "متابعة المهام وسير العمل والموافقات والعمليات اليومية بين فرق العمل.",
        en: "Track tasks, workflows, approvals and daily operations across your teams.",
      } as L<string>,
      alt: {
        ar: "رسم توضيحي ثلاثي الأبعاد لنظام إدارة العمليات والفرق، بمتابعة المهام وسير العمل",
        en: "3D illustration of the operations and teams system with task and workflow tracking",
      } as L<string>,
    },
  ],

  /* ── System capabilities — connected digital architecture (section 4) ── */
  capabilitiesKicker: { ar: "القدرات", en: "Capabilities" } as L<string>,
  capabilitiesHeadline: { ar: "ما الذي يمكن أن تتضمنه منظومتك؟", en: "What can your system include?" } as L<string>,
  capabilitiesSub: {
    ar: "نبني وظائف النظام وفق احتياجات التشغيل الفعلية، ونحدد معك الأدوات والصلاحيات والتكاملات المطلوبة.",
    en: "We build system functions around real operational needs — and define the tools, permissions and integrations with you.",
  } as L<string>,
  /* Four capability panels + three architecture panels orbit one central
     digital core (the 3D crystal at the heart of the connected network). */
  capabilitiesNetwork: [
    {
      key: "control",
      kind: "capability",
      title: { ar: "التحكم والصلاحيات", en: "Control & permissions" } as L<string>,
      desc: {
        ar: "أدوار المستخدمين، الصلاحيات الدقيقة وربط الفروع والأقسام.",
        en: "User roles, granular permissions and linking branches and departments.",
      } as L<string>,
    },
    {
      key: "visibility",
      kind: "capability",
      title: { ar: "الرؤية والتقارير", en: "Visibility & reporting" } as L<string>,
      desc: {
        ar: "لوحات تحكم، مؤشرات أداء وتقارير مخصصة.",
        en: "Dashboards, performance indicators and custom reports.",
      } as L<string>,
    },
    {
      key: "automation",
      kind: "capability",
      title: { ar: "الأتمتة والتشغيل", en: "Automation & operations" } as L<string>,
      desc: {
        ar: "تنبيهات، إجراءات آلية ومزامنة البيانات.",
        en: "Alerts, automated actions and data synchronization.",
      } as L<string>,
    },
    {
      key: "integration",
      kind: "capability",
      title: { ar: "التكامل وإدارة البيانات", en: "Integration & data management" } as L<string>,
      desc: {
        ar: "ربط الأنظمة عبر APIs وترحيل البيانات الحالية.",
        en: "Connecting systems via APIs and migrating existing data.",
      } as L<string>,
    },
    {
      key: "arch-access",
      kind: "architecture",
      title: { ar: "الوصول والصلاحيات", en: "Access & permissions" } as L<string>,
      desc: { ar: "المستخدمون والأدوار والتحكم.", en: "Users, roles and control." } as L<string>,
    },
    {
      key: "arch-operations",
      kind: "architecture",
      title: { ar: "طبقة العمليات", en: "Operations layer" } as L<string>,
      desc: {
        ar: "المبيعات والمخزون والحجوزات والعملاء والفرق.",
        en: "Sales, inventory, bookings, customers and teams.",
      } as L<string>,
    },
    {
      key: "arch-data",
      kind: "architecture",
      title: { ar: "البيانات والتكاملات", en: "Data & integrations" } as L<string>,
      desc: { ar: "التقارير والمزامنة وربط APIs.", en: "Reports, sync and API connections." } as L<string>,
    },
  ],
  capabilitiesValueStrip: [
    { key: "flexible", label: { ar: "مرن وقابل للتخصيص.", en: "Flexible and customizable." } as L<string> },
    { key: "integrated", label: { ar: "متكامل مع أنظمتك الحالية.", en: "Integrated with your existing systems." } as L<string> },
    { key: "scalable", label: { ar: "قابل للتطوير مع نمو أعمالك.", en: "Scalable as your business grows." } as L<string> },
  ],

  /* ── Benefits ── */
  benefitsKicker: { ar: "القيمة", en: "The value" } as L<string>,
  benefitsHeadline: {
    ar: "ما الذي يتغير عندما تعمل أعمالك من خلال منظومة واحدة؟",
    en: "What changes when your business runs through one system?",
  } as L<string>,
  benefits: [
    {
      key: "efficiency",
      title: { ar: "كفاءة أعلى", en: "Higher efficiency" } as L<string>,
      desc: {
        ar: "تقليل الوقت المستهلك في التنقل بين الأدوات والمهام المتكررة.",
        en: "Less time lost switching between tools and repeating manual tasks.",
      } as L<string>,
    },
    {
      key: "decisions",
      title: { ar: "قرارات أسرع", en: "Faster decisions" } as L<string>,
      desc: {
        ar: "بيانات منظمة وتقارير تساعد الإدارة على فهم الوضع واتخاذ قرارات أوضح.",
        en: "Organized data and reports that help management understand the situation and make clearer decisions.",
      } as L<string>,
    },
    {
      key: "control",
      title: { ar: "تحكم أفضل", en: "Better control" } as L<string>,
      desc: {
        ar: "رؤية أوسع للعمليات والمخزون والطلبات وأداء الفرق.",
        en: "A wider view of operations, inventory, orders and team performance.",
      } as L<string>,
    },
    {
      key: "flexibility",
      title: { ar: "مرونة في التطوير", en: "Flexible growth" } as L<string>,
      desc: {
        ar: "إمكانية تطوير النظام وإضافة وظائف جديدة مع تغير احتياجات العمل.",
        en: "The ability to develop the system and add new functions as business needs change.",
      } as L<string>,
    },
  ],

  /* ── Journey / how we build ── */
  journeyKicker: { ar: "طريقة البناء", en: "How we build" } as L<string>,
  journeyHeadline: { ar: "من فهم أعمالك إلى تشغيل منظومتك.", en: "From understanding your business to launching your system." } as L<string>,
  journeySub: {
    ar: "نتبع مراحل واضحة تضمن أن النظام يُبنى حول احتياجك الفعلي، وليس حول قالب جاهز.",
    en: "We follow clear stages that ensure the system is built around your actual needs — not around a ready-made template.",
  } as L<string>,
  journey: [
    {
      title: { ar: "تحليل وفهم العمليات", en: "Analysis & understanding" } as L<string>,
      desc: {
        ar: "نفهم طبيعة نشاطك ونحدد التحديات والاحتياجات وسير العمل الحالي.",
        en: "We understand the nature of your activity and map the challenges, needs and current workflow.",
      } as L<string>,
    },
    {
      title: { ar: "تخطيط الحل وتصميمه", en: "Solution planning & design" } as L<string>,
      desc: {
        ar: "نحدد مكونات النظام ونصمم تجربة الاستخدام والواجهات قبل التطوير.",
        en: "We define the system's components and design the user experience and interfaces before development.",
      } as L<string>,
    },
    {
      title: { ar: "التطوير والبرمجة", en: "Development & engineering" } as L<string>,
      desc: {
        ar: "نبني الوظائف الأساسية ونربط مكونات النظام تدريجيًا.",
        en: "We build the core functions and connect the system's components step by step.",
      } as L<string>,
    },
    {
      title: { ar: "الاختبار والتحقق", en: "Testing & verification" } as L<string>,
      desc: {
        ar: "نختبر الوظائف والتكاملات والصلاحيات ونعالج المشكلات قبل الإطلاق.",
        en: "We test functions, integrations and permissions, and resolve issues before launch.",
      } as L<string>,
    },
    {
      title: { ar: "التشغيل والتدريب", en: "Launch & training" } as L<string>,
      desc: {
        ar: "نجهز النظام للتشغيل ونساعد فريقك على استخدامه ونقل البيانات حسب نطاق المشروع.",
        en: "We prepare the system for operation, help your team adopt it, and migrate data within the project scope.",
      } as L<string>,
    },
    {
      title: { ar: "الدعم والتطوير", en: "Support & development" } as L<string>,
      desc: {
        ar: "نقدم الدعم والتطوير المتفق عليهما لمواكبة احتياجات العمل المستقبلية.",
        en: "We deliver the agreed support and development to keep up with your future business needs.",
      } as L<string>,
    },
  ],

  /* ── Technology stack ── */
  techKicker: { ar: "التقنيات", en: "Technology" } as L<string>,
  techHeadline: {
    ar: "تقنيات نبني بها حلولًا موثوقة وقابلة للتطوير.",
    en: "Technologies we build reliable, scalable solutions with.",
  } as L<string>,
  techSub: {
    ar: "نختار التقنيات المناسبة لطبيعة النظام ومتطلبات الأداء والتوسع والتكامل.",
    en: "We choose technologies that fit the nature of the system and its performance, scaling and integration requirements.",
  } as L<string>,
  techNote: {
    ar: "نطاق التقنيات يُحدَّد وفق متطلبات كل مشروع.",
    en: "The stack is defined by each project's requirements.",
  } as L<string>,

  /* ── Why JANUS ── */
  whyKicker: { ar: "لماذا جانوس", en: "Why JANUS" } as L<string>,
  whyHeadline: { ar: "لماذا JANUS؟", en: "Why JANUS?" } as L<string>,
  whySub: {
    ar: "لا نبدأ من برنامج جاهز ونحاول تكييفه مع عملك. نبدأ من فهم احتياجاتك، ثم نصمم ونطور الحل الذي يناسب طريقة تشغيل شركتك.",
    en: "We don't start from ready-made software and try to adapt it to your business. We start from understanding your needs — then design and build the solution that fits the way your company runs.",
  } as L<string>,
  why: [
    {
      key: "first",
      title: { ar: "نفهم أعمالك أولًا", en: "We understand your business first" } as L<string>,
      desc: {
        ar: "نبدأ من العمليات والاحتياجات الفعلية قبل تحديد الحل التقني.",
        en: "We start from actual operations and needs before choosing the technical solution.",
      } as L<string>,
    },
    {
      key: "tailored",
      title: { ar: "حل مصمم حسب احتياجك", en: "A solution designed around your needs" } as L<string>,
      desc: {
        ar: "نحدد وظائف النظام وتجربة استخدامه وفق طبيعة نشاطك.",
        en: "We define the system's functions and user experience around the nature of your activity.",
      } as L<string>,
    },
    {
      key: "scalable",
      title: { ar: "منظومة قابلة للتوسع", en: "A system built to scale" } as L<string>,
      desc: {
        ar: "نراعي إمكانية إضافة وظائف وتطوير النظام مع نمو احتياجاتك.",
        en: "We account for adding functions and developing the system as your needs grow.",
      } as L<string>,
    },
    {
      key: "partner",
      title: { ar: "شراكة خلال التنفيذ", en: "A partner through delivery" } as L<string>,
      desc: {
        ar: "نتابع مراحل التطوير والاختبار والتشغيل والدعم وفق نطاق المشروع.",
        en: "We follow the development, testing, launch and support stages within the project scope.",
      } as L<string>,
    },
  ],

  /* ── FAQ ── */
  faqKicker: { ar: "أسئلة شائعة", en: "FAQ" } as L<string>,
  faqHeadline: { ar: "أسئلة شائعة حول تطوير الأنظمة الرقمية.", en: "Frequently asked questions about digital systems." } as L<string>,
  faq: [
    {
      q: { ar: "هل تصممون النظام بالكامل حسب طبيعة شركتنا؟", en: "Do you design the entire system around our company's nature?" } as L<string>,
      a: {
        ar: "نعم، نبدأ بفهم طريقة العمل والاحتياجات، ثم نحدد وظائف النظام وتصميمه ونطاق تطويره بما يناسب نشاطك.",
        en: "Yes. We start by understanding how you work and what you need, then define the system's functions, design and development scope to fit your activity.",
      } as L<string>,
    },
    {
      q: { ar: "هل يمكن ربط النظام بأدوات أخرى نستخدمها؟", en: "Can the system connect to other tools we already use?" } as L<string>,
      a: {
        ar: "يمكن دراسة ربط النظام بالأدوات والخدمات الحالية وفق الإمكانات التقنية ووسائل التكامل المتاحة.",
        en: "We can study connecting the system to your existing tools and services, based on technical feasibility and the integration options available.",
      } as L<string>,
    },
    {
      q: { ar: "ماذا عن بياناتنا القديمة؟", en: "What about our existing data?" } as L<string>,
      a: {
        ar: "نراجع مصادر البيانات وصيغها، ثم نحدد آلية ترحيل مناسبة بعد تقييمها والاتفاق على خطوات التنفيذ.",
        en: "We review your data sources and formats, then define a suitable migration approach after assessment and agreement on the execution steps.",
      } as L<string>,
    },
    {
      q: { ar: "هل يمكن إضافة وظائف جديدة مستقبلًا؟", en: "Can new functions be added in the future?" } as L<string>,
      a: {
        ar: "نراعي قابلية التطوير عند تصميم الحل، ويمكن توسيع النظام وفق المتطلبات الجديدة ونطاق العمل.",
        en: "We design with extensibility in mind — the system can be expanded according to new requirements and scope of work.",
      } as L<string>,
    },
    {
      q: { ar: "هل توفرون التدريب والدعم الفني؟", en: "Do you provide training and technical support?" } as L<string>,
      a: {
        ar: "يمكن تضمين التدريب والدعم في نطاق المشروع وفق احتياجات فريقك واتفاق التنفيذ.",
        en: "Training and support can be included in the project scope, based on your team's needs and the execution agreement.",
      } as L<string>,
    },
  ],

  /* ── Final CTA ── */
  ctaKicker: { ar: "الخطوة التالية", en: "Next step" } as L<string>,
  ctaHeadline: { ar: "جاهز لبناء نظام يناسب أعمالك؟", en: "Ready to build a system that fits your business?" } as L<string>,
  ctaSub: {
    ar: "دعنا نفهم طريقة عمل شركتك، ونحدد كيف يمكن لمنظومة رقمية مخصصة أن تجعل عملياتك أكثر ترابطًا ووضوحًا.",
    en: "Let us understand how your company works — and define how a custom digital system can make your operations more connected and clear.",
  } as L<string>,
  ctaBtn: { ar: "ابدأ مشروعك الآن.", en: "Start your project now." } as L<string>,
};
