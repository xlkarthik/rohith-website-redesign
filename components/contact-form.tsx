"use client";

import ArrowIcon from "@/components/arrow-icon";

export default function ContactForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "");
    const message = String(formData.get("message") || "");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");

    const mailtoUrl =
      `mailto:rohith.thepianist@gmail.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  }

  const inputClass =
    "w-full border border-[var(--border)] bg-transparent px-4 py-3.5 text-base outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]";

  const labelClass = "mb-2.5 block text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Your email address"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>Subject</label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="What would you like to discuss?"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Write your message here..."
          className={`${inputClass} resize-y leading-7`}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-3 border border-[var(--accent)] px-8 py-4 text-sm uppercase tracking-[0.15em] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-black"
      >
        Send enquiry <ArrowIcon />
      </button>
    </form>
  );
}
