"use client";

import { Card, StatCard, Badge } from "@/components/Card";
import { production, productionMeta } from "@/data/trip";
import { Users, DollarSign, TrendingDown, Plane } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const fmt = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 0 });
const fmt0 = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

function rowTotalLow(p) {
  return p.panafric + p.merica + p.aaLow + p.transport + p.meals + (p.expConfirmed ? 150 : 0) + (p.flightLow || 0);
}
function rowTotalHigh(p) {
  return p.panafric + p.merica + p.aaHigh + p.transport + p.meals + (p.expConfirmed ? 150 : 0) + (p.flightHigh || 0);
}

const roomBadge = (r) => {
  if (r === "solo") return "blue";
  if (r === "shared") return "green";
  if (r === "double-ext") return "violet";
  return "neutral";
};
const roomLabel = (r) => {
  if (r === "double-ext") return "double + extra bed";
  if (r === "potential") return "potential";
  return r;
};
const orgBadge = (o) => (o === "LOV" ? "red" : "cyan");

export default function Production() {
  const confirmed = production.filter((p) => p.status === "confirmed");
  const potential = production.filter((p) => p.status === "potential");

  const totalLow = confirmed.reduce((a, p) => a + rowTotalLow(p), 0);
  const totalHigh = confirmed.reduce((a, p) => a + rowTotalHigh(p), 0);

  const expConfirmedCount = confirmed.filter((p) => p.expConfirmed).length;
  const flightLowTotal = confirmed.reduce((a, p) => a + (p.flightLow || 0), 0);
  const flightHighTotal = confirmed.reduce((a, p) => a + (p.flightHigh || 0), 0);
  const flightsAccounted = confirmed.filter((p) => (p.flightLow || 0) > 0).length;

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
          sub={productionMeta.org}
          accent="blue"
          icon={Users}
        />
        <StatCard
          label="Total cost (confirmed)"
          value={`${fmt0(totalLow)}–${fmt0(totalHigh)}`}
          sub="all-in per crew incl. flights"
          accent="amber"
          icon={DollarSign}
        />
        <StatCard
          label="Flights so far"
          value={`${fmt0(flightLowTotal)}–${fmt0(flightHighTotal)}`}
          sub={`${flightsAccounted} of ${confirmed.length} crew priced`}
          accent="violet"
          icon={Plane}
        />
        <StatCard
          label="Transport savings"
          value={`–${fmt0(productionMeta.transportSavings)}`}
          sub="vs guest-side rate"
          accent="green"
          icon={TrendingDown}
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
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-accent-amber" /> High swing (AA Lodge + flight ranges)</span>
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
                <th className="text-left py-2 px-2 font-medium">Org</th>
                <th className="text-left py-2 px-2 font-medium">Room</th>
                <th className="text-right py-2 px-2 font-medium">Panafric (3n)</th>
                <th className="text-right py-2 px-2 font-medium">Merica (4n)</th>
                <th className="text-right py-2 px-2 font-medium">AA Lodge</th>
                <th className="text-right py-2 px-2 font-medium">Transport</th>
                <th className="text-right py-2 px-2 font-medium">Meals</th>
                <th className="text-right py-2 px-2 font-medium">Experience</th>
                <th className="text-right py-2 px-2 font-medium">Flight</th>
                <th className="text-right py-2 px-2 font-medium">Total cost</th>
              </tr>
            </thead>
            <tbody>
              {production.map((p) => {
                const lo = rowTotalLow(p);
                const hi = rowTotalHigh(p);
                const isPotential = p.status === "potential";
                const hasFlight = (p.flightLow || 0) > 0;
                return (
                  <tr key={p.name} className={"border-b border-border/50 " + (isPotential ? "opacity-60 italic" : "")}>
                    <td className="py-2.5 px-2 font-medium">
                      {p.name}
                      {p.note && (
                        <div className="text-[10px] text-text-muted mt-0.5 italic">{p.note}</div>
                      )}
                    </td>
                    <td className="py-2.5 px-2 text-text-secondary">{p.role}</td>
                    <td className="py-2.5 px-2">
                      <Badge variant={orgBadge(p.org)}>{p.org}</Badge>
                    </td>
                    <td className="py-2.5 px-2">
                      <Badge variant={roomBadge(p.room)}>
                        {p.room === "shared" ? `shared · ${p.roomWith}` : roomLabel(p.room)}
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
                    <td className="py-2.5 px-2 text-right">
                      {hasFlight ? (
                        <div>
                          <div className="mono-tab text-accent-violet">{fmt0(p.flightLow)}–{fmt0(p.flightHigh)}</div>
                          <div className="text-[10px] text-text-muted">{p.flightOrigin}</div>
                        </div>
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
                <td className="py-2.5 px-2 font-semibold text-text-primary" colSpan={4}>Total — {confirmed.length} confirmed</td>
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
                  {fmt0(confirmed.filter((p) => p.expConfirmed).length * 150)}
                </td>
                <td className="py-2.5 px-2 text-right mono-tab text-accent-violet">
                  {fmt0(flightLowTotal)}–{fmt0(flightHighTotal)}
                </td>
                <td className="py-2.5 px-2 text-right mono-tab font-bold text-accent-red">
                  {fmt(totalLow)}–{fmt(totalHigh)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="text-xs text-text-secondary mt-4 leading-relaxed">
          Sharing: <span className="text-text-primary">Pobee + Kofi</span> · <span className="text-text-primary">Saint + Kuya</span> · <span className="text-text-primary">Brandon + Owen</span> · Akil in a double w/ extra bed · Jordan and Mel solo (LOV).
          Transport: ${productionMeta.transportFlat} flat ÷ {confirmed.length} crew = ${productionMeta.transportPerPerson}/pp
          <span className="text-accent-green"> (saving ${productionMeta.transportSavings} vs guest rate)</span>.
          AA Lodge own room per person ($950–$1,150). Sheldrick + Giraffe ($150 each) confirmed for {productionMeta.expConfirmedNames.join(", ")}. Melissa potential.
        </p>
      </Card>

      {/* Flight cost reference */}
      <Card title="Flight estimates (round trip, economy)">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(productionMeta.flightEstimates).map(([k, v]) => (
            <div key={k} className="rounded-md border border-border bg-bg-elevated p-3">
              <div className="text-[10px] uppercase tracking-widest text-text-secondary font-medium mb-1">
                {k === "ghana" ? "Ghana → Nairobi" : k === "lax" ? "LAX → Nairobi" : "Manila → Nairobi"}
              </div>
              <div className="text-xl font-semibold mono-tab text-accent-violet">
                {fmt0(v.low)}–{fmt0(v.high)}
              </div>
              <div className="text-[11px] text-text-secondary mt-1.5 leading-relaxed">{v.note}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Cost split summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card title="Hotels (Panafric + Merica)">
          <div className="text-3xl font-semibold mono-tab">
            {fmt0(confirmed.reduce((a, p) => a + p.panafric + p.merica, 0))}
          </div>
          <div className="text-xs text-text-secondary mt-1">{confirmed.length} confirmed crew · sharing applied</div>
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
          <div className="text-xs text-text-secondary mt-1">$89 transport · $38.46 cookout</div>
        </Card>
      </div>
    </div>
  );
}
