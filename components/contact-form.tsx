"use client";

import ArrowIcon from "@/components/arrow-icon";


export default function ContactForm() {
  // Opens the visitor's email app with the form details filled in.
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
      `mailto:Rohith.thepianist@gmail.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-3 block text-sm">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className="w-full border-b border-[var(--border)] bg-transparent py-4 text-base outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-3 block text-sm">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="Your email address"
            className="w-full border-b border-[var(--border)] bg-transparent py-4 text-base outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-3 block text-sm">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="What would you like to discuss?"
          className="w-full border-b border-[var(--border)] bg-transparent py-4 text-base outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-3 block text-sm">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Write your message here..."
          className="w-full resize-y border-b border-[var(--border)] bg-transparent py-4 text-base leading-7 outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
        />
      </div>

      <button
        type="submit"
        className="border border-[var(--accent)] px-10 py-4 text-sm uppercase tracking-[0.15em] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-black"
      >
        Send enquiry <ArrowIcon />
      </button>
    </form>
  );
}
