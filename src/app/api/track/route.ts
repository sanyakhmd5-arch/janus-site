import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

/* POST /api/track — first-party pageview beacon (unified audit §9.6).
 *
 * Privacy model: records ONLY path + referrer domain + coarse device
 * class. No cookies, no IP storage, no fingerprints. The client beacon
 * respects navigator.doNotTrack and sends nothing for DNT=1 users. */
const schema = z.object({
  path: z
    .string()
    .min(1)
    .max(300)
    .regex(/^\/[^\s]*$/),
  referrer: z.string().max(300).optional().nullable(),
  device: z.enum(["desktop", "mobile", "tablet", "unknown"]).default("unknown"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    const { path, referrer, device } = parsed.data;

    /* never record the dashboard itself */
    if (path.startsWith("/admin")) {
      return NextResponse.json({ ok: true });
    }

    /* store only the referrer ORIGIN — no query strings, no full URLs
       that could carry PII */
    let ref: string | null = null;
    if (referrer) {
      try {
        ref = new URL(referrer).origin;
      } catch {
        ref = null;
      }
    }

    await db.pageEvent.create({
      data: { path, referrer: ref, device, type: "pageview" },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
