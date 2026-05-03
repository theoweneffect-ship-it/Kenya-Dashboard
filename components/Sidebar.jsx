"use client";

import { LayoutDashboard, Users, Hotel, Car, CalendarDays, DollarSign, FileCheck, Phone, Map, Network, Clapperboard, Target } from "lucide-react";

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "guests", label: "Guests", icon: Users },
  { id: "leads", label: "Leads", icon: Target },
  { id: "attribution", label: "Attribution", icon: Network },
  { id: "production", label: "Production", icon: Clapperboard },
  { id: "lodging", label: "Lodging", icon: Hotel },
  { id: "transport", label: "Transport", icon: Car },
  { id: "itinerary", label: "Itinerary", icon: CalendarDays },
  { id: "budget", label: "Budget", icon: DollarSign },
  { id: "docs", label: "Documents", icon: FileCheck },
  { id: "contacts", label: "Contacts", icon: Phone },
  { id: "map", label: "Map", icon: Map },
];

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="w-60 shrink-0 border-r border-border bg-bg-panel flex flex-col">
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-accent-cyan glow-cyan" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-widest text-text-secondary">JTA</div>
            <div className="text-sm font-semibold mono-tab">Kenya 2026</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-2 space-y-0.5">
        {NAV.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={
                "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors " +
                (isActive
                  ? "bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30"
                  : "text-text-secondary hover:bg-bg-hover hover:text-text-primary border border-transparent")
              }
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border text-[11px] text-text-muted">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green" />
          <span>system online</span>
        </div>
        <div className="mt-1 mono-tab">v0.1.0 · pre-departure</div>
      </div>
    </aside>
  );
}
