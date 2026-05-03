"use client";

import { Card, StatCard, Badge } from "@/components/Card";
import { finance, experiences, lodging, vendorPayments } from "@/data/trip";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const fmt = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

export default function Budget() {
  const lines = [
    { name: "Sarova Panafric",    lowUSD: 16860, color: "#3B82F6" },
    { name: "Merica Hotel",       lowUSD: 14040, color: "#3B82F6" },
    { name: "AA Lodge (Mara)",    lowUSD: 35002, color: "#F59E0B" },
    { name: "Transport",          lowUSD: 1800,  color: "#8B5CF6" },
    { name: "Sheldrick + Giraffe", lowUSD: 150 * 11, color: "#22D3EE" },
    { name: "Camp cookout",       lowUSD: 45 * 11,  color: "#10B981" },
    { name: "LOV community",      lowUSD: 100 * 11, color: "#EF4444" },
    { name: "Mara reserve fee",   lowUSD: 90 * 11,  color: "#10B981" },
  ];

  // Vendor payment totals
  const paidVendor = vendorPayments.filter((v) => v.status === "paid").reduce((a, v) => a + v.amount, 0);
  const dueVendor = vendorPayments.filter((v) => v.status === "scheduled").reduce((a, v) => a + v.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total revenue" value={fmt(finance.totalRevenue)} accent="cyan" />
        <StatCard label="Total cost" value={fmt(finance.totalCostLow)} accent="amber" />
        <StatCard label="Vendor paid to date" value={fmt(paidVendor)} sub={`${vendorPayments.filter((v) => v.status === "paid").length} payments`} accent="green" />
        <StatCard label="Vendor still due" value={fmt(dueVendor)} sub={`${vendorPayments.filter((v) => v.status === "scheduled").length} scheduled`} accent="amber" />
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

      <Card title="Vendor payment schedule">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-text-secondary text-[11px] uppercase tracking-wider border-b border-border">
                <th className="text-left py-2 px-2 font-medium">Vendor</th>
                <th className="text-left py-2 px-2 font-medium">Type</th>
                <th className="text-left py-2 px-2 font-medium">When</th>
                <th className="text-left py-2 px-2 font-medium">Note</th>
                <th className="text-right py-2 px-2 font-medium">Amount</th>
                <th className="text-right py-2 px-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {vendorPayments.map((v, i) => (
                <tr key={i} className="border-b border-border/50">
                  <td className="py-2 px-2 font-medium">{v.vendor}</td>
                  <td className="py-2 px-2 text-text-secondary capitalize">{v.type}</td>
                  <td className="py-2 px-2 text-text-secondary mono-tab">{v.date || "—"}</td>
                  <td className="py-2 px-2 text-text-secondary text-xs">{v.note}</td>
                  <td className="py-2 px-2 text-right mono-tab">{fmt(v.amount)}</td>
                  <td className="py-2 px-2 text-right">
                    <Badge variant={v.status === "paid" ? "paid" : "amber"}>{v.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border text-[11px] uppercase tracking-widest text-text-secondary">
                <td className="py-2 px-2" colSpan={4}>Totals</td>
                <td className="py-2 px-2 text-right mono-tab text-text-primary">{fmt(paidVendor + dueVendor)}</td>
                <td className="py-2 px-2 text-right mono-tab">
                  <span className="text-accent-green">{fmt(paidVendor)}</span>
                  <span className="text-text-muted"> · </span>
                  <span className="text-accent-amber">{fmt(dueVendor)}</span>
                </td>
              </tr>
            </tfoot>
          </table>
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
                  <td className="py-2 text-right mono-tab">${e.costPerGuest.toFixed(0)}</td>
                  <td className="py-2 text-right text-text-secondary">{e.day}</td>
                  <td className="py-2 text-right text-[11px] text-text-secondary">{e.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Pending invoices (rolling)">
          <ul className="divide-y divide-border">
            {finance.pendingInvoices.map((p) => (
              <li key={p.vendor + p.item} className="py-3 flex items-start justify-between">
                <div>
                  <div className="font-medium">{p.vendor}</div>
                  <div className="text-xs text-text-secondary mt-0.5">{p.item}</div>
                  <div className="text-[11px] text-text-muted mt-0.5">Expected: {p.expected}</div>
                </div>
                <div className="text-right mono-tab">
                  <div className="text-accent-amber font-semibold">{fmt(p.lowUSD)}</div>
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
