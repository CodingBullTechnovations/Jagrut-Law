import { NextResponse } from "next/server";
import { contactEnquirySchema, contactRequestSchema } from "@/lib/security/contact";
import { checkRateLimit, RateLimitConfigurationError } from "@/lib/security/rate-limit";
import { sendContactEnquiryEmail } from "@/lib/email/contact";
import { createContactEnquiryRecord } from "@/lib/supabase/admin-safe";
import { EmailConfigurationError } from "@/lib/email/provider";

export async function POST(request: Request) {
  try {
    const rateLimit = await checkRateLimit(request, 5, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rateLimit.retryAfterSeconds) }
        },
      );
    }

    const body = await request.json();
    const parsed = contactRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
    }

    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const enquiry = contactEnquirySchema.parse(parsed.data);
    await createContactEnquiryRecord(enquiry);
    await sendContactEnquiryEmail(enquiry);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    if (error instanceof EmailConfigurationError) {
      return NextResponse.json(
        { error: "Contact service is temporarily unavailable. Please try again later." },
        { status: 503 },
      );
    }

    if (error instanceof RateLimitConfigurationError) {
      return NextResponse.json(
        { error: "Contact service is temporarily unavailable. Please try again later." },
        { status: 503 },
      );
    }

    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please try again shortly." },
      { status: 500 },
    );
  }
}
