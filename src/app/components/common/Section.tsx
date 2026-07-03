import { ReactNode } from "react";

export function Section({
  title,
  action,
  children,
  className = "",
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={"mx-auto max-w-[1400px] px-4 sm:px-5 md:px-10 " + className}>
      {(title || action) && (
        <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end sm:gap-4">
          {title && <h2 style={{ fontSize: "1.375rem", letterSpacing: "-0.01em" }}>{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
