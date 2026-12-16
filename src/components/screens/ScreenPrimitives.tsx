import type { ReactNode } from "react";

export function ScreenFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <main className={`min-h-[65vh] border-b border-outline bg-surface ${className}`}>
      {children}
    </main>
  );
}

export function ScreenHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 border-b border-outline pb-8 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-3xl flex-col gap-3">
        {eyebrow ? (
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-5 bg-highlight-red" />
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              {eyebrow}
            </span>
          </div>
        ) : null}
        <h1 className="text-balance font-display text-display-lg-mobile text-on-surface sm:text-display-lg">
          {title}
        </h1>
        {description ? (
          <p className="max-w-2xl text-pretty text-body-lg text-on-surface-variant">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function ScreenSection({
  title,
  eyebrow,
  children,
  className = "",
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`flex flex-col gap-5 ${className}`}>
      <div className="flex flex-col gap-1">
        {eyebrow ? (
          <p className="font-label text-label-sm uppercase text-on-surface-variant">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-headline text-headline-lg-mobile text-on-surface sm:text-headline-lg">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export function Notice({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "success" | "warning";
}) {
  const toneClass =
    tone === "success"
      ? "border-highlight-red text-on-surface"
      : tone === "warning"
        ? "border-primary text-on-surface"
        : "border-outline text-on-surface-variant";

  return (
    <p
      aria-live="polite"
      className={`border bg-surface-container-low px-4 py-3 text-body-sm ${toneClass}`}
      role="status"
    >
      {children}
    </p>
  );
}

export function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  autoComplete,
  minLength,
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  autoComplete?: string;
  minLength?: number;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-label-lg text-on-surface" htmlFor={id}>
      {label}
      <input
        autoComplete={autoComplete}
        className="h-12 border border-outline bg-surface-container-low px-4 text-body-md text-on-surface outline-none transition-colors placeholder:text-on-surface-variant focus:border-highlight-red focus:ring-2 focus:ring-highlight-red/30"
        id={id}
        minLength={minLength}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        type={type}
        value={value}
      />
    </label>
  );
}

export function EmptyState({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-4 border border-outline bg-surface-container-low p-6 sm:p-8">
      {eyebrow ? (
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-headline text-headline-md text-on-surface">{title}</h2>
      <p className="max-w-2xl text-body-md text-on-surface-variant">
        {description}
      </p>
      {action}
    </div>
  );
}
