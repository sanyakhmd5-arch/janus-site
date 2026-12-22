import type { L } from "@/lib/i18n";

export const CONTACT = {
  heroTitle: { ar: "لنبنِ ما هو قادم.", en: "Let's build what's next." } as L<string>,
  heroCopy: {
    ar: "أخبرنا عمّا تبنيه، وإلى أين تريد أن تصل، وكيف يمكننا المساعدة.",
    en: "Tell us what you're building, where you want to go, and how we can help.",
  } as L<string>,
  formTitle: { ar: "ابدأ مشروعك", en: "Start a Project" } as L<string>,
  formCopy: {
    ar: "نموذج واحد لكل الاستفسارات — بلا أسئلة غير ضرورية. نرد على كل رسالة تصل إلينا.",
    en: "One form for every inquiry — no unnecessary questions. We reply to every message that reaches us.",
  } as L<string>,
  fields: {
    name: { ar: "الاسم", en: "Name" } as L<string>,
    namePh: { ar: "اسمك الكامل", en: "Your full name" } as L<string>,
    email: { ar: "البريد الإلكتروني", en: "Email" } as L<string>,
    emailPh: { ar: "name@company.com", en: "name@company.com" } as L<string>,
    phone: { ar: "الهاتف", en: "Phone" } as L<string>,
    phonePh: { ar: "اختياري", en: "Optional" } as L<string>,
    company: { ar: "الشركة", en: "Company" } as L<string>,
    companyPh: { ar: "اختياري", en: "Optional" } as L<string>,
    service: { ar: "الخدمة المطلوبة", en: "Service Required" } as L<string>,
    servicePh: { ar: "اختر خدمة", en: "Select a service" } as L<string>,
    details: { ar: "تفاصيل المشروع", en: "Project Details" } as L<string>,
    detailsPh: {
      ar: "حدّثنا عن مشروعك: ماذا تريد أن نبني أو نُنمّي؟ ما الجدول الزمني المتوقع؟",
      en: "Tell us about your project: what do you want us to build or grow? What timeline do you have in mind?",
    } as L<string>,
  },
  submit: { ar: "ابدأ مشروعك", en: "Start a Project" } as L<string>,
  submitting: { ar: "جارٍ الإرسال…", en: "Sending…" } as L<string>,
  successTitle: { ar: "وصلت رسالتك.", en: "Your message has arrived." } as L<string>,
  successBody: {
    ar: "شكرًا لثقتك. سنراجع تفاصيل مشروعك ونعود إليك قريبًا للخطوة التالية.",
    en: "Thank you for your trust. We will review your project details and get back to you soon with the next step.",
  } as L<string>,
  another: { ar: "إرسال استفسار آخر", en: "Send another inquiry" } as L<string>,
  errors: {
    name: { ar: "من فضلك أدخل اسمك.", en: "Please enter your name." },
    email: { ar: "من فضلك أدخل بريدًا إلكترونيًا صحيحًا.", en: "Please enter a valid email address." },
    service: { ar: "من فضلك اختر خدمة.", en: "Please select a service." },
    details: { ar: "من فضلك اكتب بعض التفاصيل عن مشروعك.", en: "Please write a few details about your project." },
    general: { ar: "تعذّر الإرسال. حاول مرة أخرى أو راسلنا لاحقًا.", en: "Could not send. Please try again or reach us later." },
  },
  serviceOptions: {
    "web-development": { ar: "تطوير مواقع الويب", en: "Web Development" },
    seo: { ar: "تحسين محركات البحث", en: "SEO" },
    "mobile-app-development": { ar: "تطوير تطبيقات الهاتف", en: "Mobile App Development" },
    "digital-systems": { ar: "تطوير الأنظمة الرقمية", en: "Digital Systems Development" },
    "graphic-design": { ar: "التصميم الجرافيكي", en: "Graphic Design" },
    "social-media-management": { ar: "إدارة منصات التواصل الاجتماعي", en: "Social Media Management" },
    "digital-marketing": { ar: "التسويق الرقمي", en: "Digital Marketing" },
    "marketing-strategy": { ar: "الاستراتيجية التسويقية", en: "Marketing Strategy" },
    "media-production": { ar: "الإنتاج الإعلامي", en: "Media Production" },
    other: { ar: "أخرى", en: "Other" },
  } as Record<string, L<string>>,
  asideTitle: { ar: "ماذا يحدث بعد الإرسال؟", en: "What happens after you send?" } as L<string>,
  asideSteps: {
    ar: [
      "نراجع استفسارك ونفهم الغرض خلال أيام العمل.",
      "نتواصل معك لتوضيح الأسئلة الأساسية إن وُجدت.",
      "نحدد جلسة تعريفية قصيرة — بلا أي التزام عليك.",
    ],
    en: [
      "We review your inquiry and understand the purpose within business days.",
      "We reach out to clarify any essential questions.",
      "We schedule a short discovery session — with no obligation on your side.",
    ],
  },
} as const;

export const LEGAL = {
  privacyTitle: { ar: "سياسة الخصوصية", en: "Privacy Policy" } as L<string>,
  termsTitle: { ar: "الشروط والأحكام", en: "Terms & Conditions" } as L<string>,
  /* (unified audit §6.3 — the internal development-status placeholder
     note was removed from the public pages; the approved points below
     are the only public legal copy until the owner supplies the final
     reviewed text.) */
  privacyPoints: {
    ar: [
      "نحترم خصوصية زوار موقعنا وعملائنا، ونتعامل مع بياناتهم بمسؤولية.",
      "نستخدم ما يصلنا عبر نماذج التواصل لغرض واحد: الرد على استفسارك ومناقشة مشروعك.",
      "لا نبيع بياناتك ولا نشاركها مع أطراف ثالثة لأغراض تسويقية.",
      "ستوضّح النسخة النهائية كامل التفاصيل: ماذا نجمع، ولماذا، وكم نحتفظ به، وكيف تطلب حذفه.",
    ],
    en: [
      "We respect the privacy of our visitors and clients, and handle their data responsibly.",
      "We use what reaches us through contact forms for one purpose: responding to your inquiry and discussing your project.",
      "We do not sell your data or share it with third parties for marketing purposes.",
      "The final version will detail everything: what we collect, why, how long we keep it, and how to request its deletion.",
    ],
  },
  /* Operational Terms & Conditions (owner request, Dec 2026): short,
     plain clauses — not legal advice. The official contact address is
     the contact page until the owner supplies a dedicated legal email. */
  termsPoints: {
    ar: [
      "نطاق الخدمة: نقدّم خدمات رقمية تشمل تصميم وتطوير المواقع والتطبيقات، الأنظمة الرقمية، الهوية البصرية، التسويق والمحتوى. النطاق الدقيق لكل مشروع يُحدَّد في عرض السعر أو العقد الموقّع، وما ليس مذكورًا فيه لا يُعدّ داخلًا في الخدمة.",
      "العرض والسعر: الأسعار المعروضة تقديرية وتُبنى على النطاق المتفق عليه، وتصبح نهائية عند اعتماد العرض كتابيًا. أي إضافة خارج النطاق تُسعَّر في عرض منفصل قبل التنفيذ.",
      "الدفع: يُسدَّد مقدّم عند بدء المشروع، ويُقسَّم الباقي على مراحل مرتبطة بتسليمات محددة. لا يبدأ التنفيذ قبل استلام المقدّم.",
      "التعديلات والجولات: يشمل كل تسليم جولتين مراجعة. التعديلات الإضافية أو تغيير الاتجاه بعد الاعتماد تُحسب جولة إضافية بسعر يُتفق عليه قبل تنفيذها.",
      "ملكية العمل: تنتقل ملكية المخرجات النهائية إلى العميل بعد سداد كامل المستحقات. تبقى الأدوات والمكتبات والمكوّنات العامة المستخدمة في التنفيذ ملكًا لأصحابها.",
      "السرية: نلتزم بعدم إفشاء بيانات العميل ومعلومات مشروعه لغير القائمين على العمل، ويستمر هذا الالتزام بعد انتهاء المشروع.",
      "حدود المسؤولية: نلتزم ببذل العناية المهنية في التنفيذ، ولا نتحمّل نتائج القرارات التجارية التي يتخذها العميل، ولا الأضرار غير المباشرة أو خسارة الأرباح، وتبقى مسؤوليتنا في حدود قيمة المشروع.",
      "الإلغاء والاسترجاع: يمكن إلغاء المشروع كتابيًا في أي وقت؛ يُستحق مقابل الأعمال المنفَّذة حتى تاريخ الإلغاء ويُردّ ما دُفع بالزيادة. المقدّم غير قابل للرد بعد بدء التنفيذ الفعلي.",
      "استخدام أدوات الذكاء الاصطناعي: قد نستخدم أدوات ذكاء اصطناعي في الإنتاج والتحرير والبحث، مع مراجعة بشرية للمخرجات قبل التسليم. لا تُستخدم بيانات العميل السرية في تدريب أدوات عامة.",
      "تعديل الشروط: قد نحدّث هذه الشروط عند تغيّر الخدمات أو الأنظمة، ويُعمل بالنسخة المنشورة على الموقع من تاريخ نشرها.",
      "القانون والتواصل: تخضع هذه الشروط لأحكام القانون المصري، وتختص محاكم القاهرة بأي نزاع ينشأ عنها. لأي استفسار بشأنها تواصل معنا عبر صفحة التواصل في الموقع.",
    ],
    en: [
      "Scope of service: we provide digital services covering website and app design and development, digital systems, brand identity, marketing and content. The exact scope of each project is set in the quotation or signed agreement; anything not listed there is outside the service.",
      "Quotation and price: published prices are estimates based on the agreed scope and become final when the quotation is approved in writing. Any addition beyond that scope is quoted separately before work starts.",
      "Payment: a deposit is paid when the project starts, and the balance is split across milestones tied to specific deliverables. Work does not begin before the deposit is received.",
      "Revisions and rounds: every deliverable includes two review rounds. Further changes, or a change of direction after approval, count as an extra round priced and agreed before it is carried out.",
      "Ownership of work: ownership of the final deliverables passes to the client once all amounts due are paid in full. Tools, libraries and general components used in production remain the property of their owners.",
      "Confidentiality: we do not disclose client data or project information to anyone outside the team working on it, and this obligation continues after the project ends.",
      "Limitation of liability: we commit to professional care in delivery. We are not liable for the outcome of business decisions the client makes, for indirect damages, or for lost profits, and our liability remains limited to the value of the project.",
      "Cancellation and refunds: a project can be cancelled in writing at any time. Work completed up to the cancellation date is payable and any overpayment is refunded. The deposit is non-refundable once production has actually begun.",
      "Use of AI tools: we may use AI tools for production, editing and research, with human review of the output before delivery. Confidential client data is not used to train public tools.",
      "Changes to these terms: we may update these terms when our services or systems change; the version published on this site applies from the date it is posted.",
      "Law and contact: these terms are governed by Egyptian law, and the courts of Cairo have jurisdiction over any dispute arising from them. For any question about them, reach us through the contact page on this site.",
    ],
  },
} as const;

/* ------------------------------------------------------------------
   /privacy — data the contact form actually collects (round-two
   §6.11). Factual list matching the live form + /api/contact schema;
   the technical footnotes state what is stored alongside. The
   retention default (24 months / deletion on request) is a documented
   default pending the owner's final legal wording.
   ------------------------------------------------------------------ */
export const LEGAL_PRIVACY_FORM = {
  heading: {
    ar: "ما نجمعه عبر نموذج التواصل",
    en: "What we collect through the contact form",
  } as L<string>,
  intro: {
    ar: "نعرض هنا حقليًا ما يصلنا فعلًا عند إرسال نموذج «إرسال طلب التواصل» — لا نجمع أي بيانات غير مذكورة أدناه.",
    en: "The following is an honest list of what actually reaches us when you send the contact form — we collect nothing beyond what is listed below.",
  } as L<string>,
  fields: [
    {
      label: { ar: "الاسم الكامل", en: "Full name" } as L<string>,
      req: { ar: "إلزامي", en: "Required" } as L<string>,
      why: {
        ar: "لمعرفة مَن نخاطبه عند الرد.",
        en: "So we know who we are replying to.",
      } as L<string>,
    },
    {
      label: { ar: "البريد الإلكتروني", en: "Email address" } as L<string>,
      req: { ar: "إلزامي", en: "Required" } as L<string>,
      why: {
        ar: "قناة الرد على استفسارك.",
        en: "The channel we use to reply to your inquiry.",
      } as L<string>,
    },
    {
      label: { ar: "رقم الهاتف", en: "Phone number" } as L<string>,
      req: { ar: "إلزامي", en: "Required" } as L<string>,
      why: {
        ar: "لتواصل أسرع عند الحاجة لتوضيح تفاصيل المشروع.",
        en: "For faster communication when project details need clarifying.",
      } as L<string>,
    },
    {
      label: { ar: "اسم الشركة", en: "Company name" } as L<string>,
      req: { ar: "اختياري", en: "Optional" } as L<string>,
      why: {
        ar: "لملاءمة المقترح بحجم ونشاط الشركة.",
        en: "To tailor the proposal to the company's size and activity.",
      } as L<string>,
    },
    {
      label: { ar: "الخدمة المطلوبة", en: "Service required" } as L<string>,
      req: { ar: "إلزامي", en: "Required" } as L<string>,
      why: {
        ar: "لتوجيه استفسارك إلى الفريق المعني.",
        en: "To route your inquiry to the relevant team.",
      } as L<string>,
    },
    {
      label: { ar: "تفاصيل المشروع", en: "Project details" } as L<string>,
      req: { ar: "إلزامي", en: "Required" } as L<string>,
      why: {
        ar: "لفهم طلبك وتقديم رد مفيد من الرسالة الأولى.",
        en: "To understand your request and give a useful reply from the first message.",
      } as L<string>,
    },
  ],
  technical: {
    heading: {
      ar: "ملاحظات تقنية",
      en: "Technical notes",
    } as L<string>,
    items: [
      {
        ar: "معاملات مصدر الزيارة (UTM) إن وُجدت في الرابط الذي وصلت منه — لأغراض معرفة مصدر الاستفسار فقط.",
        en: "Visit-source parameters (UTM) when present in the link you arrived from — used only to understand where an inquiry came from.",
      } as L<string>,
      {
        ar: "بصمة تجزئة مملّحة (Salted Hash) لعنوان IP للحماية من الإساءة والحد من معدل الإرسال — لا نخزّن عنوان IP نفسه أبدًا.",
        en: "A salted hash of your IP address for abuse protection and rate limiting — the raw IP address itself is never stored.",
      } as L<string>,
      {
        ar: "لا توجد ملفات تعريف تتبع ولا أدوات تحليل خارجية على الموقع.",
        en: "There are no tracking cookies and no third-party analytics on this site.",
      } as L<string>,
    ],
  },
  retention: {
    heading: { ar: "مدة الاحتفاظ", en: "Retention period" } as L<string>,
    body: {
      ar: "نحتفظ ببيانات الاستفسار فقط للمدة اللازمة للرد عليه ومتابعته معك، وتُحذف فور طلبك ذلك (راسلنا من نفس البريد). وبحدّ أقصى افتراضي: 24 شهرًا من آخر تواصل.",
      en: "We keep inquiry data only as long as needed to respond to and follow up on it, and delete it immediately upon your request (email us from the same address). Default maximum: 24 months from the last contact.",
    } as L<string>,
  },
} as const;

/* ==================================================================
   janus-contact-v2 — contact page rebuild strings (owner prompt
   2026-12-14). Arabic values are the exact supplied copy; English
   mirrors the site's bilingual convention.
   ================================================================== */

export const CONTACT_V2 = {
  hero: {
    breadcrumb: { ar: "تواصل معنا", en: "Contact us" } as L<string>,
    title: { ar: "تواصل معنا", en: "Contact Us" } as L<string>,
    desc: {
      ar: "نحن هنا للإجابة على استفساراتك، ومناقشة أفكارك وتحويلها إلى حلول رقمية حقيقية.",
      en: "We are here to answer your questions and discuss your ideas, turning them into real digital solutions.",
    } as L<string>,
    features: [
      { icon: "zap", ar: "رد سريع", en: "Fast reply" },
      { icon: "headset", ar: "دعم احترافي", en: "Professional support" },
      { icon: "layers", ar: "حلول مخصصة", en: "Tailored solutions" },
    ] as { icon: string; ar: string; en: string }[],
    imgAlt: { ar: "مصر – سوهاج والقاهرة", en: "Egypt – Sohag & Cairo" } as L<string>,
  },
  grid: {
    stepsTitle: { ar: "ماذا يحدث بعد الإرسال؟", en: "What happens after you send?" } as L<string>,
    formTitle: { ar: "أرسل طلب التواصل", en: "Send Your Request" } as L<string>,
    infoTitle: { ar: "معلومات التواصل", en: "Contact Information" } as L<string>,
    infoSubtitle: {
      ar: "تواصل معنا عبر القنوات التالية، وسنكون سعداء بخدمتك.",
      en: "Reach us through the following channels — we will be happy to serve you.",
    } as L<string>,
  },
  rows: {
    phone: {
      label: { ar: "اتصل بنا", en: "Call us" } as L<string>,
      number: "011 27 21 46 31",
      href: "tel:+201127214631",
    },
    whatsapp: {
      label: { ar: "واتساب", en: "WhatsApp" } as L<string>,
      number: "012 84 53 91 92",
      /* Owner-confirmed 2026-12-15: the WhatsApp number is 012 84 53 91 92
         (+20 128 453 9192). The earlier wa.me URL carried an extra digit
         (2011284539192) and was corrected here to match the number shown
         on the page. Keep the two in sync if this ever changes. */
      href: "https://wa.me/201284539192",
      sub: { ar: "واتساب", en: "WhatsApp" } as L<string>,
    },
    location: {
      label: { ar: "الموقع", en: "Location" } as L<string>,
      text: { ar: "مصر – سوهاج والقاهرة", en: "Egypt – Sohag & Cairo" } as L<string>,
    },
  },
  socials: {
    heading: { ar: "تابعنا على", en: "Follow us" } as L<string>,
  },
  fields: {
    name: { ar: "الاسم الكامل", en: "Full Name" } as L<string>,
    email: { ar: "البريد الإلكتروني", en: "Email Address" } as L<string>,
    phone: { ar: "رقم الهاتف", en: "Phone Number" } as L<string>,
    company: { ar: "الشركة (اختياري)", en: "Company (optional)" } as L<string>,
    service: { ar: "الخدمة المطلوبة", en: "Service Required" } as L<string>,
    details: { ar: "تفاصيل المشروع", en: "Project Details" } as L<string>,
    detailsPh: {
      ar: "أخبرنا عن فكرتك، أهدافك، وأي تفاصيل مهمة…",
      en: "Tell us about your idea, your goals, and any important details…",
    } as L<string>,
    servicePh: { ar: "اختر خدمة", en: "Select a service" } as L<string>,
    phonePh: { ar: "01xxxxxxxxx", en: "01xxxxxxxxx" } as L<string>,
    namePh: { ar: "اسمك الكامل", en: "Your full name" } as L<string>,
    companyPh: { ar: "اسم الشركة", en: "Company name" } as L<string>,
  },
  errors: {
    name: { ar: "من فضلك أدخل اسمك الكامل.", en: "Please enter your full name." },
    email: { ar: "من فضلك أدخل بريدًا إلكترونيًا صحيحًا.", en: "Please enter a valid email address." },
    phone: { ar: "من فضلك أدخل رقم هاتف صحيحًا.", en: "Please enter a valid phone number." },
    service: { ar: "من فضلك اختر خدمة.", en: "Please select a service." },
    details: { ar: "من فضلك اكتب بعض التفاصيل عن مشروعك.", en: "Please write a few details about your project." },
    general: { ar: "تعذّر الإرسال. حاول مرة أخرى أو راسلنا لاحقًا.", en: "Could not send. Please try again or reach us later." },
  },
  form: {
    submit: { ar: "إرسال طلب التواصل", en: "Send Contact Request" } as L<string>,
    submitting: { ar: "جارٍ الإرسال…", en: "Sending…" } as L<string>,
    success: {
      ar: "وصل طلبك، وسنتواصل معك قريبًا",
      en: "Your request has arrived — we will get back to you soon",
    } as L<string>,
    consent: {
      ar: "بالإرسال أنت توافق على تواصل JANUS معك بخصوص استفسارك فقط.",
      en: "By sending, you agree that JANUS may contact you about your inquiry only.",
    } as L<string>,
  },
  steps: [
    {
      title: { ar: "استلام طلبك", en: "Receiving your request" } as L<string>,
      desc: { ar: "نراجع تفاصيل طلبك بعناية.", en: "We carefully review the details of your request." } as L<string>,
      icon: "envelope",
    },
    {
      title: { ar: "التواصل معك", en: "Contacting you" } as L<string>,
      desc: {
        ar: "سيتواصل معك فريقنا لمناقشة المتطلبات والخيارات.",
        en: "Our team will reach out to discuss requirements and options.",
      } as L<string>,
      icon: "headset",
    },
    {
      title: { ar: "تقديم الحل", en: "Delivering the solution" } as L<string>,
      desc: {
        ar: "نقدم لك مقترحًا مناسبًا وخطة واضحة للتنفيذ.",
        en: "We present you with a suitable proposal and a clear execution plan.",
      } as L<string>,
      icon: "layers",
    },
  ],
} as const;

/* The six form service options (exact Arabic labels supplied by the
   owner prompt). Values are stable slugs; "web-and-apps" and
   "brand-identity" are also registered in SERVICE_OPTIONS so the
   leads module stores/validates them. */
export const CONTACT_V2_SERVICE_OPTIONS = [
  { slug: "web-and-apps", label: { ar: "تصميم وتطوير المواقع والتطبيقات", en: "Websites & Apps Design and Development" } },
  { slug: "brand-identity", label: { ar: "تصميم الهوية البصرية", en: "Visual Identity Design" } },
  { slug: "digital-marketing", label: { ar: "التسويق الرقمي", en: "Digital Marketing" } },
  { slug: "social-media-management", label: { ar: "إدارة التواصل الاجتماعي", en: "Social Media Management" } },
  { slug: "media-production", label: { ar: "الإنتاج الإعلامي وصناعة المحتوى", en: "Media Production & Content Creation" } },
  { slug: "other", label: { ar: "أخرى", en: "Other" } },
] as const;

export const CONTACT_V2_SERVICE_SLUGS = CONTACT_V2_SERVICE_OPTIONS.map((o) => o.slug) as readonly string[];

/* Legacy slug → closest v2 category (keeps /contact?service= prefills
   from older links — e.g. packages CTAs — working against the new
   six-option select). */
export const CONTACT_V2_PREFILL_MAP: Record<string, string> = {
  "web-development": "web-and-apps",
  "mobile-app-development": "web-and-apps",
  "digital-systems": "web-and-apps",
  seo: "web-and-apps",
  "graphic-design": "brand-identity",
  "digital-marketing": "digital-marketing",
  "marketing-strategy": "digital-marketing",
  "social-media-management": "social-media-management",
  "media-production": "media-production",
  other: "other",
};

/* ------------------------------------------------------------------
   SOCIALS — single source of truth for the contact-page social row
   (round-two prompt §2.4: exactly five icons, LTR order LinkedIn →
   YouTube → Instagram → X → Facebook).
   `url: null` → the icon stays VISIBLE but NON-CLICKABLE (a span with
   aria-disabled) — never an href="#" placeholder.
   TODO: official profile URL for LinkedIn + Instagram (replace null
   here — one location only).
   ------------------------------------------------------------------ */
export const SOCIALS = [
  /* TODO: official profile URL */
  { key: "linkedin", label: { ar: "لينكد إن", en: "LinkedIn" } as L<string>, url: null },
  { key: "youtube", label: { ar: "يوتيوب", en: "YouTube" } as L<string>, url: "https://www.youtube.com/@janusdigitalagency" },
  /* TODO: official profile URL */
  { key: "instagram", label: { ar: "إنستجرام", en: "Instagram" } as L<string>, url: null },
  { key: "x", label: { ar: "إكس", en: "X" } as L<string>, url: "https://x.com/janus_agency" },
  { key: "facebook", label: { ar: "فيسبوك", en: "Facebook" } as L<string>, url: "https://www.facebook.com/janusdigitalagency" },
] as const;
