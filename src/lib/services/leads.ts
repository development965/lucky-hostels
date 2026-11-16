import "server-only";
import type { Enquiry, Visit } from "../schemas";

/**
 * Server-side lead delivery. There is no backend in this repository, so this is
 * the one place to connect one.
 *
 * Set LEADS_WEBHOOK_URL (a CRM, Google Apps Script, Zapier/Make hook, or your own
 * API) and every enquiry and visit request is POSTed there as JSON. Without it the
 * lead is validated and logged only, `delivered` is false, and the confirmation
 * screen asks the visitor to send the same details on WhatsApp so nothing is lost.
 */
export type Lead = ({ kind: "enquiry" } & Enquiry) | ({ kind: "visit" } & Visit);

export async function deliverLead(lead: Lead): Promise<{ delivered: boolean }> {
  const payload = { ...lead, receivedAt: new Date().toISOString(), source: "website" };
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) {
    console.info("[lead] no LEADS_WEBHOOK_URL set, not delivered:", payload.kind, payload.hostel);
    return { delivered: false };
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    return { delivered: res.ok };
  } catch (err) {
    console.error("[lead] webhook failed", err);
    return { delivered: false };
  }
}
