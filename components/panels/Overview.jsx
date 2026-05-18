"use client";

import { Card, StatCard, Badge } from "@/components/Card";
import { finance, trip, guests, computed, lodging, ghostRooms, followUps, prospects } from "@/data/trip";
import { DollarSign, Users, AlertTriangle, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const fmt = (n) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });

export default function Overview() {
  const paidPct = computed.paidPct();

  const paymentData = [
    { name: "Collected", value: finance.collected, color: "#10B981" },
    { name: "Outstanding", value: finance.outstanding, color: "#F59E0B" },
  ];

  const guestPaidStatus = guests.map((g) => ({
    name: g.name.length > 14 ? g.name.slice(0, 13) + "…" : g.name,
    paid: g.paid,
    owed: g.owed,
  }));

  const coming = guests.filter((g) => g.status !== "no-show");
  const fullCount = coming.filter((g) => g.tier === "full").length;
  const discCount = coming.filter((g) => g.tier === "disc").length;
  const paidCount = coming.filter((g) => g.status === "paid").length;
  const partialCount = coming.filter((g) => g.status === "partial").length;
  const noShowCount = guests.filter((g) => g.status === "no-show").length;
  const lodgingPending = lodging.filter((l) => !l.confirmed).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Collected to date" value={fmt(finance.collected)} sub={`${paidPct}% of revenue`} accent="green" icon={DollarSign} />
        <StatCard label="Still owed" value={fmt(finance.outstanding)} sub={`${partialCount} guests with balances`} accent="amber" icon={AlertTriangle} />
        <StatCard label="Total revenue" value={fmt(finance.totalRevenue)} sub={`${trip.guestsConfirmed} confirmed guests`} accent="cyan" icon={Users} />
        <StatCard label="Net profit range" value={`+${fmt(finance.netProfitLow)}–${fmt(finance.netProfitHigh)}`} sub="when all pay" accent="violet" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card title="Payment split" className="col-span-1">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="#0A0E14"
                >
                  {paymentData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "#10151D", border: "1px solid #1F2937", borderRadius: 8, fontSize: 12 }}
                  formatter={(v) => fmt(v)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around mt-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-green" />
              <span className="text-text-secondary">Collected</span>
              <span className="mono-tab font-medium">{fmt(finance.collected)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-amber" />
              <span className="text-text-secondary">Owed</span>
              <span className="mono-tab font-medium">{fmt(finance.outstanding)}</span>
            </div>
          </div>
        </Card>

        <Card title="Guest balance breakdown" className="col-span-2">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={guestPaidStatus} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#8B95A7", fontSize: 10 }} interval={0} angle={-25} height={60} textAnchor="end" />
                <YAxis tick={{ fill: "#8B95A7", fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ background: "#10151D", border: "1px solid #1F2937", borderRadius: 8, fontSize: 12 }}
                  formatter={(v) => fmt(v)}
                />
                <Bar dataKey="paid" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="owed" stackId="a" fill="#F59E0B" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card title="Tier mix">
          <div className="space-y-3">
            <Row label="Full price" value={fullCount} variant="full" />
            <Row label="Discounted" value={discCount} variant="disc" />
          </div>
        </Card>
        <Card title="Payment status">
          <div className="space-y-3">
            <Row label="Paid in full" value={paidCount} variant="paid" />
            <Row label="Partial" value={partialCount} variant="partial" />
          </div>
        </Card>
        <Card title="Open items">
          <div className="space-y-3">
            <Row label="Lodging not confirmed" value={lodgingPending} variant={lodgingPending ? "amber" : "green"} />
            <Row label="Pending invoices" value={finance.pendingInvoices.length} variant="amber" />
          </div>
        </Card>
      </div>

      <Card title="Heads up" subtitle="Live snapshot — pulls from roster, follow-ups, and ghost-room inventory.">
        <ul className="space-y-2 text-sm text-text-secondary">
          <li>• <span className="text-accent-green font-medium">Babacar Ba paid in full.</span> Levi, La Tijera + Andromeda, and Jamie remain paid — {paidCount} fully paid.</li>
          <li>• <span className="text-text-muted font-medium">{noShowCount} no-shows (Robert + Kevion)</span> — not coming, {fmt(finance.forfeitedRevenue)} deposit forfeited and kept as revenue.</li>
          <li>• <span className="text-accent-amber font-medium">{followUps.length} active payment follow-ups</span> — Carli (Geo), Indigo (Akil), Royal (Owen), Jonnie (Owen). Total outstanding {fmt(finance.outstanding)}.</li>
          <li>• <span className="text-accent-cyan font-medium">{prospects.length} prospects in motion</span> — Anita + Christian (mom + son, Akil) and Orlan ($4.5–5K, Akil).</li>
          <li>• <span className="text-accent-amber font-medium">AA Lodge — $5,000 mid-May payment</span> due to Peter (pre the pre-departure final).</li>
          <li>• <span className="text-accent-amber font-medium">Sarova + Merica balances ({fmt(11802 + 11232)})</span> due June 15, 2026 after the down payments.</li>
          <li>• <span className="text-accent-cyan font-medium">{ghostRooms.total} ghost rooms</span> still open across the block (includes {ghostRooms.freedByNoShow} freed by no-shows) — push to fill before June 15.</li>
          <li>• Trip dates locked: Aug 1 – Aug 10, 2026 · Nairobi → Nakuru / Solai → Maasai Mara → Home.</li>
        </ul>
      </Card>
    </div>
  );
}

function Row({ label, value, variant }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-text-secondary">{label}</span>
      <Badge variant={variant}>{value}</Badge>
    </div>
  );
}
