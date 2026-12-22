"use client";

import { FormEvent, useState } from "react";
import { hospital, services } from "@/lib/content";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const service = String(form.get("service") || "").trim();
    const message = String(form.get("message") || "").trim();
    const subject = encodeURIComponent(`Website message from ${name || "a visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nService: ${service}\n\n${message}`);
    window.location.href = `mailto:${hospital.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="contact-form">
      <label>
        <span className="sr-only">Your name</span>
        <input required name="name" placeholder="Enter your name" />
      </label>
      <label>
        <span className="sr-only">Phone</span>
        <input required name="phone" placeholder="Enter your phone number" />
      </label>
      <label>
        <span className="sr-only">Service</span>
        <select name="service" defaultValue="">
          <option value="" disabled>
            Service
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.name}>
              {service.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className="sr-only">Message</span>
        <input required name="message" placeholder="Your message" />
      </label>
      <div className="contact-form-actions">
        <button type="submit" className="cta-pill dark">
          Open an email
          <span aria-hidden>↗</span>
        </button>
        <p>
          {sent
            ? `Your email app should open. For an emergency, call ${hospital.phoneDisplay}.`
            : `This opens your email to ${hospital.email}. It does not book a clinic slot.`}
        </p>
      </div>
    </form>
  );
}
