"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Overview from "@/components/panels/Overview";
import Guests from "@/components/panels/Guests";
import Leads from "@/components/panels/Leads";
import Attribution from "@/components/panels/Attribution";
import Production from "@/components/panels/Production";
import Lodging from "@/components/panels/Lodging";
import Transport from "@/components/panels/Transport";
import Itinerary from "@/components/panels/Itinerary";
import Budget from "@/components/panels/Budget";
import Documents from "@/components/panels/Documents";
import Contacts from "@/components/panels/Contacts";
import MapView from "@/components/panels/MapView";

const TITLES = {
  overview: { title: "Mission control", subtitle: "Real-time logistics + finance for the Kenya 2026 expedition" },
  guests: { title: "Guests", subtitle: "Roster, pricing tiers, and payment tracking" },
  leads: { title: "Leads", subtitle: "Pipeline — log every conversation, status, and next step" },
  attribution: { title: "Sales attribution", subtitle: "Per team-member breakdown — Owen, Kuya, Blk Geo" },
  production: { title: "Production team", subtitle: "Black Kids Travel (BKT) crew — costs, sharing, and totals" },
  lodging: { title: "Lodging", subtitle: "Hotels and lodges across the Kenya circuit" },
  transport: { title: "Transport", subtitle: "Ground transport schedule and drivers" },
  itinerary: { title: "Itinerary", subtitle: "Day-by-day plan · Aug 1 – Aug 10, 2026" },
  budget: { title: "Budget", subtitle: "Cost lines, profit, and pending invoices" },
  docs: { title: "Documents", subtitle: "Passports, visas, vaccinations, and insurance" },
  contacts: { title: "Contacts", subtitle: "Ground operators, hotels, and emergency lines" },
  map: { title: "Map", subtitle: "Route overview across Nairobi → Nakuru → Mara" },
};

export default function Page() {
  const [active, setActive] = useState("overview");

  const Panel = {
    overview: Overview,
    guests: Guests,
    leads: Leads,
    attribution: Attribution,
    production: Production,
    lodging: Lodging,
    transport: Transport,
    itinerary: Itinerary,
    budget: Budget,
    docs: Documents,
    contacts: Contacts,
    map: MapView,
  }[active];

  const meta = TITLES[active];

  return (
    <div className="min-h-screen flex">
      <Sidebar active={active} onSelect={setActive} />
      <main className="flex-1 flex flex-col min-w-0">
        <Header title={meta.title} subtitle={meta.subtitle} />
        <div className="p-8 flex-1 overflow-auto">
          <Panel />
        </div>
      </main>
    </div>
  );
}
