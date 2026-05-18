export function Card({ children, className = "", title, subtitle, action }) {
  return (
    <div className={"bg-bg-panel border border-border rounded-lg " + className}>
      {(title || action) && (
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          {title && (
            <div>
              <div className="text-[11px] uppercase tracking-widest text-text-secondary font-medium">
                {title}
              </div>
              {subtitle && (
                <div className="text-[11px] text-text-muted mt-0.5">{subtitle}</div>
              )}
            </div>
          )}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

export function StatCard({ label, value, sub, accent = "cyan", icon: Icon }) {
  const colors = {
    cyan: "text-accent-cyan border-accent-cyan/30 bg-accent-cyan/5",
    green: "text-accent-green border-accent-green/30 bg-accent-green/5",
    amber: "text-accent-amber border-accent-amber/30 bg-accent-amber/5",
    red: "text-accent-red border-accent-red/30 bg-accent-red/5",
    violet: "text-accent-violet border-accent-violet/30 bg-accent-violet/5",
    blue: "text-accent-blue border-accent-blue/30 bg-accent-blue/5",
  };
  const c = colors[accent];
  return (
    <div className={"rounded-lg border " + c + " p-4"}>
      <div className="flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-widest text-text-secondary font-medium">
          {label}
        </div>
        {Icon && <Icon size={14} className="opacity-70" />}
      </div>
      <div className="text-2xl font-semibold mt-2 mono-tab">{value}</div>
      {sub && <div className="text-xs text-text-secondary mt-1 mono-tab">{sub}</div>}
    </div>
  );
}

export function Badge({ children, variant = "neutral" }) {
  const variants = {
    neutral: "bg-bg-elevated text-text-secondary border-border",
    paid: "bg-accent-green/10 text-accent-green border-accent-green/30",
    partial: "bg-accent-amber/10 text-accent-amber border-accent-amber/30",
    pending: "bg-accent-amber/10 text-accent-amber border-accent-amber/30",
    "no-show": "bg-text-muted/10 text-text-muted border-text-muted/30 line-through-decoration",
    confirmed: "bg-accent-green/10 text-accent-green border-accent-green/30",
    tentative: "bg-accent-amber/10 text-accent-amber border-accent-amber/30",
    full: "bg-accent-blue/10 text-accent-blue border-accent-blue/30",
    disc: "bg-accent-violet/10 text-accent-violet border-accent-violet/30",
    red: "bg-accent-red/10 text-accent-red border-accent-red/30",
    green: "bg-accent-green/10 text-accent-green border-accent-green/30",
    cyan: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30",
    amber: "bg-accent-amber/10 text-accent-amber border-accent-amber/30",
    violet: "bg-accent-violet/10 text-accent-violet border-accent-violet/30",
    blue: "bg-accent-blue/10 text-accent-blue border-accent-blue/30",
  };
  return (
    <span
      className={
        "inline-block text-[10px] font-medium px-2 py-0.5 rounded-full border " +
        (variants[variant] || variants.neutral)
      }
    >
      {children}
    </span>
  );
}
