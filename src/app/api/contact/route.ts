import { NextResponse } from "next/server";
import { company } from "@/data/company";
import {
  isHoneypotTriggered,
  validateContactForm,
  type ContactFormData,
} from "@/lib/contact";

type ContactPayload = Omit<ContactFormData, "companyWebsite">;

async function deliverContactInquiry(data: ContactPayload): Promise<void> {
  if (process.env.CONTACT_WEBHOOK_URL) {
    const response = await fetch(process.env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        to: process.env.CONTACT_TO_EMAIL ?? company.email,
        source: "idexa-contact-form",
      }),
    });

    if (!response.ok) {
      throw new Error("Contact delivery failed.");
    }

    return;
  }

  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? `Idexa Contact <onboarding@resend.dev>`,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: data.subject.trim()
          ? `Idexa Inquiry: ${data.subject.trim()}`
          : "Idexa Contact Form Inquiry",
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          data.company.trim() ? `Company: ${data.company}` : null,
          data.subject.trim() ? `Subject: ${data.subject}` : null,
          "",
          data.message,
        ]
          .filter(Boolean)
          .join("\n"),
      }),
    });

    if (!response.ok) {
      throw new Error("Contact delivery failed.");
    }

    return;
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[contact] Inquiry received (delivery not configured):", data);
    return;
  }

  throw new Error(
    "Contact delivery is not configured. Set CONTACT_WEBHOOK_URL or RESEND_API_KEY and CONTACT_TO_EMAIL.",
  );
}

export async function POST(request: Request) {
  let body: ContactFormData;

  try {
    body = (await request.json()) as ContactFormData;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  if (isHoneypotTriggered(body)) {
    return NextResponse.json({ ok: true });
  }

  const validationErrors = validateContactForm(body);
  if (validationErrors) {
    return NextResponse.json(
      { error: "Please correct the highlighted fields." },
      { status: 400 },
    );
  }

  const payload: ContactPayload = {
    name: body.name.trim(),
    email: body.email.trim(),
    company: body.company.trim(),
    subject: body.subject.trim(),
    message: body.message.trim(),
  };

  try {
    await deliverContactInquiry(payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] Delivery error:", error);
    return NextResponse.json(
      {
        error:
          "We could not send your inquiry at this time. Please email us directly.",
      },
      { status: 503 },
    );
  }
}
