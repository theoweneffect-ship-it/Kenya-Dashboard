"use client";

import { Card, Badge } from "@/components/Card";
import { lodging } from "@/data/trip";
import { MapPin, ExternalLink } from "lucide-react";

export default function Lodging() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {lodging.map((l) => (
        <Card key={l.id}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-text-secondary mb-1">{l.city}</div>
              <h3 className="text-lg font-semibold">{l.name}</h3>
            </div>
            <Badge variant={l.confirmed ? "confirmed" : "tentative"}>
              {l.confirmed ? "Confirmed" : "Pending"}
            </Badge>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-text-secondary">Nights</div>
              <div className="mono-tab font-semibold mt-0.5">{l.nights}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-widest text-text-secondary">Status</div>
              <div className="mt-0.5 capitalize">{l.confirmed ? "booked" : "invoice pending"}</div>
            </div>
            {l.fullNightly !== null ? (
              <>
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-text-secondary">Full / night</div>
                  <div className="mono-tab font-semibold mt-0.5">${l.fullNightly}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-text-secondary">Disc / night</div>
                  <div className="mono-tab font-semibold mt-0.5">${l.discNightly}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-text-secondary">Total full</div>
                  <div className="mono-tab font-semibold text-accent-blue mt-0.5">${l.totalFull}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-text-secondary">Total disc</div>
                  <div className="mono-tab font-semibold text-accent-violet mt-0.5">${l.totalDisc}</div>
                </div>
              </>
            ) : (
              <div className="col-span-2">
                <div className="text-[11px] uppercase tracking-widest text-text-secondary">Estimate / pp</div>
                <div className="mono-tab font-semibold text-accent-amber mt-0.5">$950–$1,150</div>
              </div>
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
      ))}
    </div>
  );
}
