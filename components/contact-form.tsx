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
    "w-full border-b border-[var(--hairline)] bg-transparent px-0 py-3 text-[15px] font-light text-[#f3f3f1] outline-none transition-colors placeholder:text-[#5c5c5a] focus:border-[#f3f3f1]";

  const labelClass = "block text-xs text-[#8e8e8c]";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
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
            className={inputClass}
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
            className={inputClass}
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
          className={inputClass}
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
          placeholder="Write your message here..."
          className={`${inputClass} resize-y leading-relaxed`}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex items-center border border-white/35 px-7 py-3 text-xs tracking-[0.06em] text-[#f3f3f1] transition-colors duration-200 hover:border-[#f3f3f1] hover:bg-[#f3f3f1] hover:text-[#0a0a0a]"
        >
          Send message
        </button>
      </div>
    </form>
  );
}
