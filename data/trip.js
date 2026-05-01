// Kenya 2026 — Journey Through Africa
// Source data extracted from KENYA GUEST 4/1/2026 cost board.

export const trip = {
  name: "Kenya 2026",
  brand: "Journey Through Africa",
  startDate: "2026-07-15",
  endDate: "2026-07-23",
  durationDays: 9,
  basecamp: "Nairobi, Kenya",
  timezone: "Africa/Nairobi (EAT, UTC+3)",
  status: "Confirmed — pre-departure",
  guestsConfirmed: 11,
  capacity: 12,
};

export const finance = {
  collected: 20175,
  outstanding: 22625,
  totalRevenue: 42800,
  netProfitLow: 11701,
  netProfitHigh: 14101,
  totalCostLow: 27748.92,
  totalCostHigh: 29948.92,
  // Outstanding cost lines awaiting confirmation
  pendingInvoices: [
    { vendor: "AA Lodge", item: "Couple ×2 rooms · 2 nights", expected: "Next week", lowUSD: 950, highUSD: 1150, perGuest: true },
  ],
};

export const tiers = {
  full: { label: "Full", panafricNightly: 190, mericaNightly: 115, color: "blue" },
  disc: { label: "Discounted", panafricNightly: 150, mericaNightly: 98, color: "violet" },
};

export const guests = [
  // Paid in full
  { name: "Levi Richardson", tier: "full", tripPrice: 4400, paid: 4400, owed: 0, status: "paid" },
  { name: "La Tijera + Andromeda", tier: "full", tripPrice: 6000, paid: 6000, owed: 0, status: "paid", couple: true },
  { name: "Jamie Downs", tier: "disc", tripPrice: 3700, paid: 3700, owed: 0, status: "paid" },
  // Partial
  { name: "Akil Williams", tier: "full", tripPrice: 4400, paid: 1475, owed: 2925, status: "partial" },
  { name: "Carli McIntyre", tier: "full", tripPrice: 4400, paid: 500, owed: 3900, status: "partial" },
  { name: "Indigo H", tier: "full", tripPrice: 4400, paid: 500, owed: 3900, status: "partial" },
  { name: "Robert McCorke", tier: "full", tripPrice: 4400, paid: 500, owed: 3900, status: "partial" },
  { name: "Kevion Williams", tier: "disc", tripPrice: 4000, paid: 500, owed: 3500, status: "partial" },
  { name: "Babacar Ba", tier: "disc", tripPrice: 3800, paid: 1600, owed: 2200, status: "partial" },
  { name: "Jonnie Mitchell", tier: "disc", tripPrice: 3500, paid: 500, owed: 3000, status: "partial" },
  { name: "Royal Freeman", tier: "disc", tripPrice: 3800, paid: 500, owed: 3300, status: "partial" },
];

export const lodging = [
  {
    id: "panafric",
    name: "Panafric Hotel",
    city: "Nairobi",
    nights: 3,
    fullNightly: 190,
    discNightly: 150,
    totalFull: 570,
    totalDisc: 450,
    confirmed: true,
    notes: "Check-in arrival day · Deluxe rooms",
    mapsUrl: "https://maps.google.com/?q=Panafric+Hotel+Nairobi",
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
    notes: "Base for Lake Nakuru NP · Pool + restaurant on-site",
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
    confirmed: false,
    notes: "Couple booking ×2 rooms · invoice pending ($950–$1,150 pp)",
    mapsUrl: "https://maps.google.com/?q=AA+Lodge+Maasai+Mara",
  },
];

export const transport = [
  { id: "t1", day: "Day 1", date: "2026-07-15", type: "Airport pickup", from: "JKIA", to: "Panafric Hotel", vehicle: "Van (12 pax)", driver: "Samuel K.", status: "confirmed" },
  { id: "t2", day: "Day 2", date: "2026-07-16", type: "City transfer", from: "Panafric", to: "Sheldrick + Giraffe Centre", vehicle: "Van (12 pax)", driver: "Samuel K.", status: "confirmed" },
  { id: "t3", day: "Day 3", date: "2026-07-17", type: "Long-haul", from: "Nairobi", to: "Nakuru (Merica)", vehicle: "4×4 Land Cruiser ×2", driver: "Samuel K. + Joseph M.", status: "confirmed" },
  { id: "t4", day: "Day 4", date: "2026-07-18", type: "Game drive", from: "Merica", to: "Lake Nakuru NP", vehicle: "4×4 Land Cruiser ×2", driver: "Joseph M.", status: "confirmed" },
  { id: "t5", day: "Day 5", date: "2026-07-19", type: "LOV community", from: "Merica", to: "Local school + livestock site", vehicle: "Van (12 pax)", driver: "Samuel K.", status: "confirmed" },
  { id: "t6", day: "Day 6", date: "2026-07-20", type: "Long-haul", from: "Nakuru", to: "Maasai Mara (AA Lodge)", vehicle: "4×4 Land Cruiser ×2", driver: "Samuel K. + Joseph M.", status: "tentative" },
  { id: "t7", day: "Day 7", date: "2026-07-21", type: "Game drive", from: "AA Lodge", to: "Mara reserve", vehicle: "Safari open-roof ×2", driver: "Local Mara guides", status: "tentative" },
  { id: "t8", day: "Day 8", date: "2026-07-22", type: "Return + cookout", from: "Mara", to: "Nairobi (camp cookout)", vehicle: "4×4 Land Cruiser ×2", driver: "Samuel K.", status: "confirmed" },
  { id: "t9", day: "Day 9", date: "2026-07-23", type: "Airport dropoff", from: "Panafric", to: "JKIA", vehicle: "Van (12 pax)", driver: "Samuel K.", status: "confirmed" },
];

export const itinerary = [
  { day: 1, date: "Jul 15", title: "Arrivals · Nairobi", summary: "JKIA pickups, check in at Panafric Hotel, welcome dinner.", tags: ["arrival", "hotel"] },
  { day: 2, date: "Jul 16", title: "Sheldrick + Giraffe Centre", summary: "Morning at Sheldrick Wildlife Trust, afternoon at Giraffe Centre.", tags: ["experience"] },
  { day: 3, date: "Jul 17", title: "Drive to Nakuru", summary: "Transfer to Merica Hotel · Great Rift Valley viewpoint stop.", tags: ["transit"] },
  { day: 4, date: "Jul 18", title: "Lake Nakuru National Park", summary: "Full-day game drive — flamingos, rhinos, big cats.", tags: ["safari"] },
  { day: 5, date: "Jul 19", title: "LOV Movement day", summary: "Livestock support + school visit · community programming.", tags: ["lov", "community"] },
  { day: 6, date: "Jul 20", title: "Drive to Maasai Mara", summary: "Long-haul to AA Lodge · sundowner upon arrival.", tags: ["transit", "hotel"] },
  { day: 7, date: "Jul 21", title: "Mara safari", summary: "Sunrise + sunset game drives in the Mara.", tags: ["safari"] },
  { day: 8, date: "Jul 22", title: "Return + camp cookout", summary: "Drive back to Nairobi · evening camp cookout.", tags: ["transit", "meal"] },
  { day: 9, date: "Jul 23", title: "Departures", summary: "JKIA dropoffs · trip wrap.", tags: ["departure"] },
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
  { role: "Ground operator", name: "Samuel K.", phone: "+254 7XX XXX XXX", email: "samuel@nairobiground.example" },
  { role: "Co-driver / 4×4", name: "Joseph M.", phone: "+254 7XX XXX XXX", email: "" },
  { role: "Panafric Hotel", name: "Front desk", phone: "+254 20 XXX XXXX", email: "reservations@panafric.example" },
  { role: "Merica Hotel", name: "Front desk", phone: "+254 51 XXX XXXX", email: "reservations@merica.example" },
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
};
