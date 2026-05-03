"use client";

import { Card, Badge } from "@/components/Card";
import { transport } from "@/data/trip";
import { ArrowRight } from "lucide-react";

export default function Transport() {
  return (
    <Card title={`Ground transport · ${transport.length} legs`}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-text-secondary text-[11px] uppercase tracking-wider border-b border-border">
              <th className="text-left py-2 px-3 font-medium">Day</th>
              <th className="text-left py-2 px-3 font-medium">Date</th>
              <th className="text-left py-2 px-3 font-medium">Theme</th>
              <th className="text-left py-2 px-3 font-medium">Type</th>
              <th className="text-left py-2 px-3 font-medium">Route</th>
              <th className="text-left py-2 px-3 font-medium">Vehicle</th>
              <th className="text-left py-2 px-3 font-medium">Driver</th>
              <th className="text-left py-2 px-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {transport.map((t) => (
              <tr key={t.id} className="border-b border-border/50 hover:bg-bg-hover">
                <td className="py-3 px-3 mono-tab text-text-secondary">{t.day}</td>
                <td className="py-3 px-3 mono-tab text-text-secondary">{t.date}</td>
                <td className="py-3 px-3">
                  {t.label && (
                    <span className="text-[11px] uppercase tracking-widest text-accent-cyan">{t.label}</span>
                  )}
                </td>
                <td className="py-3 px-3">{t.type}</td>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <span>{t.from}</span>
                    <ArrowRight size={12} className="text-text-muted" />
                    <span>{t.to}</span>
                  </div>
                </td>
                <td className="py-3 px-3 text-text-secondary">{t.vehicle}</td>
                <td className="py-3 px-3 text-text-secondary">{t.driver}</td>
                <td className="py-3 px-3">
                  <Badge variant={t.status}>{t.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-xs text-text-secondary border-t border-border pt-3 leading-relaxed">
        Day 1 + Day 10 — small vans (4 pax) running multi-trip airport rotations.
        Day 2–6 — chenille coach (28 pax) for the Nairobi/Nakuru block.
        Day 7–9 — 4×4 Land Cruiser convoy with <span className="text-text-primary">Peter at Hidya Tour</span>.
        AA Lodge invoice already includes Mara transport + park fees.
      </div>
    </Card>
  );
}
