"use client";

import { useState } from "react";

const RECIPIENT = "rohith.thepianist@gmail.com";

type PreparedDraft = {
  subject: string;
  body: string;
  mailtoUrl: string;
  gmailUrl: string;
};

export default function ContactForm() {
  const [draft, setDraft] = useState<PreparedDraft | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");

    const mailtoUrl =
      `mailto:${RECIPIENT}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(RECIPIENT)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setDraft({ subject, body, mailtoUrl, gmailUrl });
    setCopied(false);

    // Attempt to open the visitor's default mail client without navigating away.
    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async function handleCopy() {
    if (!draft) return;
    const text = `To: ${RECIPIENT}\nSubject: ${draft.subject}\n\n${draft.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const fieldClass =
    "w-full border-b-2 border-rule bg-transparent pt-2 pb-3 text-[1.3rem] text-fg outline-none transition-colors placeholder:text-faint focus:border-accent";

  const labelClass = "label block text-[0.95rem] text-muted";

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Your email address"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="Performance enquiry, collaboration, or message"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Write your message here"
          className={`${fieldClass} resize-y leading-[1.5]`}
        />
      </div>

      <div className="space-y-6">
        <button type="submit" className="key-btn">
          Send message
        </button>

        {draft && (
          <div
            role="status"
            aria-live="polite"
            className="border-l-[3px] border-felt bg-raised/65 px-5 py-4"
          >
            <p className="text-[1.05rem] leading-snug text-fg">
              Draft prepared for{" "}
              <span className="font-medium">{RECIPIENT}</span>.
            </p>
            <p className="mt-1 text-[0.98rem] leading-snug text-muted">
              If your email app didn&apos;t open automatically, continue directly
              in Gmail or copy your message below.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href={draft.gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-link"
              >
                Open in Gmail
              </a>
              <a href={draft.mailtoUrl} className="arrow-link">
                Open mail app
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="label border-b border-rule pb-1 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {copied ? "Copied" : "Copy message"}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
