"use client";

import { FormEvent, useState } from "react";
import { hospital } from "@/lib/content";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const message = String(form.get("message") || "").trim();
    const subject = encodeURIComponent(`Website message from ${name || "a visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\n\n${message}`);
    window.location.href = `mailto:${hospital.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm">
        Your name
        <input
          required
          name="name"
          className="h-12 rounded-2xl border border-[#d7e6da] bg-[#f7faf7] px-4 outline-none focus:border-[#166719]"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Phone
        <input
          required
          name="phone"
          className="h-12 rounded-2xl border border-[#d7e6da] bg-[#f7faf7] px-4 outline-none focus:border-[#166719]"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Message
        <textarea
          required
          name="message"
          rows={5}
          className="rounded-2xl border border-[#d7e6da] bg-white px-4 py-3 outline-none focus:border-[#166719]"
        />
      </label>
      <button type="submit" className="btn-primary w-fit">
        Open an email to UNTH
      </button>
      {sent ? (
        <p className="text-sm leading-6 text-[#4d6354]">
          Your email app should open with the message. For an emergency, call {hospital.phoneDisplay}.
        </p>
      ) : (
        <p className="text-sm leading-6 text-[#4d6354]">
          This form opens your email to {hospital.email}. It does not book a clinic slot.
        </p>
      )}
    </form>
  );
}
