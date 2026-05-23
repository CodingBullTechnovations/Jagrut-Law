"use client";

import { useState } from "react";

/** 
 * Contact form UI wired to secure backend API.
 */
export function ContactFormUI() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      location: String(formData.get("city") ?? ""),
      legalCategory: String(formData.get("category") ?? ""),
      message: String(formData.get("message") ?? ""),
      consent: formData.get("consent") === "on",
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const responseBody = (await response.json().catch(() => null)) as { error?: string } | null;
        setErrorMessage(responseBody?.error ?? "Unable to submit enquiry right now. Please try again.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setErrorMessage("Unable to submit enquiry right now. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="jlf-glass" style={{ padding: "2rem", textAlign: "center" }}>
        <h3 style={{ color: "var(--color-gold-accent)", marginBottom: "1rem" }}>Inquiry Received</h3>
        <p style={{ color: "var(--color-text-secondary)" }}>
          Thank you for reaching out. A member of our team will review your inquiry and contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form className="jlf-form" onSubmit={handleSubmit}>
      <div style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="jlf-form__group">
        <label htmlFor="name" className="jlf-form__label">Full Name</label>
        <input type="text" id="name" name="name" required className="jlf-form__input" placeholder="Enter your full name" />
      </div>

      <div className="jlf-form__grid">
        <div className="jlf-form__group">
          <label htmlFor="phone" className="jlf-form__label">Phone Number</label>
          <input type="tel" id="phone" name="phone" required className="jlf-form__input" placeholder="+91" />
        </div>
        <div className="jlf-form__group">
          <label htmlFor="email" className="jlf-form__label">Email Address</label>
          <input type="email" id="email" name="email" required className="jlf-form__input" placeholder="Enter your email" />
        </div>
      </div>

      <div className="jlf-form__group">
        <label htmlFor="city" className="jlf-form__label">City / Country</label>
        <input type="text" id="city" name="city" required className="jlf-form__input" placeholder="e.g. Mumbai, India" />
      </div>

      <div className="jlf-form__group">
        <label htmlFor="category" className="jlf-form__label">Legal Matter Category</label>
        <select id="category" name="category" required className="jlf-form__select" defaultValue="">
          <option value="" disabled>Select a category</option>
          <option value="property">Property &amp; Civil Matters</option>
          <option value="family">Family Law &amp; Mutual Divorce</option>
          <option value="consumer">Consumer &amp; Business Disputes</option>
          <option value="nri">NRI Legal Services</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="jlf-form__group">
        <label htmlFor="message" className="jlf-form__label">Short Message (Do not include sensitive legal facts)</label>
        <textarea id="message" name="message" required className="jlf-form__textarea" placeholder="Briefly describe what you need assistance with..."></textarea>
      </div>

      <div className="jlf-form__checkbox-group">
        <input type="checkbox" id="consent" name="consent" required className="jlf-form__checkbox" />
        <label htmlFor="consent" className="jlf-form__checkbox-label">
          I consent to Jagrut Law Firm contacting me regarding this inquiry. I understand that submitting this form does not create an advocate-client relationship.
        </label>
      </div>

      <button type="submit" className="jlf-btn jlf-btn--primary" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Request Consultation"}
      </button>

      {status === "error" && errorMessage ? (
        <p style={{ marginTop: "0.75rem", color: "var(--color-text-secondary)" }} role="alert">
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}
