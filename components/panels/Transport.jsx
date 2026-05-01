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
      <div className="mt-4 text-xs text-text-secondary border-t border-border pt-3">
        Transport cost: <span className="mono-tab text-text-primary">$1,800</span> flat ÷ 12 bookings = <span className="mono-tab text-text-primary">$150</span>/guest. AA Lodge transfers may add to this estimate.
      </div>
    </Card>
  );
}
