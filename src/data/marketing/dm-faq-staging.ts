import type { L } from "@/lib/i18n";

/**
 * ⚠️ STAGING-ONLY — FAQ CANDIDATE ANSWERS — NOT APPROVED FOR PRODUCTION ⚠️
 *
 * The JANUS page owner has NOT yet approved the FAQ answers for
 * /marketing/digital-marketing (status: 2026-11-25 brief — "the answer text
 * remains BLOCKED FOR PRODUCTION").
 *
 * These candidate answers (the current live-page copy) exist ONLY so the
 * accordion interaction can be implemented and reviewed in staging
 * (`next dev`). They are rendered exclusively behind the
 * `FAQ_ANSWERS_APPROVED || staging` gate in `dm-page.tsx`. A production
 * build must never publish them — this is verified after every build by
 * grepping the client chunks for a candidate-answer string.
 *
 * TO PUBLISH: obtain the owner's explicit approval, then flip
 * `FAQ_ANSWERS_APPROVED` to `true` in `src/components/marketing/dm-page.tsx`.
 */

export const DM_FAQ_STAGING_ANSWERS: L<string[]> = {
  ar: [
    "لا توجد أرقام سحرية. نعمل معك على ميزانية تشتري بيانات كافية لاتخاذ قرارات — غالبًا ما نبدأ محدودين ونوسّع فيما يثبت جدواه. الشفافية الكاملة في التوزيع جزء من منهجنا.",
    "المؤشرات المبكرة (نقرات، تكلفة الزيارة) تظهر خلال أيام. أما القرار الشرائي فيحتاج تعلّمًا وتحسينًا — عادةً نرى صورة واضحة خلال شهر إلى ثلاثة.",
    "كلاهما ممكن. الإدارة الكاملة من طرفنا، أو نُعدّ الحملة وندرّب فريقك على إدارتها — نضع الخيارين بوضوح ونختار الأنسب لحالتك.",
    "نقول ذلك بصراحة مبكرة، ونعرض أسبابه وخياراته: تعديل الرسالة، تغيير الجمهور، أو إيقاف ما لا يستحق. الميزانية أمانة لا نعبث بها.",
    "نعم، الإبداع جزء من الحملة: نصوص وتصاميم وفيديوهات قصيرة تُصنع خصيصًا لكل منصة وهدف.",
  ],
  en: [
    "There are no magic numbers. We work with you on a budget that buys enough data to make decisions — usually starting focused and scaling what proves itself. Full transparency in allocation is part of our method.",
    "Early indicators (clicks, cost per visit) appear within days. Purchase decisions need learning and refinement — typically a clear picture within one to three months.",
    "Both are possible. Full management on our side, or we set up the campaign and train your team to run it — we lay out both options and choose what fits your situation.",
    "We say so honestly and early, presenting its reasons and options: adjust the message, change the audience, or stop what does not deserve more. Your budget is a trust we do not play with.",
    "Yes — creative is part of the campaign: copy, design and short videos made specifically for each platform and goal.",
  ],
};
