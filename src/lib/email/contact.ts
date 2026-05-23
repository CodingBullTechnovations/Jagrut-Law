import "server-only";
import type { ContactEnquiryInput } from "@/types/contact";
import { EmailConfigurationError, getEmailProvider } from "@/lib/email/provider";

function getRequiredContactEmailEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new EmailConfigurationError(`Missing required contact email env: ${name}`);
  }
  return value;
}

function formatEnquiryEmail(input: ContactEnquiryInput): string {
  return [
    "New contact enquiry from Jagrut Law Firm website",
    "",
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Email: ${input.email}`,
    `City/Country: ${input.location}`,
    `Legal Matter Category: ${input.legalCategory}`,
    "",
    "Short Message:",
    input.message,
    "",
    `Consent: ${input.consent ? "Yes" : "No"}`,
  ].join("\n");
}

export async function sendContactEnquiryEmail(input: ContactEnquiryInput): Promise<void> {
  const provider = getEmailProvider();
  const to = getRequiredContactEmailEnv("CONTACT_EMAIL_TO");
  const from = getRequiredContactEmailEnv("CONTACT_EMAIL_FROM");
  const replyTo = process.env.CONTACT_EMAIL_REPLY_TO?.trim() || input.email;

  await provider.send({
    to,
    from,
    replyTo,
    subject: `New enquiry: ${input.legalCategory}`,
    text: formatEnquiryEmail(input),
  });
}
