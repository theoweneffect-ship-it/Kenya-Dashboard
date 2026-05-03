"use client";

import { Card, Badge } from "@/components/Card";
import { itinerary } from "@/data/trip";

const tagVariant = {
  arrival: "cyan",
  departure: "cyan",
  hotel: "full",
  transit: "neutral",
  safari: "green",
  experience: "disc",
  meal: "amber",
  lov: "red",
  community: "red",
};

export default function Itinerary() {
  return (
    <Card title="Day-by-day itinerary">
      <ol className="relative ml-3">
        <div className="absolute left-0 top-2 bottom-2 w-px bg-border" />
        {itinerary.map((d, i) => (
          <li key={d.day} className="relative pl-6 pb-6 last:pb-0">
            <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent-cyan border-2 border-bg" />
            <div className="flex items-baseline gap-3">
              <div className="text-[11px] uppercase tracking-widest text-text-secondary mono-tab">
                Day {d.day} · {d.date}
              </div>
            </div>
            <div className="text-base font-semibold mt-1">{d.title}</div>
            {d.theme && (
              <div className="text-[11px] uppercase tracking-widest text-accent-cyan mt-0.5">
                {d.theme}
              </div>
            )}
            <div className="text-sm text-text-secondary mt-1">{d.summary}</div>
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {d.tags.map((t) => (
                <Badge key={t} variant={tagVariant[t] || "neutral"}>{t}</Badge>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}
