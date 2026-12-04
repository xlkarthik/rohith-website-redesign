import type { ReactNode } from "react";

type PageTitleProps = {
  title: string;
  note?: string;
  action?: ReactNode;
};

// The band every inner page opens with: a poster-size title on ebony,
// closed off by the felt line.
export default function PageTitle({ title, note, action }: PageTitleProps) {
  return (
    <div className="tone-ebony">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-7 pt-8 pb-9 lg:pt-12 lg:pb-12">
        <div>
          <h1 className="display rise text-[clamp(5.5rem,17.5vw,15.5rem)]">
            <span>{title}</span>
          </h1>

          {note && (
            <p className="mt-6 max-w-[34ch] text-[1.3rem] leading-[1.4] text-muted">
              {note}
            </p>
          )}
        </div>

        {action && <div className="mb-3 lg:mb-5">{action}</div>}
      </div>

      <div className="felt-rule" />
    </div>
  );
}
