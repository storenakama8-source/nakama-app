import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { sendContactEmail, sendContactWhatsApp } from "@/lib/notifications";

/** Contact form → email + WhatsApp to the shop. (Previously posted to /api/order and was rejected.) */
export async function POST(req: NextRequest) {
  try {
    const parsed = contactSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Please check your name, phone and city." }, { status: 400 });
    }

    const results = await Promise.allSettled([sendContactEmail(parsed.data), sendContactWhatsApp(parsed.data)]);
    results.forEach((r) => r.status === "rejected" && console.error("[Nakama] Contact notification error:", r.reason));

    if (results.every((r) => r.status === "rejected")) {
      return NextResponse.json({ error: "We couldn't send your message. Please message us on WhatsApp." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact route]", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
