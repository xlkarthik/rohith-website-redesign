import React from "react";

type FormattedDescriptionProps = {
  text?: string | null;
  compact?: boolean;
};

function renderInlineEmphasis(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-normal text-[#f3f3f1]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em
          key={index}
          className="font-serif text-[1.12em] italic text-[#d9d9d7]"
        >
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export default function FormattedDescription({
  text,
  compact = false,
}: FormattedDescriptionProps) {
  if (!text) return null;

  const blocks = text
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const proseBlocks: string[] = [];
  let creditsHeading: string | null = null;
  const creditItems: string[] = [];

  for (const block of blocks) {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const hasBullets = lines.some((l) => l.startsWith("- "));
    if (hasBullets) {
      for (const line of lines) {
        if (line.startsWith("- ")) {
          creditItems.push(line.slice(2).trim());
        } else {
          creditsHeading = line.replace(/\*\*/g, "").trim();
        }
      }
    } else {
      proseBlocks.push(block);
    }
  }

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {proseBlocks.map((paragraph, index) => (
        <p
          key={index}
          className="text-[14.5px] leading-[1.8] text-[#9a9a98] sm:text-[15px]"
        >
          {renderInlineEmphasis(paragraph)}
        </p>
      ))}

      {creditItems.length > 0 && !compact && (
        <details className="group pt-2">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 border-b border-[var(--hairline)] pb-1 text-xs tracking-[0.06em] text-[#9a9a98] transition-colors hover:border-[#f3f3f1] hover:text-[#f3f3f1]">
            <span>{creditsHeading || "Credits"}</span>
            <span className="transition-transform duration-200 group-open:rotate-45">
              +
            </span>
          </summary>

          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-1.5 border-l border-[var(--hairline)] pl-4 text-xs text-[#8e8e8c] sm:grid-cols-2">
            {creditItems.map((item, idx) => {
              const colonIndex = item.indexOf(":");
              if (colonIndex > 0) {
                const role = item.slice(0, colonIndex).trim();
                const value = item.slice(colonIndex + 1).trim();
                return (
                  <li key={idx} className="leading-relaxed">
                    <span className="text-[#d4d4d2]">{role}:</span>{" "}
                    <span>{renderInlineEmphasis(value)}</span>
                  </li>
                );
              }
              return (
                <li key={idx} className="leading-relaxed text-[#c6c6c4]">
                  {renderInlineEmphasis(item)}
                </li>
              );
            })}
          </ul>
        </details>
      )}
    </div>
  );
}
