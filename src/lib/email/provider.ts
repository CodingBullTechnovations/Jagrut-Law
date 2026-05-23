import "server-only";

export class EmailConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigurationError";
  }
}

type EmailPayload = {
  to: string;
  from: string;
  subject: string;
  text: string;
  replyTo?: string;
};

type EmailProvider = {
  send(payload: EmailPayload): Promise<void>;
};

function getRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new EmailConfigurationError(`Missing required email env: ${name}`);
  }
  return value;
}

function createResendProvider(): EmailProvider {
  const apiKey = getRequiredEnv("RESEND_API_KEY");

  return {
    async send(payload) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: payload.from,
          to: [payload.to],
          subject: payload.subject,
          text: payload.text,
          reply_to: payload.replyTo
        })
      });

      if (!response.ok) {
        throw new Error(`Email delivery failed with status ${response.status}.`);
      }
    }
  };
}

export function getEmailProvider(): EmailProvider {
  const provider = process.env.CONTACT_EMAIL_PROVIDER?.trim().toLowerCase();

  if (!provider) {
    throw new EmailConfigurationError("No email provider configured. Set CONTACT_EMAIL_PROVIDER.");
  }

  if (provider === "resend") {
    return createResendProvider();
  }

  throw new EmailConfigurationError(`Unsupported CONTACT_EMAIL_PROVIDER value: ${provider}`);
}

