import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  id?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  id,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-3">
        {eyebrow ? (
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-5 bg-highlight-red" />
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              {eyebrow}
            </span>
          </div>
        ) : null}
        <h2
          className="font-headline text-headline-lg-mobile text-on-surface lg:text-headline-lg"
          id={id}
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-md text-body-md text-on-surface-variant">
          {description}
        </p>
      ) : null}
      {action}
    </div>
  );
}
