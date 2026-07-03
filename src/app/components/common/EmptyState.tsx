import { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-border bg-background py-20 text-center">
      {icon && <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-muted">{icon}</div>}
      <div style={{ fontSize: "1.0625rem" }}>{title}</div>
      {description && (
        <p className="mx-auto mt-2 max-w-sm text-muted-foreground" style={{ fontSize: "0.875rem" }}>
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
