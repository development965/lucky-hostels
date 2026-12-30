import "server-only";
import { getHostel } from "../data/hostels";
import type { Enquiry, Visit } from "../schemas";
import { db, hasDatabase } from "./db";

/**
 * Server-side lead delivery.
 *
 * Every enquiry and visit request is saved in the `website_enquiries` table of the
 * hostel-management database (see db/website_enquiries.sql). If LEADS_WEBHOOK_URL is
 * set, the lead is also POSTed there as JSON.
 *
 * `delivered` is true when at least one of them accepted the lead. Otherwise the
 * confirmation screen asks the visitor to send the details on WhatsApp instead.
 * Names and phone numbers are never written to the logs.
 */
export type Lead = ({ kind: "enquiry" } & Enquiry) | ({ kind: "visit" } & Visit);

async function saveLead(lead: Lead): Promise<boolean> {
  if (!hasDatabase()) return false;
  const enquiry = lead.kind === "enquiry" ? lead : null;
  const visit = lead.kind === "visit" ? lead : null;
  try {
    await db().execute(
      `INSERT INTO website_enquiries
         (kind, name, phone, branch_id, hostel, gender, sharing, food, visit_date, visit_time, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        lead.kind,
        lead.name,
        lead.phone,
        getHostel(lead.hostel)?.dbId ?? null,
        lead.hostel,
        enquiry?.gender ?? null,
        enquiry?.sharing ?? null,
        enquiry?.food ?? null,
        visit?.date ?? null,
        visit?.time ?? null,
        lead.message || null,
      ],
    );
    return true;
  } catch (err) {
    console.error("[lead] could not save to the database:", (err as { code?: string }).code ?? "unknown error");
    return false;
  }
}

async function sendToWebhook(lead: Lead): Promise<boolean> {
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString(), source: "website" }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch (err) {
    console.error("[lead] webhook failed", err);
    return false;
  }
}

export async function deliverLead(lead: Lead): Promise<{ delivered: boolean }> {
  const [saved, sent] = await Promise.all([saveLead(lead), sendToWebhook(lead)]);
  if (!saved && !sent) console.error("[lead] not delivered:", lead.kind, lead.hostel);
  return { delivered: saved || sent };
}
