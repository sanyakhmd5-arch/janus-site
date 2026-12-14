/*
  Phase 1 — leads + lead_events (staged admin spec §2), replacing the
  Phase-0 stopgap ProjectInquiry table.

  Order matters: the new tables are created FIRST, every existing
  ProjectInquiry row is carried over (field mapping + the status enum
  change negotiation → in_progress), and only then is the old table
  dropped. No data is lost.
*/

-- CreateTable
CREATE TABLE "leads" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "company" TEXT,
    "message" TEXT NOT NULL,
    "serviceSlug" TEXT,
    "packageLabel" TEXT,
    "source" TEXT NOT NULL DEFAULT 'contact_form',
    "pageUrl" TEXT,
    "lang" TEXT NOT NULL DEFAULT 'ar',
    "status" TEXT NOT NULL DEFAULT 'new',
    "internalNotes" TEXT,
    "assignedTo" TEXT,
    "utmSource" TEXT,
    "utmMedium" TEXT,
    "utmCampaign" TEXT,
    "ipHash" TEXT,
    "deletedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "lead_events" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "leadId" TEXT NOT NULL,
    "userId" TEXT,
    "type" TEXT NOT NULL,
    "payload" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "lead_events_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "leads" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "leads_status_idx" ON "leads"("status");

-- CreateIndex
CREATE INDEX "leads_createdAt_idx" ON "leads"("createdAt");

-- CreateIndex
CREATE INDEX "leads_deletedAt_idx" ON "leads"("deletedAt");

-- CreateIndex
CREATE INDEX "lead_events_leadId_createdAt_idx" ON "lead_events"("leadId", "createdAt");

-- Data copy: ProjectInquiry → leads.
--   message       ← details
--   serviceSlug   ← service (slug registry unchanged)
--   packageLabel  ← pkg
--   pageUrl       ← source (the old column stored the submitting page URL)
--   source        ← derived: a package context means the packages-page button
--   status        ← negotiation → in_progress (spec enum), others unchanged
INSERT INTO "leads" (
    "id", "name", "email", "phone", "company", "message",
    "serviceSlug", "packageLabel", "source", "pageUrl", "lang",
    "status", "internalNotes", "createdAt", "updatedAt"
)
SELECT
    "id", "name", "email", "phone", "company", "details",
    "service", "pkg",
    CASE WHEN "pkg" IS NOT NULL AND "pkg" != '' THEN 'package_button' ELSE 'contact_form' END,
    "source",
    "lang",
    CASE "status" WHEN 'negotiation' THEN 'in_progress' ELSE "status" END,
    "notes",
    "createdAt", "updatedAt"
FROM "ProjectInquiry";

-- DropTable (after the copy above — safe)
PRAGMA foreign_keys=off;
DROP TABLE "ProjectInquiry";
PRAGMA foreign_keys=on;
