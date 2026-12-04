import type { ReactNode } from "react";

type PageWatermarkProps = {
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
  action?: ReactNode;
  className?: string;
};

export default function PageWatermark({
  title,
  subtitle,
  as: Tag = "h1",
  action,
  className = "",
}: PageWatermarkProps) {
  return (
    <div
      className={`flex flex-col gap-4 border-b border-[var(--hairline-soft)] pb-6 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        <Tag className="font-serif text-4xl font-light tracking-[-0.015em] text-[#f3f3f1] sm:text-5xl">
          {title}
        </Tag>

        {subtitle && (
          <p className="mt-3 text-sm leading-relaxed text-[#9a9a98] sm:text-[15px]">
            {subtitle}
          </p>
        )}
      </div>

      {action && <div className="shrink-0 sm:pb-1">{action}</div>}
    </div>
  );
}
