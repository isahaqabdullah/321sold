export function SpecGrid({ specs }: { specs: { label: string; value: string }[] }) {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-border min-[420px]:grid-cols-2 md:grid-cols-4">
      {specs.map((s) => (
        <div key={s.label} className="bg-background p-4 sm:p-5">
          <div className="text-muted-foreground" style={{ fontSize: "0.75rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            {s.label}
          </div>
          <div className="mt-1.5" style={{ fontSize: "0.9375rem" }}>{s.value}</div>
        </div>
      ))}
    </div>
  );
}
