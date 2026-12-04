import type { ReactNode } from "react";

type PageWatermarkProps = {
  eyebrow?: string;
  title: string;
  as?: "h1" | "h2";
  action?: ReactNode;
  className?: string;
};

export default function PageWatermark({
  eyebrow,
  title,
  as: Tag = "h1",
  action,
  className = "",
}: PageWatermarkProps) {
  return (
    <div
      className={`flex flex-col gap-4 border-b border-[#1f1f1f] pb-6 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <div>
        {eyebrow && (
          <p
            className="text-lg italic leading-snug text-[var(--accent)] sm:text-xl"
            style={{ fontFamily: "var(--font-serif-accent), serif" }}
          >
            {eyebrow}
          </p>
        )}
        <Tag className="mt-1.5 font-sans text-4xl font-normal uppercase leading-none tracking-[0.03em] text-white sm:text-5xl lg:text-6xl">
          {title}
        </Tag>
      </div>

      {action && <div className="shrink-0 sm:pb-1">{action}</div>}
    </div>
  );
}
