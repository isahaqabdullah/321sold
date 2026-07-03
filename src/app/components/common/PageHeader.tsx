import { ReactNode } from "react";
import { Section } from "./Section";
import { BackButton } from "./BackButton";

export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  action,
  showBack = false,
  backFallback,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: ReactNode;
  action?: ReactNode;
  showBack?: boolean;
  backFallback?: string;
}) {
  return (
    <Section className="pt-8 pb-6 md:pt-12 md:pb-8">
      {showBack ? <BackButton fallback={backFallback} /> : null}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          {eyebrow && (
            <div className="mb-2 text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
              {eyebrow}
            </div>
          )}
          <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", letterSpacing: "-0.02em", fontWeight: 500 }}>
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-muted-foreground" style={{ fontSize: "0.9375rem", lineHeight: 1.55 }}>
              {description}
            </p>
          )}
        </div>
        <div className="flex w-full flex-wrap items-center gap-3 md:w-auto md:justify-end">
          {meta}
          {action}
        </div>
      </div>
    </Section>
  );
}
