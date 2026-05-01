"use client";

import { trip, computed } from "@/data/trip";

export default function Header({ title, subtitle }) {
  const days = computed.daysToDeparture(new Date("2026-05-01"));
  return (
    <header className="border-b border-border bg-bg-panel/60 backdrop-blur px-8 py-5 flex items-center justify-between">
      <div>
        <div className="text-[11px] uppercase tracking-widest text-text-secondary">
          {trip.brand}
        </div>
        <h1 className="text-xl font-semibold text-text-primary mt-0.5">{title}</h1>
        {subtitle && <p className="text-sm text-text-secondary mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-6 mono-tab">
        <Stat label="T-minus" value={`${days}d`} accent="cyan" />
        <Stat label="Guests" value={`${trip.guestsConfirmed}/${trip.capacity}`} accent="violet" />
        <Stat label="Status" value={trip.status} accent="green" small />
      </div>
    </header>
  );
}

function Stat({ label, value, accent = "cyan", small = false }) {
  const color = {
    cyan: "text-accent-cyan",
    violet: "text-accent-violet",
    green: "text-accent-green",
    amber: "text-accent-amber",
  }[accent];
  return (
    <div className="text-right">
      <div className="text-[10px] uppercase tracking-widest text-text-muted">{label}</div>
      <div className={(small ? "text-xs" : "text-base") + " font-semibold " + color}>{value}</div>
    </div>
  );
}
