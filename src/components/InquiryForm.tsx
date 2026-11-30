"use client";

import { FormEvent, useState } from "react";
import { whatsappInquiryUrl } from "@/lib/contact";
import { Icon } from "./Icon";

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const url = whatsappInquiryUrl({
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      inquiryType: String(data.get("inquiryType") ?? "").trim(),
      details: String(data.get("details") ?? "").trim(),
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  }

  return (
    <section
      id="contact"
      className="bg-light-surface-container-low border-t border-light-outline-variant py-16 lg:py-20"
    >
      <div className="max-w-4xl mx-auto px-page-margin lg:px-12">
        <form
          onSubmit={handleSubmit}
          className="p-gutter-lg lg:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Start a Conversation
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Order Solar Fans or Source Goods from China
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                Your name or organization
              </span>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g. Adebayo Trading Co."
                className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                Email address
              </span>
              <div className="relative flex items-center">
                <Icon
                  name="mail"
                  className="absolute left-3 text-light-outline pointer-events-none"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@company.com"
                  inputMode="email"
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                Inquiry type
              </span>
              <select
                name="inquiryType"
                className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                defaultValue='18" Solar Fan — Retail or Wholesale Order'
              >
                <option>18&quot; Solar Fan — Retail or Wholesale Order</option>
                <option>16&quot; Solar Fan — Retail or Wholesale Order</option>
                <option>
                  China Procurement &amp; Shipping Quote (Any Product)
                </option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-light-on-surface">
                Product or quantity details
              </span>
              <input
                type="text"
                name="details"
                placeholder='e.g. 50 units 18" fan, or custom sourcing list'
                className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Opens WhatsApp to +86 178 2681 3944 — we respond within 24 hours.
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <Icon name="send" className="text-title-md" />
              Send on WhatsApp
            </button>
          </div>

          {submitted ? (
            <div
              className="p-gutter-md rounded-DEFAULT bg-light-surface-variant text-light-on-surface flex items-center gap-gutter-sm"
              role="status"
            >
              <Icon name="check_circle" className="text-light-primary" />
              <span className="font-body text-body-md">
                WhatsApp opened with your inquiry—send the message to reach our
                Lagos and Hangzhou team.
              </span>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
