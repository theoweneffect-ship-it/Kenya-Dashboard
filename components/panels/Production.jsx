"use client";

import { Card, StatCard, Badge } from "@/components/Card";
import { production, productionMeta } from "@/data/trip";
import { Users, DollarSign, TrendingDown, Camera } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const fmt = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 0 });
const fmt0 = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

function rowTotalLow(p) {
  return p.panafric + p.merica + p.aaLow + p.transport + p.meals + (p.expConfirmed ? 150 : 0);
}
function rowTotalHigh(p) {
  return p.panafric + p.merica + p.aaHigh + p.transport + p.meals + (p.expConfirmed ? 150 : 0);
}

const roomBadge = (r) => (r === "solo" ? "blue" : r === "shared" ? "green" : "neutral");

export default function Production() {
  const confirmed = production.filter((p) => p.status === "confirmed");
  const potential = production.filter((p) => p.status === "potential");

  const totalLow = confirmed.reduce((a, p) => a + rowTotalLow(p), 0);
  const totalHigh = confirmed.reduce((a, p) => a + rowTotalHigh(p), 0);

  const expConfirmedCount = confirmed.filter((p) => p.expConfirmed).length;

  const chartData = production.map((p) => ({
    name: p.name.length > 11 ? p.name.slice(0, 10) + "…" : p.name,
    cost: rowTotalLow(p),
    high: rowTotalHigh(p) - rowTotalLow(p),
  }));

  return (
    <div className="space-y-6">
      {/* Top stat row */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          label="Production crew"
          value={`${confirmed.length} + ${potential.length}`}
          sub={`${productionMeta.org}`}
          accent="blue"
          icon={Users}
        />
        <StatCard
          label="Total cost (confirmed)"
          value={`${fmt0(totalLow)}–${fmt0(totalHigh)}`}
          sub="all-in per crew"
          accent="amber"
          icon={DollarSign}
        />
        <StatCard
          label="Transport savings"
          value={`–${fmt0(productionMeta.transportSavings)}`}
          sub="vs guest-side rate"
          accent="green"
          icon={TrendingDown}
        />
        <StatCard
          label="Experience confirmed"
          value={`${expConfirmedCount} / ${confirmed.length}`}
          sub="$150 Sheldrick + Giraffe"
          accent="violet"
          icon={Camera}
        />
      </div>

      {/* Chart */}
      <Card title="Per-person all-in cost (low → high range)">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#8B95A7", fontSize: 11 }} interval={0} angle={-15} height={60} textAnchor="end" />
              <YAxis tick={{ fill: "#8B95A7", fontSize: 10 }} tickFormatter={(v) => "$" + (v / 1000).toFixed(1) + "k"} />
              <Tooltip
                contentStyle={{ background: "#10151D", border: "1px solid #1F2937", borderRadius: 8, fontSize: 12 }}
                formatter={(v) => fmt0(v)}
              />
              <Bar dataKey="cost" stackId="a" fill="#22D3EE" radius={[0, 0, 0, 0]} />
              <Bar dataKey="high" stackId="a" fill="#F59E0B" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 text-xs text-text-secondary flex items-center gap-4">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-accent-cyan" /> Low estimate</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-accent-amber" /> High swing (AA Lodge $200 spread)</span>
        </div>
      </Card>

      {/* Detail table */}
      <Card title="Production team — full breakdown">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-text-secondary text-[11px] uppercase tracking-wider border-b border-border">
                <th className="text-left py-2 px-2 font-medium">Name</th>
                <th className="text-left py-2 px-2 font-medium">Role</th>
                <th className="text-left py-2 px-2 font-medium">Room</th>
                <th className="text-right py-2 px-2 font-medium">Panafric (3n)</th>
                <th className="text-right py-2 px-2 font-medium">Merica (4n)</th>
                <th className="text-right py-2 px-2 font-medium">AA Lodge</th>
                <th className="text-right py-2 px-2 font-medium">Transport</th>
                <th className="text-right py-2 px-2 font-medium">Meals</th>
                <th className="text-right py-2 px-2 font-medium">Experience</th>
                <th className="text-right py-2 px-2 font-medium">Total cost</th>
              </tr>
            </thead>
            <tbody>
              {production.map((p) => {
                const lo = rowTotalLow(p);
                const hi = rowTotalHigh(p);
                const isPotential = p.status === "potential";
                return (
                  <tr key={p.name} className={"border-b border-border/50 " + (isPotential ? "opacity-60 italic" : "")}>
                    <td className="py-2.5 px-2 font-medium">{p.name}</td>
                    <td className="py-2.5 px-2 text-text-secondary">{p.role}</td>
                    <td className="py-2.5 px-2">
                      <Badge variant={roomBadge(p.room)}>
                        {p.room === "shared" ? `shared · ${p.roomWith}` : p.room}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-2 text-right mono-tab">{fmt0(p.panafric)}</td>
                    <td className="py-2.5 px-2 text-right mono-tab">{fmt0(p.merica)}</td>
                    <td className="py-2.5 px-2 text-right mono-tab text-accent-amber">{fmt0(p.aaLow)}–{fmt0(p.aaHigh)}</td>
                    <td className="py-2.5 px-2 text-right mono-tab">{fmt0(p.transport)}</td>
                    <td className="py-2.5 px-2 text-right mono-tab">{fmt(p.meals)}</td>
                    <td className="py-2.5 px-2 text-right">
                      {p.expConfirmed ? (
                        <span className="text-accent-violet font-medium mono-tab">$150</span>
                      ) : (
                        <span className="text-text-muted text-[11px]">TBD</span>
                      )}
                    </td>
                    <td className="py-2.5 px-2 text-right mono-tab font-semibold text-accent-red">
                      {fmt(lo)}–{fmt(hi)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-bg-elevated text-[11px] uppercase tracking-widest text-text-secondary">
                <td className="py-2.5 px-2 font-semibold text-text-primary" colSpan={3}>Total — {confirmed.length} confirmed</td>
                <td className="py-2.5 px-2 text-right mono-tab text-text-primary">
                  {fmt0(confirmed.reduce((a, p) => a + p.panafric, 0))}
                </td>
                <td className="py-2.5 px-2 text-right mono-tab text-text-primary">
                  {fmt0(confirmed.reduce((a, p) => a + p.merica, 0))}
                </td>
                <td className="py-2.5 px-2 text-right mono-tab text-accent-amber">
                  {fmt0(confirmed.reduce((a, p) => a + p.aaLow, 0))}–{fmt0(confirmed.reduce((a, p) => a + p.aaHigh, 0))}
                </td>
                <td className="py-2.5 px-2 text-right mono-tab text-text-primary">
                  {fmt0(confirmed.reduce((a, p) => a + p.transport, 0))}
                </td>
                <td className="py-2.5 px-2 text-right mono-tab text-text-primary">
                  {fmt(confirmed.reduce((a, p) => a + p.meals, 0))}
                </td>
                <td className="py-2.5 px-2 text-right mono-tab text-accent-violet">
                  {fmt0(confirmed.filter((p) => p.expConfirmed).reduce((a, p) => a + 150, 0))}
                </td>
                <td className="py-2.5 px-2 text-right mono-tab font-bold text-accent-red">
                  {fmt(totalLow)}–{fmt(totalHigh)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="text-xs text-text-secondary mt-4 leading-relaxed">
          Transport: ${productionMeta.transportFlat} flat ÷ {confirmed.length} crew = ${productionMeta.transportPerPerson}/pp
          <span className="text-accent-green"> (saving ${productionMeta.transportSavings} vs guest rate of $150/pp)</span>.
          Hotel sharing — Owen + Kofi · Saint + Kuya — drops Panafric to $270 / Merica to $250 per person vs solo $450 / $392.
          AA Lodge is own room per person ($950–$1,150). Sheldrick + Giraffe ($150 ea) confirmed for {productionMeta.expConfirmedNames.join(", ")}; others TBD.
          Melissa (videographer) is potential — not in confirmed totals.
        </p>
      </Card>

      {/* Cost split summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card title="Hotels (Panafric + Merica)">
          <div className="text-3xl font-semibold mono-tab">
            {fmt0(confirmed.reduce((a, p) => a + p.panafric + p.merica, 0))}
          </div>
          <div className="text-xs text-text-secondary mt-1">10 confirmed crew · sharing applied</div>
        </Card>
        <Card title="AA Lodge (Mara) range">
          <div className="text-3xl font-semibold mono-tab text-accent-amber">
            {fmt0(confirmed.reduce((a, p) => a + p.aaLow, 0))}–{fmt0(confirmed.reduce((a, p) => a + p.aaHigh, 0))}
          </div>
          <div className="text-xs text-text-secondary mt-1">own room per crew member</div>
        </Card>
        <Card title="Transport + meals">
          <div className="text-3xl font-semibold mono-tab text-accent-green">
            {fmt0(confirmed.reduce((a, p) => a + p.transport + p.meals, 0))}
          </div>
          <div className="text-xs text-text-secondary mt-1">$80 transport · $38.46 cookout</div>
        </Card>
      </div>
    </div>
  );
}
