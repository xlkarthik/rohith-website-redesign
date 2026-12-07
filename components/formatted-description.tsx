import React from "react";

type FormattedDescriptionProps = {
  text?: string | null;
  compact?: boolean;
  clamped?: boolean;
};

function renderInlineEmphasis(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-fg">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={index} className="italic text-fg">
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
  clamped = false,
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

  if (clamped) {
    const joined = proseBlocks.join(" ");
    return (
      <p className="line-clamp-4 leading-[1.62] text-muted">
        {renderInlineEmphasis(joined)}
      </p>
    );
  }

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {proseBlocks.map((paragraph, index) => (
        <p
          key={index}
          className="leading-[1.62] text-muted"
        >
          {renderInlineEmphasis(paragraph)}
        </p>
      ))}

      {creditItems.length > 0 && !compact && (
        <details className="group pt-2">
          <summary className="label inline-flex cursor-pointer list-none items-center gap-3 border-b border-rule pb-1.5 text-muted transition-colors hover:border-fg hover:text-fg">
            <span>{creditsHeading || "Credits"}</span>
            <span className="font-serif text-[1.2em] leading-none tracking-normal transition-transform duration-200 group-open:rotate-45">
              +
            </span>
          </summary>

          <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-1.5 text-[0.98rem] text-muted sm:grid-cols-2">
            {creditItems.map((item, idx) => {
              const colonIndex = item.indexOf(":");
              if (colonIndex > 0) {
                const role = item.slice(0, colonIndex).trim();
                const value = item.slice(colonIndex + 1).trim();
                return (
                  <li key={idx} className="leading-relaxed">
                    <span className="text-fg">{role}:</span>{" "}
                    <span>{renderInlineEmphasis(value)}</span>
                  </li>
                );
              }
              return (
                <li key={idx} className="leading-relaxed text-fg">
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
