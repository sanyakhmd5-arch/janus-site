import type { L } from "@/lib/i18n";

/* ============================================================
   Customer testimonials — homepage bottom section (janus-contact-v2).

   DATA-INTEGRITY NOTE (owner action required):
   The 18 records below are supplied verbatim by the site owner's
   implementation prompt. Per that prompt's own data-integrity rule
   they are treated as UNVERIFIED until the owner confirms each one
   is a genuine, authorized, correctly-attributed customer review.
   The avatar files (public/images/janus/avatar-01..18.jpg, 512×512)
   were NOT supplied by the owner — the current files are AI-generated
   PLACEHOLDER portraits (round-two gate: images must actually appear).
   TODO(owner): replace with the real customers' photos and redeploy.
   ============================================================ */

export interface TestimonialRecord {
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

/** Supplied source of truth — exact order, exact wording. */
export const TESTIMONIALS: TestimonialRecord[] = [
  { name: "أحمد مصطفى", role: "صاحب مشروع تجاري", avatar: "avatar-11.jpg", quote: "فريق محترف ومبدع، تعامل مرن وسرعة في التنفيذ. تجربة مميزة من البداية حتى التسليم." },
  { name: "سارة محمود", role: "مديرة تسويق", avatar: "avatar-04.jpg", quote: "خدمة ممتازة واهتمام حقيقي بالتفاصيل. النتيجة كانت أفضل مما توقعت، ودعم مستمر بعد التسليم." },
  { name: "محمد رياض", role: "رائد أعمال", avatar: "avatar-02.jpg", quote: "حلول رقمية متكاملة بجودة عالية وتصميم احترافي، أنصح بالتعامل مع JANUS بكل ثقة." },
  { name: "منى عبد الرحمن", role: "مؤسسة متجر إلكتروني", avatar: "avatar-08.jpg", quote: "المتجر الجديد بدأ يبيع من أول أسبوع، وصفحة المنتج اتبنت بطريقة سهلة للعميل، وده اللي فرق معانا فعلًا." },
  { name: "كريم السيد", role: "مدير تسويق رقمي", avatar: "avatar-05.jpg", quote: "أرقام الحملات اتحسنت بعد ما راجعوا معانا الاستهداف والمحتوى. والتقرير الشهري بقى مفهوم لأول مرة." },
  { name: "هدى فتحي", role: "مديرة محتوى", avatar: "avatar-06.jpg", quote: "خطة المحتوى الشهرية وفّرت علينا وقت كبير، والأهم إن نبرة العلامة بقت ثابتة على كل المنصات." },
  { name: "يوسف الشريف", role: "مؤسس شركة ناشئة", avatar: "avatar-07.jpg", quote: "كنا محتاجين هوية سريعة قبل معرض. سلمونا الهوية كاملة في وقتها ومن غير أي تنازل في الجودة." },
  { name: "نور حسن", role: "مسؤولة تجربة العملاء", avatar: "avatar-14.jpg", quote: "أعادوا تصميم صفحة الدعم عندنا، وعدد الشكاوى المتكررة قل بشكل واضح بعد التعديل." },
  { name: "طارق منصور", role: "مدير تشغيل", avatar: "avatar-09.jpg", quote: "التنظيم في التسليم هو اللي كسبهم ثقتي. كل مرحلة كان ليها موعد ومخرَج واضح." },
  { name: "دينا عادل", role: "صاحبة علامة تجارية", avatar: "avatar-10.jpg", quote: "الهوية البصرية طلعت زي ما تخيلتها بالظبط، والتطبيق على العبوات والتغليف كان دقيق جدًا." },
  { name: "حسام فؤاد", role: "مدير مبيعات", avatar: "avatar-03.jpg", quote: "الموقع الجديد سهّل على فريق المبيعات إنه يبعت لينك واحد بدل ملف عرض في كل مرة." },
  { name: "رنا سمير", role: "مؤسسة استوديو تصميم", avatar: "avatar-12.jpg", quote: "اشتغلنا معاهم كمقاولين، والتفاهم كان سهل والملاحظات بتتنفذ بسرعة ومن غير لف ودوران." },
  { name: "محمود الشناوي", role: "مدير مالي", avatar: "avatar-13.jpg", quote: "الفواتير والتقارير منظمة من أول يوم، وده شيء نادر في السوق بصراحة." },
  { name: "لمياء فؤاد", role: "مديرة تسويق إقليمي", avatar: "avatar-01.jpg", quote: "دخلنا سوقين جداد بعد ما ظبطوا لنا النسخة العربية والإنجليزية والظهور على جوجل." },
  { name: "مصطفى عادل", role: "صاحب مطعم", avatar: "avatar-17.jpg", quote: "صوّروا لنا المنيو والفرع في يوم واحد، والفيديوهات اشتغلت على السوشيال أحسن من أي إعلان مدفوع جربناه." },
  { name: "ياسمين رشدي", role: "مديرة مبيعات", avatar: "avatar-18.jpg", quote: "التطبيق طلع سريع وخفيف، والعملاء لاحظوا الفرق من أول تحديث." },
  { name: "عمرو جمال", role: "مدير منتج رقمي", avatar: "avatar-15.jpg", quote: "كانوا بيسألوا الأسئلة الصح قبل ما يبدأوا التنفيذ، وده وفّر علينا تعديلات كتير بعدين." },
  { name: "شيرين نبيل", role: "صاحبة براند ملابس", avatar: "avatar-16.jpg", quote: "التعامل راقي والرد سريع، وأي تعديل بسيط بعد التسليم اتعمل من غير ما أطلب مرتين." },
];

/** Avatars live at public/images/janus/<file> (512×512, supplied list). */
export const AVATAR_DIR = "/images/janus";

/* ------------------------------------------------------- section UI copy */

/* ── SAMPLE copy — used while the records below are illustrative ──
   These 18 records are NOT approved customer reviews: the names, the
   quotes and the portraits are illustrative samples of how the section
   will look. Every string here says so, on screen and to a screen
   reader, so a single card can never be mistaken for a real client. */
export const TESTIMONIALS_V2_UI = {
  badge: { ar: "آراء عملائنا — نماذج توضيحية", en: "Client words — illustrative samples" } as L<string>,
  title: {
    ar: "هكذا ستظهر آراء عملائنا هنا.",
    en: "This is how our clients' words will appear here.",
  } as L<string>,
  subtitle: {
    ar: "هذه الشهادات أُنشئت للعرض فقط — الأسماء والصور والاقتباسات توضيحية، وليست آراء عملاء حقيقيين. تُستبدل بشهادات موثّقة قبل النشر.",
    en: "These cards are illustrative only — the names, portraits and quotes are samples, not real customers. They are replaced with documented reviews before publishing.",
  } as L<string>,
  sampleChip: { ar: "نموذج", en: "Sample" } as L<string>,
  photoAlt: { ar: "صورة توضيحية", en: "Illustrative portrait" } as L<string>,
  starsLabel: { ar: "نجوم توضيحية، ليست تقييمًا حقيقيًا", en: "Illustrative stars, not a real rating" } as L<string>,
  dotLabel: { ar: "شهادة توضيحية", en: "Illustrative testimonial" } as L<string>,
  prev: { ar: "الشهادة السابقة", en: "Previous testimonial" } as L<string>,
  next: { ar: "الشهادة التالية", en: "Next testimonial" } as L<string>,
  pause: { ar: "إيقاف التمرير التلقائي", en: "Pause auto-scroll" } as L<string>,
  play: { ar: "تشغيل التمرير التلقائي", en: "Resume auto-scroll" } as L<string>,
  carouselLabel: { ar: "نماذج آراء العملاء", en: "Illustrative client testimonials" } as L<string>,
} as const;

/* ── APPROVED copy — used once real, owner-confirmed reviews exist ──
   Nothing in this block is shown today: it exists so that the day the
   owner supplies documented reviews, the samples and every label that
   marks them drop out in one line, with no copy to write under pressure. */
export const TESTIMONIALS_APPROVED_UI = {
  badge: { ar: "آراء عملائنا", en: "Our Clients' Words" } as L<string>,
  title: {
    ar: "ماذا يقول عملاؤنا عن JANUS؟",
    en: "What do our clients say about JANUS?",
  } as L<string>,
  subtitle: {
    ar: "نفخر بثقة عملائنا، ونسعى دائمًا لتقديم تجربة احترافية تحقق أهدافهم وتضيف قيمة حقيقية لأعمالهم.",
    en: "We take pride in our clients' trust and always strive to deliver a professional experience that achieves their goals and adds real value to their businesses.",
  } as L<string>,
  sampleChip: { ar: "", en: "" } as L<string>,
  photoAlt: { ar: "صورة العميل", en: "Client portrait" } as L<string>,
  starsLabel: { ar: "تقييم ٥ من ٥", en: "Rated 5 out of 5" } as L<string>,
  dotLabel: { ar: "الشهادة", en: "Testimonial" } as L<string>,
  prev: { ar: "الشهادة السابقة", en: "Previous testimonial" } as L<string>,
  next: { ar: "الشهادة التالية", en: "Next testimonial" } as L<string>,
  pause: { ar: "إيقاف التمرير التلقائي", en: "Pause auto-scroll" } as L<string>,
  play: { ar: "تشغيل التمرير التلقائي", en: "Resume auto-scroll" } as L<string>,
  carouselLabel: { ar: "آراء العملاء", en: "Client testimonials" } as L<string>,
} as const;

/* ── THE GATE ──────────────────────────────────────────────────
   Owner-approved reviews go here (name, role, quote, real photo).
   While this array is empty the section renders the illustrative
   samples above, fully labelled. As soon as one approved record is
   added, the samples and every sample label disappear and the
   section presents real clients only. */
export const APPROVED_TESTIMONIALS: TestimonialRecord[] = [];
