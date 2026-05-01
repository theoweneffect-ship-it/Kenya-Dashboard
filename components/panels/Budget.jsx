"use client";

import { Card, StatCard } from "@/components/Card";
import { finance, experiences, lodging } from "@/data/trip";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const fmt = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

export default function Budget() {
  const lines = [
    { name: "Hotels (Panafric + Merica)", lowUSD: (570 + 460) * 5 + (450 + 392) * 6, color: "#3B82F6" },
    { name: "AA Lodge (est. couple ×2)", lowUSD: 950 * 11, highUSD: 1150 * 11, color: "#F59E0B", est: true },
    { name: "Transport ($1,800 flat)", lowUSD: 1800, color: "#8B5CF6" },
    { name: "Camp cookout", lowUSD: 38.46 * 11, color: "#10B981" },
    { name: "Sheldrick + Giraffe", lowUSD: 150 * 11, color: "#22D3EE" },
    { name: "Park fees", lowUSD: 150 * 11, color: "#10B981" },
    { name: "LOV Movement", lowUSD: 100 * 11, color: "#EF4444" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total revenue" value={fmt(finance.totalRevenue)} accent="cyan" />
        <StatCard label="Total cost (low)" value={fmt(finance.totalCostLow)} accent="amber" />
        <StatCard label="Total cost (high)" value={fmt(finance.totalCostHigh)} accent="red" />
        <StatCard label="Net profit range" value={`+${fmt(finance.netProfitLow)}–${fmt(finance.netProfitHigh)}`} accent="green" />
      </div>

      <Card title="Cost lines">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={lines} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#8B95A7", fontSize: 11 }} interval={0} angle={-15} height={70} textAnchor="end" />
              <YAxis tick={{ fill: "#8B95A7", fontSize: 10 }} tickFormatter={(v) => "$" + (v / 1000).toFixed(0) + "k"} />
              <Tooltip
                contentStyle={{ background: "#10151D", border: "1px solid #1F2937", borderRadius: 8, fontSize: 12 }}
                formatter={(v) => fmt(v)}
              />
              <Bar dataKey="lowUSD" fill="#22D3EE" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card title="Experience costs (per guest)">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-text-secondary text-[11px] uppercase tracking-wider border-b border-border">
                <th className="text-left py-2 font-medium">Item</th>
                <th className="text-right py-2 font-medium">Cost</th>
                <th className="text-right py-2 font-medium">Day</th>
                <th className="text-right py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {experiences.map((e) => (
                <tr key={e.name} className="border-b border-border/50">
                  <td className="py-2">{e.name}</td>
                  <td className="py-2 text-right mono-tab">${e.costPerGuest.toFixed(2)}</td>
                  <td className="py-2 text-right text-text-secondary">{e.day}</td>
                  <td className="py-2 text-right text-[11px] text-text-secondary">{e.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Pending invoices">
          <ul className="divide-y divide-border">
            {finance.pendingInvoices.map((p) => (
              <li key={p.vendor} className="py-3 flex items-start justify-between">
                <div>
                  <div className="font-medium">{p.vendor}</div>
                  <div className="text-xs text-text-secondary mt-0.5">{p.item}</div>
                  <div className="text-[11px] text-text-muted mt-0.5">Expected: {p.expected}</div>
                </div>
                <div className="text-right mono-tab">
                  <div className="text-accent-amber font-semibold">${p.lowUSD}–${p.highUSD}</div>
                  <div className="text-[11px] text-text-secondary">{p.perGuest ? "per guest" : "total"}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
