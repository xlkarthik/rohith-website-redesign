"use client";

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
    "w-full border border-[#2c2c2c] bg-[#1a1a1a] px-4 py-3.5 text-base font-light text-white outline-none transition-colors placeholder:text-[#666] focus:border-[var(--accent)] focus:bg-[#202020]";

  const labelClass =
    "block text-xs font-light uppercase tracking-[0.2em] text-[var(--muted)] sm:pt-3.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[120px_1fr] sm:items-start sm:gap-6">
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Your full name"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[120px_1fr] sm:items-start sm:gap-6">
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[120px_1fr] sm:items-start sm:gap-6">
        <label htmlFor="subject" className={labelClass}>
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="Concert booking, collaboration, or enquiry"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[120px_1fr] sm:items-start sm:gap-6">
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Write your message here..."
          className={`${inputClass} resize-y leading-relaxed`}
        />
      </div>

      <div className="pt-2 sm:pl-[144px]">
        <button type="submit" className="stage-cta text-base">
          Send Enquiry
        </button>
      </div>
    </form>
  );
}
