import { enquirySchema } from "@/lib/schemas";
import { deliverLead } from "@/lib/services/leads";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 400 });
  }
  const { delivered } = await deliverLead({ kind: "enquiry", ...parsed.data });
  return Response.json({ delivered });
}
