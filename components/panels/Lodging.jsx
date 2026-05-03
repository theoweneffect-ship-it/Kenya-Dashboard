"use client";

import { Card, Badge } from "@/components/Card";
import { lodging } from "@/data/trip";
import { MapPin, ExternalLink, FileText } from "lucide-react";

const fmt = (n) => "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

export default function Lodging() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {lodging.map((l) => {
        const hasBalance = l.invoicePaid !== undefined;
        const fullyPaid = hasBalance && l.invoiceOwed === 0;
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
  );
}
