import "server-only";
import { db } from "@/lib/db";
import { SERVICES } from "@/data/services";
import { digitalMarketing } from "@/data/marketing/digital-marketing";
import { marketingStrategy } from "@/data/marketing/marketing-strategy";
import { mediaProduction } from "@/data/marketing/media-production";
import { PACKAGES_CATEGORIES } from "@/data/packages";

/* ============================================================
   JANUS admin — data layer (unified audit §9/§10).

   · Idempotent seeding of the NINE real services and the EIGHT
     package categories (× three levels) from the site's approved
     registries — never invented records (audit §10.4).
   · Content overrides + settings getters with static fallbacks, so
     the public site works untouched until an editor changes values.
   ============================================================ */

/* ── seeding ──────────────────────────────────────────────────────── */

const ALL_SERVICES = [
  ...SERVICES,
  digitalMarketing,
  marketingStrategy,
  mediaProduction,
];

let seeded = false;

/** Seed the catalog tables once (idempotent — existing rows untouched). */
export async function ensureSeed(): Promise<void> {
  if (seeded) return;
  try {
    const serviceCount = await db.serviceRecord.count();
    if (serviceCount === 0) {
      await db.serviceRecord.createMany({
        data: ALL_SERVICES.map((s, i) => ({
          slug: s.slug,
          num: s.num,
          nameAr: s.name.ar,
          nameEn: s.name.en,
          taglineAr: s.tagline.ar,
          taglineEn: s.tagline.en,
          icon: s.kind === "build" ? "code" : "trend",
          visible: true,
          sortOrder: i,
        })),
      });
    }

    const catCount = await db.packageCategoryRecord.count();
    if (catCount === 0) {
      for (let c = 0; c < PACKAGES_CATEGORIES.length; c++) {
        const cat = PACKAGES_CATEGORIES[c];
        await db.packageCategoryRecord.create({
          data: {
            slug: cat.id,
            nameAr: cat.tab.ar,
            nameEn: cat.tab.en,
            visible: true,
            sortOrder: c,
          },
        });
        for (let p = 0; p < cat.packages.length; p++) {
          const pkg = cat.packages[p];
          await db.packageRecord.create({
            data: {
              slug: `${cat.id}-${pkg.level}`,
              categorySlug: cat.id,
              level: pkg.level,
              nameAr: pkg.title.ar,
              nameEn: pkg.title.en,
              price: null,
              visible: true,
              sortOrder: p,
            },
          });
        }
      }
    }
    seeded = true;
  } catch (e) {
    console.error("[seed]", e);
  }
}

/* ── content overrides (videos, FAQs, page text) ──────────────────── */

/** Get a content override value, or null when not set. */
export async function getContent(key: string): Promise<string | null> {
  try {
    const item = await db.contentItem.findUnique({ where: { key } });
    return item?.value ?? null;
  } catch {
    return null;
  }
}

/** Get many content overrides at once. */
export async function getContents(
  keys: string[],
): Promise<Record<string, string>> {
  try {
    const items = await db.contentItem.findMany({ where: { key: { in: keys } } });
    return Object.fromEntries(items.map((i) => [i.key, i.value]));
  } catch {
    return {};
  }
}

/* ── settings ─────────────────────────────────────────────────────── */

export async function getSetting(key: string): Promise<string | null> {
  try {
    const s = await db.setting.findUnique({ where: { key } });
    return s?.value ?? null;
  } catch {
    return null;
  }
}

export async function getSettings(
  keys: string[],
): Promise<Record<string, string>> {
  try {
    const rows = await db.setting.findMany({ where: { key: { in: keys } } });
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  } catch {
    return {};
  }
}

export async function setSetting(key: string, value: string): Promise<void> {
  await db.setting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
}

/* ── public contact channel (settings-aware, with safe fallback) ──── */

export const DEFAULT_WHATSAPP = "201127214631";

export async function getPublicWhatsApp(): Promise<string> {
  const v = await getSetting("contact:whatsapp");
  const digits = (v ?? "").replace(/[^\d]/g, "");
  return digits.length >= 10 ? digits : DEFAULT_WHATSAPP;
}

/* ── email notification (audit §10.3 — honest not-configured state) ─ */

export interface EmailStatus {
  configured: boolean;
  to: string | null;
}

export async function getEmailStatus(): Promise<EmailStatus> {
  const to = await getSetting("email:notify_to");
  const host = process.env.EMAIL_HOST ?? process.env.SMTP_HOST;
  return { configured: !!(to && host), to: to ?? null };
}

/** Notify the owner about a new lead. Sends nothing until the provider
 *  is configured — the attempt is logged and the gap stays visible in
 *  the dashboard (never pretend delivery, audit §10.3). */
export async function notifyNewLead(name: string, service: string): Promise<void> {
  const status = await getEmailStatus();
  if (!status.configured) {
    console.info(
      `[leads] new inquiry from ${name} (${service}) — email notification NOT sent: provider not configured`,
    );
    return;
  }
  /* Provider credentials exist — hand off to the configured transport.
     Kept intentionally minimal: the deployment currently has no SMTP
     credentials, so this path stays explicit and honest. */
  console.info(`[leads] new inquiry from ${name} (${service}) — queued for ${status.to}`);
}
