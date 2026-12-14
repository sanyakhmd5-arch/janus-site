import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requirePage } from "@/lib/authz";

/* Deep links (notification bell, CSV ids…) land on /admin/leads/<id>.
 * The lead workspace lives in /admin/leads with a side detail panel —
 * this route simply forwards there, keeping old links working. */
export default async function AdminLeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requirePage("leads.read");
  const { id } = await params;
  const lead = await db.lead.findUnique({ where: { id }, select: { id: true, deletedAt: true } });
  if (!lead) notFound();

  /* Deleted leads open directly in the trash view. */
  const view = lead.deletedAt ? "?view=trash&" : "?";
  redirect(`/admin/leads${view}selected=${encodeURIComponent(lead.id)}`);
}
