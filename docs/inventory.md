# JANUS — جرد المشروع الكامل (Phase 0)

> **تاريخ الجرد:** 2026-11-29 (04:51–05:20 UTC) · **الفرع:** `pre-cleanup` · **المرحلة:** Phase 0 من برومبت «Admin Login Entry, First-Run Setup Security, and Project Cleanup»
> **قاعدة صارمة لهذه المرحلة:** لم يُحذف أي ملف أو صف قاعدة بيانات أو إعداد. كل الاستعلامات على قاعدة البيانات كانت للقراءة فقط.
> **منهجية التصنيف:** «مستخدم» = مُثبت مُشار إليه من كود حي (تحليل وصول انتقالي من ملفات الراوتر) أو مطلوب لإطار العمل/البناء. «غير مستخدم» = مُثبت عدم وجود أي مسار وصول من أي مسار تشغيلي. «غير مؤكد» = الأدلة ناقصة أو يوجد استخدام خارج الكود (استضافة/SEO/أدوات) لا يمكن استبعاده بنسبة 100%.

---

## 1) نقطة الاستعادة (Recovery Point)

| العنصر | القيمة |
|---|---|
| Git commit | `2e4b86b` — "Phase 0 recovery point — full snapshot before admin-entry & cleanup prompt" |
| الفرع الجديد | `pre-cleanup` (كل أعمال هذا البرومبت تتم عليه) |
| تاريخ الالتقاط | 2026-11-29 04:51:42 UTC |
| نسخة قاعدة البيانات | `backups/phase0-recovery-20261129-0451UTC/db-backup.sqlite` (192KB، SHA-256 مسجل في `BACKUP_MANIFEST.json`) |
| تصدير CSV لكل جدول | `backups/phase0-recovery-20261129-0451UTC/<table>.csv` (11 ملفًا) |
| **اختبار الاستعادة** | ✅ **تم بنجاح** — فُتحت النسخة بعميل Prisma معزول في `/tmp/phase0-restore-test`، قُرئت كل الجداول، تطابق عدد الصفوف 11/11، و`PRAGMA integrity_check` أعاد `ok` |

ملاحظة: البرومبت طلب حفظ النسخة «خارج مجلد المشروع». بيئة التنفيذ هذه لا تحفظ إلا داخل جذر المشروع، لذا وُضعت في `backups/` وهو مستثنى من Git (`.gitignore`) ومن نطاق أي تنظيف، ونقطة الاستعادة الأساسية هي Git نفسه.

---

## 2) المسارات العامة (من الراوتر الفعلي، لا من sitemap فقط)

المصدر: `src/app/(public)/` — المجموعة (public) بدون prefix في المسار.

| # | المسار | الملف المسؤول | في sitemap؟ |
|---|---|---|---|
| 1 | `/` | `src/app/(public)/page.tsx` | ✅ |
| 2 | `/about` | `src/app/(public)/about/page.tsx` | ✅ |
| 3 | `/about/story` | `src/app/(public)/about/story/page.tsx` | ✅ |
| 4 | `/about/mission` | `src/app/(public)/about/mission/page.tsx` | ✅ |
| 5 | `/about/goals` | `src/app/(public)/about/goals/page.tsx` | ✅ |
| 6 | `/services` | `src/app/(public)/services/page.tsx` | ✅ |
| 7 | `/services/web-development` | `src/app/(public)/services/web-development/page.tsx` | ✅ |
| 8 | `/services/seo` | `src/app/(public)/services/seo/page.tsx` | ✅ |
| 9 | `/services/mobile-app-development` | `src/app/(public)/services/mobile-app-development/page.tsx` | ✅ |
| 10 | `/services/digital-systems` | `src/app/(public)/services/digital-systems/page.tsx` | ✅ |
| 11 | `/services/graphic-design` | `src/app/(public)/services/graphic-design/page.tsx` | ✅ |
| 12 | `/services/social-media-management` | `src/app/(public)/services/social-media-management/page.tsx` | ✅ |
| 13 | `/marketing` | `src/app/(public)/marketing/page.tsx` | ✅ |
| 14 | `/marketing/digital-marketing` | `src/app/(public)/marketing/digital-marketing/page.tsx` | ✅ |
| 15 | `/marketing/marketing-strategy` | `src/app/(public)/marketing/marketing-strategy/page.tsx` | ✅ |
| 16 | `/marketing/media-production` | `src/app/(public)/marketing/media-production/page.tsx` | ✅ |
| 17 | `/packages` | `src/app/(public)/packages/page.tsx` | ✅ |
| 18 | `/contact` | `src/app/(public)/contact/page.tsx` | ✅ |
| 19 | `/privacy` | `src/app/(public)/privacy/page.tsx` | ✅ |
| 20 | `/terms` | `src/app/(public)/terms/page.tsx` | ✅ |

**الحالة:** 20 مسارًا عامًا حقيقيًا، جميعها الـ 20 موجودة في `sitemap.xml` (مطابقة تامة، لا ناقص ولا زائد).

### ⚠️ اكتشاف: مساران عامان مكرران غير مقصودين (ليسا في sitemap)

| المسار | الملف | الملاحظة |
|---|---|---|
| `/services/web-development/web-development` | `src/app/(public)/services/web-development/web-development/page.tsx` | **نسخة مطابقة بايت-ببايت** لصفحة `/services/web-development` — صفر مراجع لهذا المسار في الكود |
| `/services/digital-systems/digital-systems` | `src/app/(public)/services/digital-systems/digital-systems/page.tsx` | **نسخة مطابقة بايت-ببايت** لصفحة `/services/digital-systems` — صفر مراجع |

**الأثر:** محتوى مكرر قابل للفهرسة (خطر SEO duplicate content) + مضاعفة غير مقصودة لمسارات عامة. **التصنيف: غير مستخدم (مُثبت)** — مرشح للأرشفة في Phase 4 بعد موافقتك (لن يُلمس قبل ذلك).

### مسارات خاصة أخرى (غير عامة)

| المسار | الملف | ملاحظة |
|---|---|---|
| `/admin` + 9 مسارات فرعية | `src/app/admin/**` | لوحة التحكم — noindex عبر metadata + `X-Robots-Tag` في next.config.ts |
| `/admin/leads/[id]` | مسار ديناميكي (النمط الديناميكي الوحيد في المشروع) | تفصيل استفسار |
| `/api/contact` | `src/app/api/contact/route.ts` | حفظ استفسارات نموذج التواصل (POST) |
| `/api/track` | `src/app/api/track/route.ts` | تحليلات الطرف الأول (pageview) |
| `/api/admin/leads/export` | `src/app/api/admin/leads/export/route.ts` | تصدير CSV (محمي بالجلسة) |
| 404 | `src/app/not-found.tsx` | يستخدم `/brand/logo-mark.png` |

**إعادة التوجيهات:** لا يوجد أي `redirects`/`rewrites` في `next.config.ts` (رؤوس أمان فقط). `robots.txt` يمنع `/admin` و`/api/`.

### ملفات `.md` داخل مجلد الراوتر (ليست مسارات)
`IMPLEMENTATION_RECORD-home.md` (نسختان: جذر app وداخل (public)) + 5 سجلات تنفيذ داخل مجلدات خدمات/تسويق — وثائق تاريخية للتنفيذ، لا تُقدَّم كمسارات. **التصنيف: غير مؤكد** (وثائق؛ يُقترح نقلها إلى `docs/` في Phase 5).

---

## 3) المكونات (src/components) — مصنفة حسب الوصول الانتقالي

**المنهجية:** بُني رسم بياني للاستيرادات من كل ملفات الراوتر (61 نقطة دخول) وتبع الوصول عبر `@/` والاستيرادات النسبية، مع تغطية استيرادات CSS ذات الأثر الجانبي (مثل `admin.css`) وbarrel files (مثل `data/services/index.ts`). الملف «حي» = يمكن الوصول إليه من مسار فعلي.

**النتيجة الإجمالية:** 183 ملفًا متتبعًا في `components/lib/data/hooks` — **125 حيًا** / **58 ميتًا (261.9KB)**.

### 3.1 مكوّنات حية (مستخدمة — مجموعات رئيسية)

| المجموعة | ملفات (أمثلة) | تُستخدم من |
|---|---|---|
| `components/pages/*` (14) | home-page, contact-page, packages-page, about-*, marketing-hub… | كل صفحات `(public)` مباشرة |
| `components/layout/` (2) | navbar, footer | `src/app/(public)/layout.tsx` |
| `components/services/*` (9) | seo-page, ds-page, gd-flow, mobile-app-page, sm-page, web-development-page, service-detail… | صفحات الخدمات الست |
| `components/marketing/*` (4) | dm-page, ms-page, mp-page | صفحات التسويق الثلاث |
| `components/shared/` (5) | reveal, faq… | مقاطع مشتركة عبر الصفحات |
| `components/contact-form.tsx`, `components/theme-toggle*` | — | صفحة التواصل / navbar |
| `components/admin/*` (10) | login-form, leads-client… | صفحات `/admin/**` |
| `components/ui/` — **8 فقط من 49** | accordion, toast, input, toaster, textarea, select, label, form | صفحات التواصل/الباقات/الخدمات وlayout الجذر |
| `lib/` (12/13) | auth, authz, db, admin-data, seo, site, i18n, server-lang, service-page, utils… | موزعة عبر الكود الحي |
| `data/` (كلها ما عدا showcase) | services, packages, navigation, home-page, about, contact, ui, services-hub… | الصفحات العامة |

### 3.2 العناقيد الميتة المُثبتة (غير مستخدمة — مرشحة للأرشفة في Phase 4)

| العنقود | الملفات | الحجم | الدليل |
|---|---|---|---|
| **صفحة رئيسية قديمة** | `components/home/*` (11: hero, hero-visual, process, testimonials, services-showcase, philosophy, why-janus, build-grow, about-preview, marketing-preview, packages-preview) + `components/janus/janus-3d.tsx` + `janus/paths.ts` | ~107KB | الصفحة الرئيسية الحالية تستخدم `components/pages/home-page.tsx` — لا مسار وصول لأي منها؛ `janus-3d` لا يستورده إلا `hero-visual` الميت نفسه |
| **shadcn/ui غير المستخدم** | 41 ملفًا من 49 في `components/ui/` (alert, alert-dialog, aspect-ratio, avatar, badge, breadcrumb, button, calendar, card, carousel, chart, checkbox, collapsible, command, context-menu, dialog, drawer, dropdown-menu, hover-card, input-otp, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, separator, sheet, sidebar, skeleton, slider, sonner, switch, table, tabs, toggle, toggle-group, tooltip) | ~185KB | scaffolding من تهيئة shadcn — تحليل انتقالي كامل: لا مسار وصول من أي route. الاستيرادات «الظاهرة» لها كلها داخلية بين الملفات الميتة نفسها |
| **خلفية hero قديمة** | `components/services/ds-hero-bg.tsx` | 17KB | صفر استيراد في `src/` (أنشئ في Task 39 ثم استُبدل) — يظهر فقط في scripts/ كأداة QA |
| **حارس قديم** | `lib/admin-guard.ts` | 0.5KB | صفر مراجع — مستبدل بـ `lib/authz.ts` (requirePage) |
| **بيانات عرض قديمة** | `data/showcase.ts` + `data/showcase-blur.ts` | 13.3KB | لا يستوردهما إلا `home/services-showcase.tsx` الميت |
| **hook ميت** | `hooks/use-mobile.ts` | 0.6KB | لا يستورده إلا `ui/sidebar.tsx` الميت |

**تنبيه منهجية:** «مُثبت غير مستخدم» هنا = إثبات ثابت (static) قوي عبر تحليل انتقالي كامل + بحث نصي، لكنه يظل أدنى من إثبات التشغيل؛ لذا كل ما أعلاه **يُؤرشف ولا يُحذف نهائيًا** في Phase 4، ويبقى في تاريخ Git على أي حال.

---

## 4) الحزم (package.json)

**إجمالي:** 69 حزمة تشغيل + 11 تطوير.

### 4.1 مستخدمة من كود حي (20)
`next, react, @prisma/client, bcryptjs, zod, framer-motion, lucide-react, @phosphor-icons/react, next-themes, clsx, tailwind-merge, class-variance-authority, react-hook-form, @hookform/resolvers, embla-carousel-react, @radix-ui/react-accordion, @radix-ui/react-label, @radix-ui/react-select, @radix-ui/react-slot, @radix-ui/react-toast`

### 4.2 مطلوبة للإطار/البناء رغم عدم الاستيراد النصي (4)
`react-dom` (Next) · `prisma` (CLI + migrations) · `sharp` (تحسين صور Next) · تصنيف: **مستخدمة (متطلب إطار)**.

### 4.3 مستوردة من كود ميت فقط (26) — مرشحة للإزالة في Phase 4 **بعد** أرشفة الكود الميت
`@dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities` (ميزة السحب لم تُنفذ بعد) · `@mdxeditor/editor` · 21 حزمة `@radix-ui/react-*` إضافية (alert-dialog…tooltip) · `@react-three/drei, @react-three/fiber, three` (janus-3d الميت) · `cmdk, input-otp, react-day-picker, react-resizable-panels, recharts, sonner, vaul, date-fns, next-auth, next-intl, @tanstack/react-query, @tanstack/react-table, react-markdown, react-syntax-highlighter, uuid, zustand, @reactuses/core`

### 4.4 أدوات تطوير — كلها مستخدمة/مطلوبة
`typescript, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, tw-animate-css (globals.css), tailwindcss-animate (tailwind.config.ts plugin), playwright (QA في scripts/), @types/*, bun-types`

### 4.5 مستخدمة في أدوات scripts/ فقط (تبقى إن بقيت الأدوات)
`z-ai-web-dev-sdk, simple-icons, sharp, three`

**ملاحظة قفلين مزدوجة:** يوجد `bun.lock` و`package-lock.json` معًا — قرار مطلوب منك في Phase 5 (توحيد مدير الحزم).

---

## 5) قاعدة البيانات (SQLite عبر Prisma) — 11 جدولًا

| الجدول | نموذج Prisma | الصفوف | التصنيف |
|---|---|---|---|
| `users` | User | **0** | مستخدم — بانتظار إنشاء المدير الأول |
| `sessions` | Session | 0 | مستخدم (جاهز) |
| `audit_log` | AuditLog | 1 | مستخدم — سجل دخول تجريبي واحد من QA |
| `site_settings` | Setting | 1 | مستخدم — مفتاح `internal:ip_hash_salt` فقط |
| `leads` | Lead | 0 | مستخدم (جاهز — نموذج التواصل يكتب هنا) |
| `lead_events` | LeadEvent | 0 | مستخدم (جاهز) |
| `ServiceRecord` | ServiceRecord | **9** | مستخدم — الصفحة العامة تقرأ منه |
| `PackageCategoryRecord` | PackageCategoryRecord | **8** | مستخدم — صفحة الباقات تقرأ منه |
| `PackageRecord` | PackageRecord | **24** | مستخدم — صفحة الباقات تقرأ منه |
| `ContentItem` | ContentItem | 0 | مستخدم (جاهز — محتوى الفيديو/الأسئلة) |
| `PageEvent` | PageEvent | **59** | مستخدم — أحداث تحليلات الطرف الأول |

**النسخ الاحتياطي:** §1. **لم تُعدَّل أي بيانات.**

---

## 6) أصول `public/` (141MB — 292 ملفًا)

| المجلد | ملفات | الحجم | غير مُشار إليه نصيًا |
|---|---|---|---|
| `/brand` | 6 | 3.6MB | 4 ملفات (2.7MB) — **انظر الحماية أدناه** |
| `/images` | 66 | 59MB | 0 |
| `/services` | 137 | 33MB | 42 ملفًا (3.6MB) |
| `/marketing` | 58 | 42MB | 4 ملفات (7.1MB) |
| `/pages` | 10 | 2.3MB | 0 |
| `/wd-showcase` | 9 | 1.1MB | 0 |
| `/consult` | 1 | 160KB | 0 |
| ملفات جذر (`favicon-16/32/192.png`, `manifest.webmanifest`, `og.png`) | 5 | ~295KB | 0 (manifest + SEO) |

**منهجية:** فُحص كل ملف مقابل كل مصادر `src/` + الإعدادات + `manifest.webmanifest`. قاعدة البيانات **لا تخزّن أي مسارات أصول** (حقول الأيقونات أسماء lucide: `code`/`trend`؛ الإعداد الوحيد مفتاح salt داخلي).

### 6.1 الملفات الـ 50 غير المُشار إليها — تصنيفها

| الفئة | الملفات | القرار المقترح (Phase 4، بموافقتك) |
|---|---|---|
| **أصول علامة تجارية** | `brand/logo-full.png`, `logo-full-dark.png`, `logo-mark-dark.png`, `logo-word.png` (2.7MB) | **محمية — لا تُحذف أبدًا** (قائمة never-delete). المستخدَم فعليًا: `logo-mark-transparent.png` (18 مرجعًا) و`logo-mark.png` (6 مراجع) |
| **نسخ PNG أصلية مضغوطة** | `marketing/media-production/hero/mp-hero-{desktop,mobile}-{light,dark}.png` (7.1MB) | غير مؤكد — الصفحة تستخدم `.webp`/`.jpg`؛ الـ PNG تبدو نسخًا مصدرية → **أرشفة** |
| **تكرارات SEO قديمة (Task 46)** | `services/seo/hero/main-task46.webp`, `main-light-task46.webp`, `specialist.webp`, `hero/specialist.webp`, `hero.webp`, `hero-main.png`, `hero-laptop.webp`, `card-*.png/webp` المزدوجة، … | غير مستخدمة — استُبدلت بأصول أحدث في مسارات أخرى → **أرشفة** |
| **تكرارات graphic-design قديمة** | `pf-*.webp` (6)، `uc-*.webp` (4)، `hero/hero-dark.webp`, `hero-light.webp`, `brand-system.webp` (~600KB) | غير مستخدمة — الصفحة تستخدم `portfolio/*.webp` و`hero-bg-*` الجديدة → **أرشفة** |

القائمة الكاملة بالمسارات الدقيقة: `backups/phase0-assets.json`.

---

## 7) متغيرات البيئة (أسماء فقط — لا قيم)

| الاسم | النوع | الاستخدام | الحالة |
|---|---|---|---|
| `DATABASE_URL` | تشغيل | Prisma — مسار قاعدة SQLite المحلية | موجود في `.env` |
| `NEXT_PUBLIC_SITE_URL` | بناء | كل الروابط المطلقة (canonical/OG/JSON-LD/sitemap) | مُوثق في `.env.example`، غير مُعيَّن حاليًا (الكود يعمل بfallback لطلب origin) |
| `SMTP_HOST` / `EMAIL_HOST` | تشغيل (اختياري) | حالة إشعارات البريد في إعدادات اللوحة | يُقرآن شرطيًا — غير مُعيَّنين |
| `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_INITIAL_PASSWORD` | تشغيل سكربت مرة واحدة | `scripts/create-admin.mjs` فقط | أسماء فقط — القيم تُمرر وقت التشغيل ولا تُخزن |

### 🔒 ملاحظة أمنية: `.env` متتبَّع في Git
`.gitignore` يستثني `.env*` لكن الملف أُدرج في Git قبل ذلك (يظهر في `git ls-files`). **فُحص التاريخ الكامل للملف عبر كل الالتزامات: لم يحتوِ إلا على مسار قاعدة بيانات محلية (لا مفاتيح API ولا كلمات مرور ولا اتصالات شبكة) — خطورة التعرض منخفضة ولا يوجد ما يجب تدويره (rotation) فعليًا.** مع ذلك، وفق قواعد البرومبت يُدرج في Phase 4: `git rm --cached .env` (إزالة من التتبع فقط، الملف يبقى) — بانتظار موافقتك.

---

## 8) مجلدات جذر المشروع غير التشغيلية

| المجلد/الملف | الملفات | الحجم | التصنيف |
|---|---|---|---|
| `scripts/` | 2,365 | **656MB** | أدوات QA/توليد أصول (2,361 متتبعة في Git) — **غير مؤكد**: تراث أدوات تطوير؛ تنظيفها/أرشفتها قرار Phase 4/5 |
| `download/` | 466 | **338MB** | لقطات QA ومخرجات مهام سابقة (متتبعة في Git) — مرشح قوي للأرشفة بموافقتك |
| `upload/` | 40 | 74MB | ملفات رفعها المالك — **لا يُمس** |
| `assets-raw/` | 51 | 15MB | أصول خام قبل المعالجة — غير مؤكد (أرشفة) |
| `tool-results/` | 41 | 2MB | مستثنى من Git — غير مؤكد |
| `skills/` | 167 | 3.3MB | مهام بيئة البناء — **ليس جزءًا من المشروع** |
| `tests/` | 3 | 16KB | سكربتات بناء runtime — غير مؤكد (لا CI يستهلكها) |
| `examples/websocket` | 2 | 20KB | مثال scaffold — غير مستخدم على الأرجح |
| `mini-services/` | 1 | 4KB | ملف متبقٍ — غير مؤكد |
| `backups/` | 16 | 364KB | نسخة Phase 0 (هذا العمل) — محمية |
| `db/custom.db` | 1 | 196KB | قاعدة البيانات الحية — **لا يُمس** |
| `wyg-1440.png`, `wyg-1440-b.png`, `wyg-1920.png` | 3 | ~350KB | لقطات جذر بلا أي مرجع — غير مستخدمة |
| `dev.log`, `tsconfig.tsbuildinfo` | — | — | مخرجات بناء/سجلات — مستثناة من Git أصلًا |
| `Caddyfile` | 1 | — | **إعداد استضافة — لا يُلمس** (قاعدة ثابتة) |
| `BACKUP_MANIFEST.txt`, `JANUS_PROJECT_STATE.md`, `JANUS_SITE_MAP.md`, `worklog.md` | 4 | — | وثائق حالة المشروع — غير مؤكد (أرشفة/نقل إلى docs/) |

---

## 9) ملخص ما لم يُنفذ بعد (خارج نطاق Phase 0)

- Phase 1: رابط «الإدارة» في الفوتر — **لم يُبدأ**
- Phase 2: تعزيز noindex/CSRF/تدقيق الجلسة — **لم يُبدأ** (الأساس موجود مسبقًا: X-Robots-Tag وCache-Control وCSP وrobots.ts من مرحلة بناء اللوحة)
- Phase 3: القفل الدائم لشاشة المدير الأول + تحسينات سكربت الاستعادة — **لم يُبدأ** (`scripts/create-admin.mjs` موجود مسبقًا ويعمل من الطرفية فقط)
- Phase 4: التنظيف — **بانتظار موافقتك الصريحة على هذا الجرد**
- Phase 5: إعادة الهيكلة — لم تبدأ

**⚠️ تنبيه أمني قائم (من البرومبت نفسه):** شاشة «إنشاء المدير الأول» ما زالت متاحة لأي زائر يعرف الرابط لأن `users = 0`. سيُعالج في Phase 3، وبعدها يجب أن تنشئ حسابك فورًا.

---

## 10) نتيجة البناء والفحص الختامي للمرحلة

بعد اعتماد هذا الجرد يُنفَّذ `npm run build` ويُتحقق من فتح الصفحات العامة (الرئيسية/خدمة/باقات/تواصل) — النتيجة تُوثَّق في تقرير تسليم المرحلة. الجرد نفسه لم يغير أي ملف تشغيلي (أُنشئ فقط `docs/inventory.md` + ملفات بيانات في `backups/` + سكربتات قراءة في `scripts/phase0-*.cjs`).

---

*ملفات البيانات الآلية الكاملة: `backups/phase0-code-usage.json` · `backups/phase0-reachability.json` · `backups/phase0-merged-usage.json` · `backups/phase0-assets.json` · `backups/phase0-recovery-20261129-0451UTC/BACKUP_MANIFEST.json`*
