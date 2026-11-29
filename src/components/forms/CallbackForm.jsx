"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/data/home";

const initialStatus = { type: "idle", message: "" };

export default function CallbackForm() {
  const [status, setStatus] = useState(initialStatus);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(initialStatus);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "We could not send your request. Please try again.");
      form.reset();
      setStatus({ type: "success", message: "Thanks — your callback request has been received. Our team will be in touch." });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="callback-form" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-field"><span>Your name</span><input autoComplete="name" maxLength={120} name="fullName" placeholder="Full name" required /></label>
        <label className="form-field"><span>Phone number</span><input autoComplete="tel" maxLength={25} name="phone" placeholder="(555) 000-0000" required type="tel" /></label>
        <label className="form-field"><span>Email address</span><input autoComplete="email" maxLength={254} name="email" placeholder="you@example.com" required type="email" /></label>
        <label className="form-field"><span>What do you need help with?</span><select defaultValue="" name="service" required><option disabled value="">Choose a service</option>{services.map((service) => <option key={service.number} value={service.title}>{service.title}</option>)}</select></label>
      </div>
      <label className="form-field mt-5"><span>Anything else we should know? <small>(optional)</small></span><textarea maxLength={2000} name="message" placeholder="Tell us a little about what you are looking for." rows={4} /></label>
      <label aria-hidden="true" className="hidden" tabIndex={-1}>Leave this field empty<input autoComplete="off" name="website" tabIndex={-1} /></label>
      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"><button className="button button-dark" disabled={isSubmitting} type="submit">{isSubmitting ? "Sending request…" : "Request a callback"}<span aria-hidden="true">↗</span></button><p className="max-w-xs text-xs leading-relaxed text-muted">Your information is only used to respond to your request.</p></div>
      <p className="mt-4 text-xs text-muted">Submitting this form means we can use your details to respond. Read our <Link className="underline underline-offset-2" href="/privacy-policy">Privacy Policy</Link>.</p>
      <p aria-live="polite" className={`mt-4 text-sm ${status.type === "error" ? "text-red-700" : status.type === "success" ? "text-forest" : ""}`}>{status.message}</p>
      <input aria-hidden="true" name="source" type="hidden" value="website-contact" readOnly />
    </form>
  );
}
