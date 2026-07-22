import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
export async function POST(request: Request) {
  try {
    const parsed = contactSchema.safeParse(await request.json());
    if (!parsed.success)
      return NextResponse.json(
        { error: "Invalid form data", issues: parsed.error.issues },
        { status: 400 },
      );
    const endpoint = process.env.CONTACT_FORM_ENDPOINT;
    if (!endpoint)
      return NextResponse.json(
        {
          error:
            "Contact delivery is not configured. Add CONTACT_FORM_ENDPOINT.",
        },
        { status: 503 },
      );
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(parsed.data),
    });
    if (!response.ok)
      return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
