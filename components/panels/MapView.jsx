"use client";

import { Card, Badge } from "@/components/Card";
import { cities } from "@/data/trip";

// SVG bounds for Kenya: lat -5..5 (S to N), lng 33..42 (W to E)
const LAT_MIN = -5,
  LAT_MAX = 5,
  LNG_MIN = 33,
  LNG_MAX = 42;
const W = 600,
  H = 600;

function project(lat, lng) {
  const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * W;
  const y = H - ((lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * H;
  return [x, y];
}

const typeColor = {
  basecamp: "#22D3EE",
  hotel: "#3B82F6",
  park: "#10B981",
  community: "#EF4444",
};

export default function MapView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card title="Kenya — route overview" className="lg:col-span-2">
        <div className="grid-bg rounded-md border border-border bg-bg/50 p-2">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
            {/* Simplified Kenya outline (approximate) */}
            <path
              d="M 220 60 L 540 80 L 560 200 L 540 380 L 470 480 L 380 540 L 280 540 L 220 460 L 180 360 L 140 240 L 160 140 Z"
              fill="rgba(34, 211, 238, 0.04)"
              stroke="rgba(34, 211, 238, 0.4)"
              strokeWidth="1.5"
            />
            {/* Route polyline */}
            <polyline
              points={cities.map((c) => project(c.lat, c.lng).join(",")).join(" ")}
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2"
              strokeDasharray="5 4"
              opacity="0.9"
            />
            {/* City markers */}
            {cities.map((c) => {
              const [x, y] = project(c.lat, c.lng);
              return (
                <g key={c.name}>
                  <circle cx={x} cy={y} r="14" fill={typeColor[c.type]} opacity="0.15" />
                  <circle cx={x} cy={y} r="6" fill={typeColor[c.type]} stroke="#0A0E14" strokeWidth="2" />
                  <text x={x + 12} y={y + 4} fill="#E5E9F0" fontSize="14" fontFamily="ui-sans-serif">
                    {c.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </Card>

      <Card title="Locations">
        <ul className="space-y-3">
          {cities.map((c) => (
            <li key={c.name} className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0">
              <div>
                <div className="font-medium">{c.name}</div>
                <div className="text-[11px] text-text-secondary mono-tab">
                  {c.lat.toFixed(3)}, {c.lng.toFixed(3)}
                </div>
              </div>
              <Badge
                variant={
                  c.type === "basecamp" ? "cyan" :
                  c.type === "park" ? "green" :
                  c.type === "community" ? "red" : "full"
                }
              >
                {c.type}
              </Badge>
            </li>
          ))}
        </ul>
        <a
          href="https://www.google.com/maps/dir/Nairobi/Nakuru/Solai/Maasai+Mara"
          target="_blank"
          rel="noreferrer"
          className="block mt-4 text-xs text-accent-cyan hover:underline"
        >
          → Open route in Google Maps
        </a>
      </Card>
    </div>
  );
}
