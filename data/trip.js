// Kenya 2026 — Journey Through Africa
// Source: KENYA GUEST cost board + balance corrections + hotel invoices
// Hotel invoices on file: Sarova Panafric (Aug 1, 2, 9 · 2026) + Merica (Aug 3-6 · 2026)

export const trip = {
  name: "Kenya 2026",
  brand: "Journey Through Africa",
  startDate: "2026-08-01",
  endDate: "2026-08-09",
  durationDays: 9,
  basecamp: "Nairobi, Kenya",
  timezone: "Africa/Nairobi (EAT, UTC+3)",
  status: "Confirmed — pre-departure",
  guestsConfirmed: 11,
  capacity: 12,
};

export const tiers = {
  full: { label: "Full", panafricNightly: 190, mericaNightly: 115, color: "blue" },
  disc: { label: "Discounted", panafricNightly: 150, mericaNightly: 98, color: "violet" },
};

// Sales/team attribution. Each guest tagged with the team member who brought them in.
export const teamMembers = ["Owen", "Kuya", "Blk Geo"];

export const guests = [
  // Paid in full
  { name: "Levi Richardson", tier: "full", tripPrice: 4400, paid: 4400, owed: 0, status: "paid", broughtBy: "Blk Geo" },
  { name: "La Tijera + Andromeda", tier: "full", tripPrice: 6000, paid: 6000, owed: 0, status: "paid", couple: true, broughtBy: "Owen" },
  { name: "Jamie Downs", tier: "disc", tripPrice: 3700, paid: 3700, owed: 0, status: "paid", broughtBy: "Kuya" },
  // Partial — balances updated per Owen 5/1
  { name: "Akil Williams", tier: "full", tripPrice: 4400, paid: 2450, owed: 1950, status: "partial", broughtBy: "Blk Geo" },
  { name: "Carli McIntyre", tier: "full", tripPrice: 4400, paid: 500, owed: 3900, status: "partial", broughtBy: "Blk Geo" },
  { name: "Indigo H", tier: "full", tripPrice: 4400, paid: 500, owed: 3900, status: "partial", broughtBy: "Kuya" },
  { name: "Robert McCorke", tier: "full", tripPrice: 4400, paid: 500, owed: 3900, status: "partial", broughtBy: "Blk Geo" },
  { name: "Kevion Williams", tier: "disc", tripPrice: 4000, paid: 500, owed: 3500, status: "partial", broughtBy: "Owen" },
  { name: "Babacar Ba", tier: "disc", tripPrice: 3800, paid: 2700, owed: 1100, status: "partial", broughtBy: "Blk Geo" },
  { name: "Jonnie Mitchell", tier: "disc", tripPrice: 3500, paid: 1000, owed: 2500, status: "partial", broughtBy: "Owen" },
  { name: "Royal Freeman", tier: "disc", tripPrice: 3800, paid: 500, owed: 3300, status: "partial", broughtBy: "Owen" },
];

// Computed finance — sums roll up from `guests` so they always match the roster.
function _sum(field) {
  return guests.reduce((a, g) => a + (g[field] || 0), 0);
}
const _totalRevenue = _sum("tripPrice");
const _collected = _sum("paid");
const _outstanding = _sum("owed");

// AA Lodge invoice (Maasai Mara) — entered manually from supplier statement
export const aaLodgeInvoice = {
  vendor: "AA Lodge Maasai Mara",
  total: 35002,
  paid: 12000,
  owed: 23002,
  status: "balance-due",
};

// Cost lines (low/high). Hotel rows now use real invoice numbers where available.
const _costLow =
  16860 // Sarova Panafric (real invoice)
  + 14040 // Merica Hotel (real invoice)
  + 35002 // AA Lodge (real invoice)
  + 1800 // Transport flat
  + 38.46 * 11 // Camp cookout
  + 150 * 11 // Sheldrick + Giraffe (per-guest)
  + 150 * 11 // Park fees (Lake Nakuru + Mara)
  + 100 * 11; // LOV community
const _costHigh = _costLow; // No range now that AA Lodge is firm

export const finance = {
  collected: _collected,
  outstanding: _outstanding,
  totalRevenue: _totalRevenue,
  netProfitLow: _totalRevenue - _costHigh,
  netProfitHigh: _totalRevenue - _costLow,
  totalCostLow: _costLow,
  totalCostHigh: _costHigh,
  pendingInvoices: [
    { vendor: "AA Lodge Maasai Mara", item: "Lodge balance", expected: "Pre-departure", lowUSD: 23002, highUSD: 23002, perGuest: false },
  ],
};

export const lodging = [
  {
    id: "panafric",
    name: "Sarova Panafric Hotel",
    city: "Nairobi",
    nights: 3,
    fullNightly: 190,
    discNightly: 150,
    totalFull: 570,
    totalDisc: 450,
    confirmed: true,
    invoiceTotal: 16860,
    invoiceDates: "Aug 1, 2 & 9 · 2026",
    invoiceNumber: "Sarova proforma",
    notes: "19 Single Deluxe @ $190 · 11 Single Panafric @ $150 · 2 Double @ $180 · 3 nights total",
    mapsUrl: "https://maps.google.com/?q=Sarova+Panafric+Hotel+Nairobi",
  },
  {
    id: "merica",
    name: "Merica Hotel",
    city: "Nakuru",
    nights: 4,
    fullNightly: 115,
    discNightly: 98,
    totalFull: 460,
    totalDisc: 392,
    confirmed: true,
    invoiceTotal: 14040,
    invoiceDates: "Aug 3 – 6 · 2026",
    invoiceNumber: "Merica quote (Sharon Rotich)",
    notes: "20 Deluxe @ $114/n · 10 Superior @ $98/n · 2 twins @ $125/room · 4 nights · 20% down ($2,808)",
    mapsUrl: "https://maps.google.com/?q=Merica+Hotel+Nakuru",
  },
  {
    id: "aa-lodge",
    name: "AA Lodge Maasai Mara",
    city: "Maasai Mara",
    nights: 2,
    fullNightly: null,
    discNightly: null,
    totalFull: null,
    totalDisc: null,
    confirmed: true,
    invoiceTotal: 35002,
    invoicePaid: 12000,
    invoiceOwed: 23002,
    invoiceDates: "Aug 6 – 8 · 2026 (est.)",
    notes: "$35,002 total · $12,000 paid · $23,002 balance due",
    mapsUrl: "https://maps.google.com/?q=AA+Lodge+Maasai+Mara",
  },
];

export const transport = [
  { id: "t1", day: "Day 1", date: "2026-08-01", type: "Airport pickup", from: "JKIA", to: "Sarova Panafric", vehicle: "Van (12 pax)", driver: "Samuel K.", status: "confirmed" },
  { id: "t2", day: "Day 2", date: "2026-08-02", type: "City transfer", from: "Panafric", to: "Sheldrick + Giraffe Centre", vehicle: "Van (12 pax)", driver: "Samuel K.", status: "confirmed" },
  { id: "t3", day: "Day 3", date: "2026-08-03", type: "Long-haul", from: "Nairobi", to: "Nakuru (Merica)", vehicle: "4×4 Land Cruiser ×2", driver: "Samuel K. + Joseph M.", status: "confirmed" },
  { id: "t4", day: "Day 4", date: "2026-08-04", type: "Game drive", from: "Merica", to: "Lake Nakuru NP", vehicle: "4×4 Land Cruiser ×2", driver: "Joseph M.", status: "confirmed" },
  { id: "t5", day: "Day 5", date: "2026-08-05", type: "LOV community", from: "Merica", to: "Local school + livestock site", vehicle: "Van (12 pax)", driver: "Samuel K.", status: "confirmed" },
  { id: "t6", day: "Day 6", date: "2026-08-06", type: "Long-haul", from: "Nakuru", to: "Maasai Mara (AA Lodge)", vehicle: "4×4 Land Cruiser ×2", driver: "Samuel K. + Joseph M.", status: "confirmed" },
  { id: "t7", day: "Day 7", date: "2026-08-07", type: "Game drive", from: "AA Lodge", to: "Mara reserve", vehicle: "Safari open-roof ×2", driver: "Local Mara guides", status: "confirmed" },
  { id: "t8", day: "Day 8", date: "2026-08-08", type: "Return + cookout", from: "Mara", to: "Nairobi (camp cookout)", vehicle: "4×4 Land Cruiser ×2", driver: "Samuel K.", status: "confirmed" },
  { id: "t9", day: "Day 9", date: "2026-08-09", type: "Airport dropoff", from: "Panafric", to: "JKIA", vehicle: "Van (12 pax)", driver: "Samuel K.", status: "confirmed" },
];

export const itinerary = [
  { day: 1, date: "Aug 1", title: "Arrivals · Nairobi", summary: "JKIA pickups, check in at Sarova Panafric, welcome dinner.", tags: ["arrival", "hotel"] },
  { day: 2, date: "Aug 2", title: "Sheldrick + Giraffe Centre", summary: "Morning at Sheldrick Wildlife Trust, afternoon at Giraffe Centre.", tags: ["experience"] },
  { day: 3, date: "Aug 3", title: "Drive to Nakuru", summary: "Transfer to Merica Hotel · Great Rift Valley viewpoint stop.", tags: ["transit"] },
  { day: 4, date: "Aug 4", title: "Lake Nakuru National Park", summary: "Full-day game drive — flamingos, rhinos, big cats.", tags: ["safari"] },
  { day: 5, date: "Aug 5", title: "LOV Movement day", summary: "Livestock support + school visit · community programming.", tags: ["lov", "community"] },
  { day: 6, date: "Aug 6", title: "Drive to Maasai Mara", summary: "Long-haul to AA Lodge · sundowner upon arrival.", tags: ["transit", "hotel"] },
  { day: 7, date: "Aug 7", title: "Mara safari", summary: "Sunrise + sunset game drives in the Mara.", tags: ["safari"] },
  { day: 8, date: "Aug 8", title: "Return + camp cookout", summary: "Drive back to Nairobi · evening camp cookout.", tags: ["transit", "meal"] },
  { day: 9, date: "Aug 9", title: "Departures", summary: "JKIA dropoffs · trip wrap.", tags: ["departure"] },
];

export const experiences = [
  { name: "Sheldrick Wildlife Trust", costPerGuest: 75, day: 2, status: "tickets-pending" },
  { name: "Giraffe Centre", costPerGuest: 75, day: 2, status: "tickets-pending" },
  { name: "Lake Nakuru NP entry", costPerGuest: 60, day: 4, status: "paid-on-arrival" },
  { name: "Maasai Mara reserve fee", costPerGuest: 90, day: 7, status: "paid-on-arrival" },
  { name: "Camp cookout", costPerGuest: 38.46, day: 8, status: "deposit-paid" },
  { name: "LOV livestock + school", costPerGuest: 100, day: 5, status: "wired" },
];

export const documents = [
  { guest: "Levi Richardson", passport: "valid", visa: "eTA approved", yellowFever: "yes", insurance: "yes" },
  { guest: "La Tijera + Andromeda", passport: "valid", visa: "eTA approved", yellowFever: "yes", insurance: "yes" },
  { guest: "Jamie Downs", passport: "valid", visa: "eTA approved", yellowFever: "yes", insurance: "yes" },
  { guest: "Akil Williams", passport: "valid", visa: "eTA pending", yellowFever: "yes", insurance: "no" },
  { guest: "Carli McIntyre", passport: "valid", visa: "not started", yellowFever: "scheduled", insurance: "no" },
  { guest: "Indigo H", passport: "valid", visa: "not started", yellowFever: "yes", insurance: "no" },
  { guest: "Robert McCorke", passport: "valid", visa: "eTA pending", yellowFever: "yes", insurance: "yes" },
  { guest: "Kevion Williams", passport: "renewing", visa: "not started", yellowFever: "scheduled", insurance: "no" },
  { guest: "Babacar Ba", passport: "valid", visa: "eTA approved", yellowFever: "yes", insurance: "yes" },
  { guest: "Jonnie Mitchell", passport: "valid", visa: "eTA pending", yellowFever: "scheduled", insurance: "no" },
  { guest: "Royal Freeman", passport: "valid", visa: "not started", yellowFever: "yes", insurance: "no" },
];

export const contacts = [
  { role: "Trip lead", name: "Owen", phone: "+1 ...", email: "theoweneffect@gmail.com" },
  { role: "Team — Kuya", name: "Kuya", phone: "—", email: "" },
  { role: "Team — Blk Geo", name: "Blk Geo", phone: "—", email: "" },
  { role: "Ground operator", name: "Samuel K.", phone: "+254 7XX XXX XXX", email: "samuel@nairobiground.example" },
  { role: "Co-driver / 4×4", name: "Joseph M.", phone: "+254 7XX XXX XXX", email: "" },
  { role: "Sarova Panafric", name: "Reservations (Injai)", phone: "—", email: "—" },
  { role: "Merica Hotel", name: "Sharon Rotich (Sales)", phone: "+254 726 398 641", email: "sales@merica.co.ke" },
  { role: "AA Lodge Mara", name: "Reservations", phone: "+254 7XX XXX XXX", email: "info@aalodge.example" },
  { role: "Sheldrick Trust", name: "Bookings", phone: "+254 20 230 1396", email: "bookings@sheldrickwildlifetrust.org" },
  { role: "Embassy (US in Nairobi)", name: "ACS Unit", phone: "+254 20 363 6000", email: "" },
];

export const cities = [
  { name: "Nairobi", lat: -1.2921, lng: 36.8219, type: "basecamp" },
  { name: "Lake Nakuru", lat: -0.3669, lng: 36.0800, type: "park" },
  { name: "Nakuru (Merica)", lat: -0.3031, lng: 36.0800, type: "hotel" },
  { name: "Maasai Mara", lat: -1.4061, lng: 35.0083, type: "park" },
];

// Computed helpers
export const computed = {
  paidPct: () => Math.round((finance.collected / finance.totalRevenue) * 100),
  daysToDeparture: (today = new Date()) => {
    const start = new Date(trip.startDate);
    return Math.ceil((start - today) / (1000 * 60 * 60 * 24));
  },
  attribution: () => {
    const map = {};
    teamMembers.forEach((m) => {
      map[m] = { member: m, count: 0, revenue: 0, paid: 0, owed: 0, guests: [] };
    });
    guests.forEach((g) => {
      const m = g.broughtBy || "Unassigned";
      if (!map[m]) map[m] = { member: m, count: 0, revenue: 0, paid: 0, owed: 0, guests: [] };
      map[m].count += 1;
      map[m].revenue += g.tripPrice;
      map[m].paid += g.paid;
      map[m].owed += g.owed;
      map[m].guests.push(g);
    });
    return Object.values(map).sort((a, b) => b.revenue - a.revenue);
  },
};
