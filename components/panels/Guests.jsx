"use client";

import { Card, Badge } from "@/components/Card";
import { guests } from "@/data/trip";

const fmt = (n) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });

export default function Guests() {
  const sorted = [...guests].sort((a, b) => b.owed - a.owed);

  return (
    <div className="space-y-6">
      <Card title={`Guest roster · ${guests.length} confirmed`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-text-secondary text-[11px] uppercase tracking-wider border-b border-border">
                <th className="text-left py-2 px-3 font-medium">Guest</th>
                <th className="text-left py-2 px-3 font-medium">Tier</th>
                <th className="text-left py-2 px-3 font-medium">Brought by</th>
                <th className="text-right py-2 px-3 font-medium">Trip price</th>
                <th className="text-right py-2 px-3 font-medium">Paid</th>
                <th className="text-right py-2 px-3 font-medium">Owed</th>
                <th className="text-left py-2 px-3 font-medium">Status</th>
                <th className="text-right py-2 px-3 font-medium">Progress</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((g) => {
                const pct = Math.round((g.paid / g.tripPrice) * 100);
                return (
                  <tr key={g.name} className="border-b border-border/50 hover:bg-bg-hover transition-colors">
                    <td className="py-3 px-3">
                      <div className="font-medium">{g.name}</div>
                      {g.couple && <div className="text-[11px] text-text-muted">couple booking</div>}
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant={g.tier === "full" ? "full" : "disc"}>
                        {g.tier === "full" ? "Full" : "Disc"}
                      </Badge>
                    </td>
                    <td className="py-3 px-3 text-text-secondary text-xs">{g.broughtBy || "—"}</td>
                    <td className="py-3 px-3 text-right mono-tab">{fmt(g.tripPrice)}</td>
                    <td className="py-3 px-3 text-right mono-tab text-accent-green">{fmt(g.paid)}</td>
                    <td className="py-3 px-3 text-right mono-tab text-accent-amber">
                      {g.owed > 0 ? fmt(g.owed) : "—"}
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant={g.status === "paid" ? "paid" : "partial"}>
                        {g.status === "paid" ? "Paid in full" : "Partial"}
                      </Badge>
                    </td>
                    <td className="py-3 px-3 w-40">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                          <div
                            className={
                              "h-full " +
                              (pct === 100 ? "bg-accent-green" : "bg-accent-amber")
                            }
                            style={{ width: pct + "%" }}
                          />
                        </div>
                        <span className="text-[11px] text-text-secondary mono-tab w-9 text-right">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
