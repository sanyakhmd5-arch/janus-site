import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireApi } from "@/lib/authz";
import { checkGeneralRateLimit, requestIp } from "@/lib/auth";

/* GET /api/admin/leads/export — CSV export of leads (Phase 1).
 *
 * Server-side auth via the single reusable guard (leads.export —
 * admin/editor; viewers are read-only without export). A general
 * rate limit applies to the administrative API. No data leaves
 * without a valid session. `?view=trash` exports the soft-deleted
 * rows instead (deleted_at column included either way). */

const STATUSES = ["new", "in_progress", "replied", "closed"];

function csvCell(value: unknown): string {
  const s = value === null || value === undefined ? "" : String(value);
  /* escape double quotes; wrap when needed */
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export async function GET(req: Request) {
  const { user, response } = await requireApi("leads.export");
  if (response) return response;

  /* General rate limit on the admin API (spec §3). */
  const limit = checkGeneralRateLimit(
    "admin-api",
    `${await requestIp()}:${user.id}`,
    60,
    60 * 1000,
  );
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "RATE_LIMITED", retryInMin: limit.retryInMin },
      { status: 429 },
    );
  }

  const { searchParams } = new URL(req.url);
  const status = STATUSES.includes(searchParams.get("status") ?? "")
    ? searchParams.get("status")!
    : undefined;
  const trash = searchParams.get("view") === "trash";

  const leads = await db.lead.findMany({
    where: {
      deletedAt: trash ? { not: null } : null,
      ...(status ? { status } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  const header = [
    "id",
    "created_at",
    "name",
    "email",
    "phone",
    "company",
    "service",
    "package",
    "source",
    "page_url",
    "lang",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "status",
    "internal_notes",
    "deleted_at",
    "message",
  ];
  const rows = leads.map((l) =>
    [
      l.id,
      l.createdAt.toISOString(),
      l.name,
      l.email,
      l.phone,
      l.company,
      l.serviceSlug,
      l.packageLabel,
      l.source,
      l.pageUrl,
      l.lang,
      l.utmSource,
      l.utmMedium,
      l.utmCampaign,
      l.status,
      l.internalNotes,
      l.deletedAt ? l.deletedAt.toISOString() : "",
      l.message,
    ]
      .map(csvCell)
      .join(","),
  );

  /* BOM so Excel opens Arabic UTF-8 correctly */
  const csv = "\uFEFF" + [header.join(","), ...rows].join("\r\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="janus-leads${trash ? "-trash" : ""}-${new Date()
        .toISOString()
        .slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
