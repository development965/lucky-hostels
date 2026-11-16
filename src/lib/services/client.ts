import type { EnquiryInput, VisitInput } from "../schemas";

export type SubmitResult = { ok: true; delivered: boolean } | { ok: false; error: string };

async function post(path: string, body: unknown): Promise<SubmitResult> {
  try {
    const res = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => null)) as { delivered?: boolean; error?: string } | null;
    if (!res.ok) return { ok: false, error: json?.error ?? "Something went wrong. Please try again." };
    return { ok: true, delivered: Boolean(json?.delivered) };
  } catch {
    return { ok: false, error: "We could not reach the server. Check your connection and try again." };
  }
}

export const submitEnquiry = (data: EnquiryInput) => post("/api/enquiry", data);
export const submitVisit = (data: VisitInput) => post("/api/visit", data);
