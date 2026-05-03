"use client";

import { Card, StatCard, Badge } from "@/components/Card";
import { computed, guests } from "@/data/trip";
import { Users, DollarSign, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

const fmt = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

const memberAccent = {
  "Owen": "cyan",
  "Kuya": "violet",
  "Blk Geo": "green",
  "Unassigned": "amber",
};

export default function Attribution() {
  const rows = computed.attribution();
  const totalRevenue = rows.reduce((a, r) => a + r.revenue, 0);

  const chartData = rows.map((r) => ({
    name: r.member,
    Paid: r.paid,
    Owed: r.owed,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {rows.map((r) => (
          <StatCard
            key={r.member}
            label={r.member}
            value={fmt(r.revenue)}
            sub={`${r.count} guests · ${fmt(r.paid)} collected`}
            accent={memberAccent[r.member] || "blue"}
            icon={Users}
          />
        ))}
      </div>

      <Card title="Revenue and balances by team member">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#8B95A7", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8B95A7", fontSize: 10 }} tickFormatter={(v) => "$" + (v / 1000).toFixed(0) + "k"} />
              <Tooltip
                contentStyle={{ background: "#10151D", border: "1px solid #1F2937", borderRadius: 8, fontSize: 12 }}
                formatter={(v) => fmt(v)}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: "#8B95A7" }} />
              <Bar dataKey="Paid" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Owed" stackId="a" fill="#F59E0B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {rows.map((r) => (
          <Card key={r.member} title={r.member}>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-text-muted">Revenue</div>
                <div className="mono-tab font-semibold mt-0.5">{fmt(r.revenue)}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-text-muted">Collected</div>
                <div className="mono-tab font-semibold text-accent-green mt-0.5">{fmt(r.paid)}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-text-muted">Owed</div>
                <div className={"mono-tab font-semibold mt-0.5 " + (r.owed === 0 ? "text-accent-green" : "text-accent-amber")}>
                  {fmt(r.owed)}
                </div>
              </div>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-text-muted mb-2">
              Guests ({r.count})
            </div>
            <ul className="space-y-2">
              {r.guests.map((g) => {
                const pct = Math.round((g.paid / g.tripPrice) * 100);
                return (
                  <li key={g.name} className="text-sm border-b border-border/50 pb-2 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{g.name}</div>
                      <Badge variant={g.status === "paid" ? "paid" : "partial"}>{pct}%</Badge>
                    </div>
                    <div className="flex items-center justify-between mt-1 text-xs text-text-secondary mono-tab">
                      <span>{fmt(g.tripPrice)} total</span>
                      <span>
                        <span className="text-accent-green">{fmt(g.paid)}</span>
                        {g.owed > 0 && <span className="text-accent-amber"> · {fmt(g.owed)} owed</span>}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>

      <Card title="Share of revenue">
        <div className="space-y-3">
          {rows.map((r) => {
            const pct = Math.round((r.revenue / totalRevenue) * 100);
            return (
              <div key={r.member}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{r.member}</span>
                  <span className="text-text-secondary mono-tab">{pct}% · {fmt(r.revenue)}</span>
                </div>
                <div className="h-2 bg-bg-elevated rounded-full overflow-hidden">
                  <div
                    className={
                      "h-full " +
                      ({
                        cyan: "bg-accent-cyan",
                        violet: "bg-accent-violet",
                        green: "bg-accent-green",
                        amber: "bg-accent-amber",
                      }[memberAccent[r.member]] || "bg-accent-blue")
                    }
                    style={{ width: pct + "%" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
