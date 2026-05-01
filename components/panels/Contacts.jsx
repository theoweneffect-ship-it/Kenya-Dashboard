"use client";

import { Card } from "@/components/Card";
import { contacts } from "@/data/trip";
import { Phone, Mail } from "lucide-react";

export default function Contacts() {
  return (
    <Card title="On-the-ground contacts">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {contacts.map((c) => (
          <div key={c.role} className="border border-border rounded-md p-4 hover:bg-bg-hover">
            <div className="text-[11px] uppercase tracking-widest text-text-secondary">{c.role}</div>
            <div className="font-semibold mt-1">{c.name}</div>
            <div className="mt-3 space-y-1 text-sm">
              {c.phone && (
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-text-secondary hover:text-accent-cyan">
                  <Phone size={12} /> <span className="mono-tab">{c.phone}</span>
                </a>
              )}
              {c.email && (
                <a href={`mailto:${c.email}`} className="flex items-center gap-2 text-text-secondary hover:text-accent-cyan">
                  <Mail size={12} /> <span>{c.email}</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
