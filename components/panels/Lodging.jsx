"use client";

import { Card, Badge, StatCard } from "@/components/Card";
import { lodging, ghostRooms } from "@/data/trip";
import { MapPin, ExternalLink, FileText, BedDouble, AlertCircle } from "lucide-react";

const fmt = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

export default function Lodging() {
  return (
    <div className="space-y-6">
      {/* Ghost rooms tracker */}
      <Card title="Ghost rooms · unsold inventory">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          <div className="md:col-span-1">
            <div className="text-[11px] uppercase tracking-widest text-text-secondary mb-1">Open seats</div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold mono-tab text-accent-amber">{ghostRooms.total}</span>
              <span className="text-sm text-text-secondary">rooms</span>
            </div>
            <div className="text-[11px] text-text-muted mt-1 mono-tab">@ {fmt(ghostRooms.pricePerSeat)} / seat</div>
          </div>
          <div className="md:col-span-1">
            <div className="text-[11px] uppercase tracking-widest text-text-secondary mb-1">Potential revenue</div>
            <div className="text-2xl font-semibold mono-tab text-accent-green">{fmt(ghostRooms.potentialRevenue)}</div>
            <div className="text-[11px] text-text-muted mt-1">if all 13 sell</div>
          </div>
          <div className="md:col-span-1 flex items-start gap-2 text-xs text-text-secondary leading-relaxed">
            <AlertCircle size={14} className="text-accent-amber shrink-0 mt-0.5" />
            <span>{ghostRooms.note}</span>
          </div>
        </div>
      </Card>

      {/* Lodging cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {lodging.map((l) => {
          const hasBalance = l.invoicePaid !== undefined;
          const fullyPaid = hasBalance && l.invoiceOwed === 0;
          const paidPct = hasBalance ? Math.round((l.invoicePaid / l.invoiceTotal) * 100) : 0;
          return (
            <Card key={l.id}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-text-secondary mb-1">{l.city}</div>
                  <h3 className="text-lg font-semibold">{l.name}</h3>
                  {l.invoiceDates && (
                    <div className="text-[11px] text-text-secondary mono-tab mt-0.5">{l.invoiceDates}</div>
                  )}
                </div>
                <Badge variant={l.confirmed ? "confirmed" : "tentative"}>
                  {l.confirmed ? "Confirmed" : "Pending"}
                </Badge>
              </div>

              {/* Invoice block */}
              {l.invoiceTotal && (
                <div className="mt-4 rounded-md border border-border bg-bg-elevated p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-text-secondary font-medium">
                      <FileText size={11} /> Invoice
                    </div>
                    {l.invoiceNumber && (
                      <span className="text-[10px] text-text-muted">{l.invoiceNumber}</span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-text-muted">Total</div>
                      <div className="mono-tab font-semibold text-text-primary mt-0.5">{fmt(l.invoiceTotal)}</div>
                    </div>
                    {hasBalance && (
                      <>
                        <div>
                          <div className="text-[10px] uppercase tracking-widest text-text-muted">Paid</div>
                          <div className="mono-tab font-semibold text-accent-green mt-0.5">{fmt(l.invoicePaid)}</div>
                        </div>
                        <div>
                          <div className="text-[10px] uppercase tracking-widest text-text-muted">Owed</div>
                          <div className={"mono-tab font-semibold mt-0.5 " + (fullyPaid ? "text-accent-green" : "text-accent-amber")}>
                            {fmt(l.invoiceOwed)}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  {hasBalance && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-text-muted uppercase tracking-widest">Paid progress</span>
                        <span className="mono-tab text-text-secondary">{paidPct}%{l.downPct ? ` · ${l.downPct}% down` : ""}</span>
                      </div>
                      <div className="h-1.5 bg-bg rounded-full overflow-hidden">
                        <div
                          className={"h-full " + (fullyPaid ? "bg-accent-green" : "bg-accent-amber")}
                          style={{ width: paidPct + "%" }}
                        />
                      </div>
                    </div>
                  )}
                  {l.nextPaymentDue && !fullyPaid && (
                    <div className="mt-2 text-[10px] text-text-secondary">
                      Next payment: <span className="text-accent-amber font-medium">{l.nextPaymentDue}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Per-guest pricing */}
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-text-secondary">Nights</div>
                  <div className="mono-tab font-semibold mt-0.5">{l.nights}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-text-secondary">Status</div>
                  <div className="mt-0.5 capitalize">{l.confirmed ? "booked" : "pending"}</div>
                </div>
                {l.fullNightly !== null && (
                  <>
                    <div>
                      <div className="text-[11px] uppercase tracking-widest text-text-secondary">Full / night</div>
                      <div className="mono-tab font-semibold mt-0.5">${l.fullNightly}</div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase tracking-widest text-text-secondary">Disc / night</div>
                      <div className="mono-tab font-semibold mt-0.5">${l.discNightly}</div>
                    </div>
                  </>
                )}
              </div>

              <p className="text-xs text-text-secondary mt-4 leading-relaxed">{l.notes}</p>

              <a
                href={l.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-accent-cyan hover:text-accent-cyan/80 mt-4"
              >
                <MapPin size={12} /> Open in Maps <ExternalLink size={11} />
              </a>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
