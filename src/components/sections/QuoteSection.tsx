"use client";

import type { FormEvent } from "react";

const inputClass =
  "mt-1 w-full rounded-icon-box border border-navy/20 bg-surface px-3 py-2.5 text-body-base text-heading outline-none focus:border-orange focus:ring-2 focus:ring-orange/30";

export function QuoteSection() {
  // Demo tanpa backend: membuka aplikasi email dengan isi form.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Quote request from ${data.get("company")}`;
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("details")}`;
    window.location.href = `mailto:sales@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="bg-navy py-14 text-inverse md:py-20">
      <div className="site-container grid gap-10 lg:grid-cols-2">
        <div>
          <p className="section-eyebrow">Request a Quote</p>
          <h2 className="mt-2 text-section font-semibold leading-tight">
            Send Us Your Drawing Requirements
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-inverse-muted">
            Tell us the part, material, quantity, and target date. Attach your drawing to the email
            that opens.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-4 rounded-icon-box border-r-4 border-orange bg-surface p-6 text-heading sm:grid-cols-2 md:p-8"
        >
          <label className="text-body-sm font-medium">
            Name
            <input name="name" autoComplete="name" required className={inputClass} />
          </label>
          <label className="text-body-sm font-medium">
            Company
            <input name="company" autoComplete="organization" required className={inputClass} />
          </label>
          <label className="text-body-sm font-medium sm:col-span-2">
            Email
            <input type="email" name="email" autoComplete="email" required className={inputClass} />
          </label>
          <label className="text-body-sm font-medium sm:col-span-2">
            Project details
            <textarea name="details" rows={4} required className={inputClass} />
          </label>
          <button
            type="submit"
            className="rounded-btn bg-orange px-6 py-3 font-semibold text-inverse transition-colors hover:bg-orange-hover sm:col-span-2 sm:justify-self-start"
          >
            Request a Quote
          </button>
        </form>
      </div>
    </section>
  );
}
