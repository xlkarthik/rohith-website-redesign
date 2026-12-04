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
        <strong key={index} className="font-medium text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em
          key={index}
          className="font-serif text-[1.08em] italic text-[#d4d4d4]"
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
    <div className={compact ? "space-y-3" : "space-y-5"}>
      {proseBlocks.map((paragraph, index) => (
        <p
          key={index}
          className={`font-light leading-relaxed text-[var(--muted)] ${
            compact ? "text-base" : "text-[1.05rem] md:text-[1.15rem]"
          }`}
        >
          {renderInlineEmphasis(paragraph)}
        </p>
      ))}

      {creditItems.length > 0 && !compact && (
        <details className="group border-t border-[#222] pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs uppercase tracking-[0.2em] text-[#888] transition-colors hover:text-white">
            <span>{creditsHeading || "Credits"}</span>
            <span className="text-[var(--accent)] transition-transform duration-300 group-open:rotate-45">
              +
            </span>
          </summary>

          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 border-l border-[#2a2a2a] pl-4 text-sm font-light text-[#8c8c8c] sm:grid-cols-2">
            {creditItems.map((item, idx) => {
              const colonIndex = item.indexOf(":");
              if (colonIndex > 0) {
                const role = item.slice(0, colonIndex).trim();
                const value = item.slice(colonIndex + 1).trim();
                return (
                  <li key={idx} className="leading-relaxed">
                    <span className="text-[#c69536]/90">{role}:</span>{" "}
                    <span className="text-[#b5b5b5]">
                      {renderInlineEmphasis(value)}
                    </span>
                  </li>
                );
              }
              return (
                <li key={idx} className="leading-relaxed text-[#b5b5b5]">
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
