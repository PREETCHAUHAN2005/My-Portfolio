import { useState } from "react";
import type { FormEvent } from "react";
import { Mail } from "lucide-react";
import { profile } from "../data/profile";

// If configured, also allow this endpoint's origin in both connect-src policies.
const FORM_ENDPOINT = "";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "draft" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    for (const [field, value, min] of [["name", name, 2], ["message", message, 10]] as const) {
      const input = form.elements.namedItem(field);
      if (value.length < min && (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) {
        input.setCustomValidity("Please enter at least " + min + " characters.");
        input.reportValidity();
        return;
      }
    }

    if (!FORM_ENDPOINT) {
      const subject = encodeURIComponent("Portfolio enquiry from " + name);
      const body = encodeURIComponent(message + "\n\n" + name + "\n" + email);
      window.location.href = "mailto:" + profile.email + "?subject=" + subject + "&body=" + body;
      setStatus("draft");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }), signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error("Delivery failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section shell contact" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="section-heading"><h2 id="contact-heading">Get in touch</h2>
        <p>I’d love to hear about machine learning internships and teams working on deep learning or applied AI.</p></div>
      <a className="contact-email" href={"mailto:" + profile.email}><Mail aria-hidden="true" size={22} />{profile.email}</a>
      <details className="contact-form"><summary>Write a message</summary>
        <form onSubmit={handleSubmit} onInput={(event) => {
          const input = event.target;
          if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) input.setCustomValidity("");
          if (status !== "sending") setStatus("idle");
        }}>
          <div className="form-pair">
            <label>Name<input name="name" autoComplete="name" minLength={2} maxLength={80} required /></label>
            <label>Email<input type="email" name="email" autoComplete="email" maxLength={120} required /></label>
          </div>
          <label>Message<textarea name="message" rows={4} minLength={10} maxLength={2000} required /></label>
          {!FORM_ENDPOINT && <p className="form-note">This opens a draft in your email app for you to send.</p>}
          <button className="button primary" type="submit" disabled={status === "sending"}>
            {FORM_ENDPOINT ? (status === "sending" ? "Sending…" : "Send message") : "Open email draft"}
          </button>
          <p role="status" className="form-feedback">
            {status === "draft" && "Continue in your email app to send. You can also use the email address above."}
            {status === "sent" && "Your message was sent."}
            {status === "error" && "Your message could not be sent. Try again or use the email address above."}
          </p>
        </form>
      </details>
    </section>
  );
}
