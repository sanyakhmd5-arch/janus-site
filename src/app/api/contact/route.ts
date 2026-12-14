import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { notifyNewLead } from "@/lib/admin-data";
import { checkGeneralRateLimit, hashIp, requestIp } from "@/lib/auth";
import { SERVICE_OPTIONS } from "@/lib/site";

/* ============================================================
   POST /api/contact — store a lead (Phase 1, spec §2/§3; round-two
   §6.3 hardening).

   · Rate limit: 5 requests/minute/IP (429 beyond that).
   · Honeypot: the invisible "companyWebsite" field. Bots that fill
     it get a normal-looking success — nothing is stored. Humans
     never see the field, so real submissions are unaffected.
   · Minimum submission time: the client reports when the form was
     rendered (formStartedAt); submissions faster than 2s are bots.
   · URL rejection: link spam (http/https/www) in the free-text
     fields is rejected server-side (§6.3).
   · UTM capture: utm_source / utm_medium / utm_campaign sent by the
     form (read once from the landing URL, no cookies involved).
   · IP: stored ONLY as a salted hash (privacy minimization).
   · Max input lengths enforced by the zod schema below.
   ============================================================ */

const MIN_SUBMIT_MS = 2000;
const URL_RE = /(?:https?:\/\/|www\.)\S+/i;

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(190),
  phone: z.string().max(40).optional().nullable(),
  company: z.string().max(160).optional().nullable(),
  service: z.string().min(1).max(60),
  details: z.string().min(10).max(5000),
  lang: z.enum(["ar", "en"]).default("ar"),
  /* leads-module context (Phase 1) */
  pkg: z.string().max(120).optional().nullable(),
  pageUrl: z.string().max(500).optional().nullable(),
  utmSource: z.string().max(120).optional().nullable(),
  utmMedium: z.string().max(120).optional().nullable(),
  utmCampaign: z.string().max(120).optional().nullable(),
  /* honeypot — must stay empty */
  companyWebsite: z.string().max(500).optional().nullable(),
  /* client-side form render timestamp (minimum submit time gate) */
  formStartedAt: z.number().optional().nullable(),
});

export async function POST(req: Request) {
  try {
    /* Public rate limit: 5 req/min/IP. */
    const ip = await requestIp();
    const limit = checkGeneralRateLimit("contact", ip, 5, 60 * 1000);
    if (!limit.ok) {
      return NextResponse.json(
        { ok: false, error: "rate" },
        { status: 429, headers: { "Retry-After": "60" } },
      );
    }

    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "validation" },
        { status: 400 },
      );
    }
    const d = parsed.data;

    /* Honeypot tripped → pretend success, store nothing. */
    const honeypot = (d.companyWebsite ?? "").trim();
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true });
    }

    /* Minimum submission time (§6.3): humans need a couple of seconds
       to fill six fields; mass-submitters do not. The timestamp is
       client-reported (spoofable in principle — defense in depth, the
       rate limit + honeypot remain the primary gates). */
    if (d.formStartedAt && Number.isFinite(d.formStartedAt)) {
      const elapsed = Date.now() - d.formStartedAt;
      if (elapsed >= 0 && elapsed < MIN_SUBMIT_MS) {
        return NextResponse.json(
          { ok: false, error: "too_fast" },
          { status: 400 },
        );
      }
    }

    /* URL rejection (§6.3): link spam in free-text fields. */
    const urlIn = [d.name, d.company ?? "", d.details].some((f) => URL_RE.test(f));
    if (urlIn) {
      return NextResponse.json(
        { ok: false, error: "links_not_allowed" },
        { status: 400 },
      );
    }

    /* validate the service against the registry so the leads module
       always shows a known value */
    const service = (SERVICE_OPTIONS as readonly string[]).includes(d.service)
      ? d.service
      : "other";

    /* A package context means the visitor came through a packages-page
       CTA (source enum: contact_form | package_button). */
    const source = d.pkg && d.pkg.trim().length > 0 ? "package_button" : "contact_form";

    await db.lead.create({
      data: {
        name: d.name,
        email: d.email,
        phone: d.phone || null,
        company: d.company || null,
        message: d.details,
        serviceSlug: service,
        packageLabel: d.pkg || null,
        source,
        pageUrl: d.pageUrl || null,
        lang: d.lang,
        utmSource: d.utmSource || null,
        utmMedium: d.utmMedium || null,
        utmCampaign: d.utmCampaign || null,
        ipHash: await hashIp(ip),
        status: "new",
      },
    });

    /* email notification — sends only when the provider is configured;
       otherwise the dashboard shows the honest not-configured state */
    await notifyNewLead(d.name, service).catch(() => {});

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact]", e);
    return NextResponse.json(
      { ok: false, error: "server" },
      { status: 500 },
    );
  }
}
