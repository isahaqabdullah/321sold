export type StatItem = {
  label: string;
  value: string;
  trend?: string;
};

export function StatsGrid({ items }: { items: StatItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-border bg-background p-5">
          <div className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
            {item.label}
          </div>
          <div className="mt-2" style={{ fontSize: "1.625rem", letterSpacing: "-0.02em" }}>
            {item.value}
          </div>
          {item.trend && (
            <div className="mt-1 text-muted-foreground" style={{ fontSize: "0.75rem" }}>
              {item.trend}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
