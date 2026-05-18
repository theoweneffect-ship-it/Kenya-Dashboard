// Kenya 2026 — The Great Migration to Kenya, Chapter II
// In partnership with LUV Movement
// Source: KENYA GUEST cost board + Owen corrections + hotel invoices
// Hotel invoices on file: Sarova Panafric (Aug 1, 2, 9 · 2026) + Merica (Aug 3-6 · 2026) + AA Lodge (Aug 7-8 · 2026)

export const trip = {
  name: "Kenya 2026",
  brand: "The Great Migration to Kenya · Chapter II",
  partner: "LUV Movement",
  startDate: "2026-08-01",
  endDate: "2026-08-10",
  durationDays: 10,
  basecamp: "Nairobi, Kenya",
  timezone: "Africa/Nairobi (EAT, UTC+3)",
  status: "Confirmed — pre-departure",
  guestsConfirmed: 9,
  capacity: 12,
  route: "Nairobi → Nakuru / Solai → Maasai Mara → Home",
};

export const tiers = {
  full: { label: "Full", panafricNightly: 190, mericaNightly: 115, color: "blue", roomType: "Single Deluxe" },
  disc: { label: "Discounted", panafricNightly: 150, mericaNightly: 98, color: "violet", roomType: "Single Standard / Superior" },
};

// Sales/team attribution. Each guest tagged with the team member who brought them in.
export const teamMembers = ["Owen", "Kuya", "Blk Geo"];

export const guests = [
  // Paid in full
  { name: "Levi Richardson", tier: "full", tripPrice: 4400, paid: 4400, owed: 0, status: "paid", broughtBy: "Owen" },
  { name: "La Tijera + Andromeda", tier: "full", tripPrice: 6000, paid: 6000, owed: 0, status: "paid", couple: true, broughtBy: "Owen" },
  { name: "Jamie Downs", tier: "disc", tripPrice: 3700, paid: 3700, owed: 0, status: "paid", broughtBy: "Kuya" },
  { name: "Babacar Ba", tier: "disc", tripPrice: 3800, paid: 3800, owed: 0, status: "paid", broughtBy: "Blk Geo" },
  // Partial — payment follow-ups outstanding
  { name: "Akil Williams", tier: "full", tripPrice: 4400, paid: 2450, owed: 1950, status: "partial", broughtBy: "Blk Geo" },
  { name: "Carli McIntyre", tier: "full", tripPrice: 4400, paid: 500, owed: 3900, status: "partial", broughtBy: "Blk Geo" },
  { name: "Indigo H", tier: "full", tripPrice: 4400, paid: 500, owed: 3900, status: "partial", broughtBy: "Kuya" },
  { name: "Jonnie Mitchell", tier: "disc", tripPrice: 3500, paid: 1000, owed: 2500, status: "partial", broughtBy: "Owen" },
  { name: "Royal Freeman", tier: "disc", tripPrice: 3800, paid: 500, owed: 3300, status: "partial", broughtBy: "Owen" },
  // No-shows — deposit forfeited, not coming on trip
  { name: "Robert McCorke",  tier: "full", tripPrice: 500, paid: 500, owed: 0, status: "no-show", broughtBy: "Blk Geo", originalTripPrice: 4400, forfeit: true, note: "Not coming · $500 deposit kept" },
  { name: "Kevion Williams", tier: "disc", tripPrice: 500, paid: 500, owed: 0, status: "no-show", broughtBy: "Owen",    originalTripPrice: 4000, forfeit: true, note: "Not coming · $500 deposit kept" },
];

// Active payment follow-ups (referenced on the Leads tab)
export const followUps = [
  { guest: "Carli McIntyre",  needs: "full payment", owner: "Blk Geo" },
  { guest: "Indigo H",         needs: "full payment", owner: "Akil"    },
  { guest: "Royal Freeman",    needs: "payment",      owner: "Owen"    },
  { guest: "Jonnie Mitchell",  needs: "payment",      owner: "Owen"    },
];

// New prospects (not yet booked, in active conversations)
export const prospects = [
  {
    name: "Anita & Christian",
    relationship: "Mom + son",
    owner: "Akil",
    status: "follow back",
    tier: "couple",
    estPrice: 6000,
    note: "Mom-and-son booking · Akil to follow back.",
  },
  {
    name: "Orlan",
    owner: "Akil",
    status: "verbal yes",
    tier: "premium",
    estPriceLow: 4500,
    estPriceHigh: 5000,
    note: "Akil bringing on trip · pricing $4,500–$5,000.",
  },
];

// Computed finance — sums roll up from `guests` so they always match the roster.
function _sum(field) {
  return guests.reduce((a, g) => a + (g[field] || 0), 0);
}
const _totalRevenue = _sum("tripPrice");
const _collected = _sum("paid");
const _outstanding = _sum("owed");

// How many paying guests are actually coming (excludes forfeited no-shows)
const _comingGuests = guests.filter((g) => g.status !== "no-show");
const _comingCount = _comingGuests.length;
// Headcount used for per-person experience cost rollups (couples = 2 heads)
const _heads = _comingGuests.reduce((a, g) => a + (g.couple ? 2 : 1), 0);

// AA Lodge invoice (Maasai Mara) — entered manually from supplier statement
export const aaLodgeInvoice = {
  vendor: "AA Lodge Maasai Mara",
  contact: "Peter (AA Lodge)",
  total: 35002,
  paid: 12000,
  owed: 23002,
  nextPaymentPlanned: 5000,   // mid-May payment to Peter
  nextPaymentDue: "Mid-May 2026",
  status: "balance-due",
};

// Cost lines — per-person items scale with _heads (couples = 2)
const _costLow =
  16860 // Sarova Panafric (real invoice)
  + 14040 // Merica Hotel (real invoice)
  + 35002 // AA Lodge (real invoice)
  + 1800 // Transport flat
  + 45 * _heads   // Camp cookout (lunch, Day 6)
  + 100 * _heads  // Sheldrick Trust
  + 50 * _heads   // Giraffe Centre
  + 100 * _heads; // LOV community (Mara reserve fee already in AA invoice)
const _costHigh = _costLow;

export const finance = {
  collected: _collected,
  outstanding: _outstanding,
  totalRevenue: _totalRevenue,
  netProfitLow: _totalRevenue - _costHigh,
  netProfitHigh: _totalRevenue - _costLow,
  totalCostLow: _costLow,
  totalCostHigh: _costHigh,
  forfeitedRevenue: 500 + 500, // Robert + Kevion deposits kept
  pendingInvoices: [
    { vendor: "AA Lodge Maasai Mara", item: "Lodge balance (Peter)", expected: "Mid-May $5K · pre-departure remainder", lowUSD: 23002, highUSD: 23002, perGuest: false },
    { vendor: "Sarova Panafric", item: "Balance after 30% down", expected: "June 15, 2026", lowUSD: 11802, highUSD: 11802, perGuest: false },
    { vendor: "Merica Hotel", item: "Balance after 20% down", expected: "June 15, 2026", lowUSD: 11232, highUSD: 11232, perGuest: false },
  ],
};

// Vendor payment schedule (separate from guest collections)
export const vendorPayments = [
  { vendor: "Sarova Panafric", amount: 5058, type: "deposit", status: "paid", note: "30% down" },
  { vendor: "Merica Hotel", amount: 2808, type: "deposit", status: "paid", note: "20% down" },
  { vendor: "AA Lodge Maasai Mara", amount: 12000, type: "deposit", status: "paid", note: "Initial payment to Peter" },
  { vendor: "AA Lodge Maasai Mara", amount: 5000, type: "milestone", status: "scheduled", date: "Mid-May 2026", note: "Next planned payment to Peter" },
  { vendor: "Sarova Panafric", amount: 11802, type: "balance", status: "scheduled", date: "June 15, 2026", note: "Remaining 70%" },
  { vendor: "Merica Hotel", amount: 11232, type: "balance", status: "scheduled", date: "June 15, 2026", note: "Remaining 80%" },
  { vendor: "AA Lodge Maasai Mara", amount: 18002, type: "balance", status: "scheduled", date: "Pre-departure", note: "Final balance to Peter" },
];

// Ghost rooms — unsold inventory across the booked block
// 13 baseline + 2 freed by Robert / Kevion no-show = 15 open seats
export const ghostRooms = {
  total: 15,
  note: "15 rooms still on hold across Sarova / Merica / AA Lodge — includes 2 freed by Robert + Kevion no-show. Push to fill before June 15 vendor balances are due.",
  pricePerSeat: 4400,
  potentialRevenue: 15 * 4400,
  freedByNoShow: 2,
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
    invoicePaid: 5058,
    invoiceOwed: 11802,
    invoiceDates: "Aug 1, 2 & 9 · 2026",
    invoiceNumber: "Sarova proforma",
    downPct: 30,
    nextPaymentDue: "June 15, 2026",
    notes: "Full-tier guests → Single Deluxe @ $190/n · Disc-tier → Single Panafric @ $150/n · 30% down ($5,058) wired · balance due June 15.",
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
    invoicePaid: 2808,
    invoiceOwed: 11232,
    invoiceDates: "Aug 3 – 6 · 2026",
    invoiceNumber: "Merica quote (Sharon Rotich)",
    downPct: 20,
    nextPaymentDue: "June 15, 2026",
    notes: "Full-tier guests → Deluxe @ $114/n · Disc-tier → Superior @ $98/n · 20% down ($2,808) wired · balance due June 15.",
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
    invoiceDates: "Aug 7 – 8 · 2026",
    invoiceNumber: "AA Lodge proforma (revised, 29 NR + 9 R)",
    nextPaymentDue: "Mid-May 2026 · $5,000 to Peter",
    notes: "Full board · 9 single rooms ($250/n) · 16 double rooms ($400/n) · 1 free double · 2 family rooms ($625/n) · transport + park fees included. Layout per Peter — pending screenshot.",
    mapsUrl: "https://maps.google.com/?q=AA+Lodge+Maasai+Mara",
  },
];

// Transport — chenille = 28-pax coach for Nairobi/Nakuru block; Land Cruisers in Mara with Peter at Hidya Tour
export const transport = [
  { id: "t1",  day: "Day 1",  date: "2026-08-01", label: "Arrival",          type: "Airport pickup",  from: "JKIA",                 to: "Sarova Panafric",                 vehicle: "Small vans (4 pax each, multi-trip)", driver: "Hidya Tour fleet",               status: "confirmed" },
  { id: "t2",  day: "Day 2",  date: "2026-08-02", label: "City",             type: "City circuit",    from: "Panafric",             to: "Sheldrick + Giraffe + Street Kitchen", vehicle: "Chenille coach (28 pax)",       driver: "Hidya Tour",                     status: "confirmed" },
  { id: "t3",  day: "Day 3",  date: "2026-08-03", label: "Long Haul",        type: "Transit",         from: "Nairobi",              to: "Nakuru (Merica)",                 vehicle: "Chenille coach (28 pax)",            driver: "Hidya Tour",                     status: "confirmed" },
  { id: "t4",  day: "Day 4",  date: "2026-08-04", label: "LOV Community",    type: "Community",       from: "Merica",               to: "Giotto community · Nakuru",       vehicle: "Chenille coach (28 pax)",            driver: "Hidya Tour",                     status: "confirmed" },
  { id: "t5",  day: "Day 5",  date: "2026-08-05", label: "LOV Movement",     type: "Community",       from: "Merica",               to: "Solai · Ascend Education Ecosystem", vehicle: "Chenille coach (28 pax)",         driver: "Hidya Tour",                     status: "confirmed" },
  { id: "t6",  day: "Day 6",  date: "2026-08-06", label: "LOV Summer Camp",  type: "Community",       from: "Merica",               to: "Summer camp · cookout lunch",     vehicle: "Chenille coach (28 pax)",            driver: "Hidya Tour",                     status: "confirmed" },
  { id: "t7",  day: "Day 7",  date: "2026-08-07", label: "Long Haul",        type: "Transit",         from: "Nakuru",               to: "Maasai Mara (AA Lodge)",          vehicle: "4×4 Land Cruisers ×5",               driver: "Peter · Hidya Tour",             status: "confirmed" },
  { id: "t8",  day: "Day 8",  date: "2026-08-08", label: "Game Hunt",        type: "Game drive",      from: "AA Lodge",             to: "Mara reserve",                    vehicle: "4×4 Land Cruisers ×5",               driver: "Peter · Hidya Tour",             status: "confirmed" },
  { id: "t9",  day: "Day 9",  date: "2026-08-09", label: "Return to NBO",    type: "Transit",         from: "Maasai Mara",          to: "Sarova Panafric",                 vehicle: "4×4 Land Cruisers ×5",               driver: "Peter · Hidya Tour",             status: "confirmed" },
  { id: "t10", day: "Day 10", date: "2026-08-10", label: "Depart",           type: "Airport dropoff", from: "Panafric",             to: "JKIA",                            vehicle: "Small vans (4 pax each, multi-trip)", driver: "Hidya Tour fleet",               status: "confirmed" },
];

// Itinerary — themes from the J6A x LUV Movement deck
export const itinerary = [
  { day: 1,  date: "Aug 1",  title: "Arrivals · Nairobi",                 theme: "Welcome · Touchdown",                       summary: "JKIA pickups via small-van rotation, check in at Sarova Panafric, welcome dinner.",                                tags: ["arrival", "hotel"] },
  { day: 2,  date: "Aug 2",  title: "Nairobi City Day",                    theme: "Identity · Culture · Connection",          summary: "Sheldrick Wildlife Trust, Giraffe Centre, evening at Nairobi Street Kitchen.",                                  tags: ["experience"] },
  { day: 3,  date: "Aug 3",  title: "Long Haul · Nairobi → Nakuru",        theme: "Transition · Reflection · Intention",      summary: "Chenille coach to Merica Hotel · Great Rift Valley viewpoint stop.",                                            tags: ["transit"] },
  { day: 4,  date: "Aug 4",  title: "LOV Community · Giotto",              theme: "Service · Roots · Sisterhood",             summary: "Day with the Giotto community in Nakuru. Optional women's prison visit.",                                       tags: ["lov", "community"] },
  { day: 5,  date: "Aug 5",  title: "LOV Movement · Solai",                theme: "Education · Empowerment",                   summary: "Visit to the Ascend Education Ecosystem in Solai · livestock support + school programming.",                     tags: ["lov", "community"] },
  { day: 6,  date: "Aug 6",  title: "LOV Summer Camp · Cookout",           theme: "Joy · Harvest · Celebration",              summary: "Summer camp activations + cookout lunch ($45/pp).",                                                              tags: ["lov", "meal"] },
  { day: 7,  date: "Aug 7",  title: "Long Haul · Nakuru → Maasai Mara",    theme: "Wild · Vast · Becoming",                   summary: "4×4 Land Cruiser convoy with Peter (Hidya Tour) into the Mara · check in at AA Lodge.",                          tags: ["transit", "hotel"] },
  { day: 8,  date: "Aug 8",  title: "Game Hunt · Maasai Mara",             theme: "Migration · Power · Awe",                  summary: "Sunrise + sunset game drives across the Mara reserve.",                                                          tags: ["safari"] },
  { day: 9,  date: "Aug 9",  title: "Return to Nairobi",                    theme: "Integration · Closing Circle",             summary: "Drive back to Nairobi · final night at Sarova Panafric · closing dinner.",                                       tags: ["transit", "hotel"] },
  { day: 10, date: "Aug 10", title: "Departures",                            theme: "Re-entry · Carry It Home",                 summary: "Small-van JKIA dropoffs · trip wrap.",                                                                            tags: ["departure"] },
];

export const experiences = [
  { name: "Sheldrick Wildlife Trust",   costPerGuest: 100, day: 2, status: "tickets-pending" },
  { name: "Giraffe Centre",              costPerGuest: 50,  day: 2, status: "tickets-pending" },
  { name: "Nairobi Street Kitchen",      costPerGuest: 0,   day: 2, status: "venue-booked" },
  { name: "Giotto community visit",      costPerGuest: 50,  day: 4, status: "wired" },
  { name: "LOV Movement / Ascend (Solai)", costPerGuest: 100, day: 5, status: "wired" },
  { name: "Summer camp cookout (lunch)", costPerGuest: 45,  day: 6, status: "deposit-paid" },
  { name: "Maasai Mara reserve fee",     costPerGuest: 90,  day: 8, status: "included-AA-invoice" },
];

export const documents = [
  { guest: "Levi Richardson", passport: "valid", visa: "eTA approved", yellowFever: "yes", insurance: "yes" },
  { guest: "La Tijera + Andromeda", passport: "valid", visa: "eTA approved", yellowFever: "yes", insurance: "yes" },
  { guest: "Jamie Downs", passport: "valid", visa: "eTA approved", yellowFever: "yes", insurance: "yes" },
  { guest: "Babacar Ba", passport: "valid", visa: "eTA approved", yellowFever: "yes", insurance: "yes" },
  { guest: "Akil Williams", passport: "valid", visa: "eTA pending", yellowFever: "yes", insurance: "no" },
  { guest: "Carli McIntyre", passport: "valid", visa: "not started", yellowFever: "scheduled", insurance: "no" },
  { guest: "Indigo H", passport: "valid", visa: "not started", yellowFever: "yes", insurance: "no" },
  { guest: "Jonnie Mitchell", passport: "valid", visa: "eTA pending", yellowFever: "scheduled", insurance: "no" },
  { guest: "Royal Freeman", passport: "valid", visa: "not started", yellowFever: "yes", insurance: "no" },
];

export const contacts = [
  { role: "Trip lead", name: "Owen", phone: "+1 ...", email: "theoweneffect@gmail.com" },
  { role: "Team — Kuya", name: "Kuya", phone: "—", email: "" },
  { role: "Team — Blk Geo", name: "Blk Geo", phone: "—", email: "" },
  { role: "Ground — Hidya Tour (lead)", name: "Peter · Hidya Tour", phone: "+254 7XX XXX XXX", email: "peter@hidyatour.example" },
  { role: "AA Lodge (Mara)", name: "Peter · AA Lodge", phone: "+254 7XX XXX XXX", email: "info@aalodge.example" },
  { role: "Sarova Panafric", name: "Reservations", phone: "—", email: "reservations@sarovahotels.com" },
  { role: "Merica Hotel", name: "Sharon Rotich (Sales)", phone: "+254 726 398 641", email: "sales@merica.co.ke" },
  { role: "Sheldrick Trust", name: "Bookings", phone: "+254 20 230 1396", email: "bookings@sheldrickwildlifetrust.org" },
  { role: "LUV Movement", name: "Partnership lead", phone: "—", email: "—" },
  { role: "Embassy (US in Nairobi)", name: "ACS Unit", phone: "+254 20 363 6000", email: "" },
];

export const cities = [
  { name: "Nairobi", lat: -1.2921, lng: 36.8219, type: "basecamp" },
  { name: "Nakuru (Merica)", lat: -0.3031, lng: 36.0800, type: "hotel" },
  { name: "Solai", lat: -0.0833, lng: 36.2167, type: "community" },
  { name: "Maasai Mara", lat: -1.4061, lng: 35.0083, type: "park" },
];

// Production team — Black Kids Travel (BKT) + LOV Movement
// Source: KENYA PRODUCTION 4/1/2026 cost board + Owen 5/3 updates
// New sharing: Pobee+Kofi · Saint+Kuya · Brandon+Owen · Akil double w/ extra bed · Jordan + Mel solo (LOV)
// Flight estimates (round trip, economy): Ghana–NBO ~$900 · LAX–NBO ~$1,600 · Manila–NBO ~$1,400.
export const production = [
  { name: "Owen",          role: "Lead / Founder",          org: "BKT", room: "shared", roomWith: "Brandon (Geo)", panafric: 270, merica: 250, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: false, flightLow: 0,    flightHigh: 0,    flightOrigin: "TBD",          status: "confirmed" },
  { name: "Kofi",          role: "Director",                org: "BKT", room: "shared", roomWith: "Pobee",          panafric: 270, merica: 250, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: true,  flightLow: 750,  flightHigh: 1100, flightOrigin: "Ghana → NBO", status: "confirmed" },
  { name: "Pobee",         role: "Production / Benin",      org: "BKT", room: "shared", roomWith: "Kofi",           panafric: 270, merica: 250, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: true,  flightLow: 750,  flightHigh: 1100, flightOrigin: "Ghana → NBO", status: "confirmed", note: "Considering a +1" },
  { name: "Brandon (Geo)", role: "Logistics / Production",  org: "BKT", room: "shared", roomWith: "Owen",           panafric: 270, merica: 250, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: true,  flightLow: 0,    flightHigh: 0,    flightOrigin: "TBD",          status: "confirmed" },
  { name: "Saint",         role: "Production",              org: "BKT", room: "shared", roomWith: "Kuya",           panafric: 270, merica: 250, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: false, flightLow: 1400, flightHigh: 2000, flightOrigin: "LAX → NBO",   status: "confirmed" },
  { name: "Kuya",          role: "Production",              org: "BKT", room: "shared", roomWith: "Saint",          panafric: 270, merica: 250, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: false, flightLow: 1200, flightHigh: 1800, flightOrigin: "Manila → NBO", status: "confirmed" },
  { name: "Akil Wade",     role: "Tech / Creative",         org: "BKT", room: "double-ext",                          panafric: 450, merica: 392, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: false, flightLow: 0,    flightHigh: 0,    flightOrigin: "TBD",          status: "confirmed", note: "Double room w/ extra bed" },
  { name: "Jordan",        role: "LOV Movement",            org: "LOV", room: "solo",                                panafric: 450, merica: 392, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: false, flightLow: 0,    flightHigh: 0,    flightOrigin: "TBD",          status: "confirmed" },
  { name: "Mel",           role: "LOV Movement",            org: "LOV", room: "solo",                                panafric: 450, merica: 392, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: true,  flightLow: 0,    flightHigh: 0,    flightOrigin: "TBD",          status: "confirmed" },
  { name: "Melissa",       role: "Videographer",            org: "BKT", room: "potential",                           panafric: 450, merica: 392, aaLow: 950, aaHigh: 1150, transport: 80, meals: 38.46, expConfirmed: false, flightLow: 0,    flightHigh: 0,    flightOrigin: "TBD",          status: "potential" },
];

export const productionMeta = {
  org: "Black Kids Travel (BKT) + LOV Movement",
  confirmedCount: 9,
  potentialCount: 1,
  transportFlat: 800,        // $800 flat for the production crew block
  transportPerPerson: 89,    // 800 / 9 ≈ 89 (rounded)
  transportSavings: 549,     // vs guest-side $1,800/12 = $150 → 9 × $150 − $800 = $550 (rounded)
  experienceConfirmedCost: 150,
  expConfirmedNames: ["Kofi", "Pobee", "Brandon (Geo)", "Mel"],
  flightEstimates: {
    ghana: { low: 750,  high: 1100, note: "Accra ↔ Nairobi, round trip economy — confirm with travel agent." },
    lax:   { low: 1400, high: 2000, note: "LAX ↔ Nairobi, round trip economy — varies with booking window." },
    manila:{ low: 1200, high: 1800, note: "Manila ↔ Nairobi, round trip economy — usually 1-stop via Doha/Dubai." },
  },
};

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
  // Resolved follow-up list joined to live guest balances
  resolvedFollowUps: () =>
    followUps.map((f) => {
      const g = guests.find((x) => x.name === f.guest);
      return {
        ...f,
        paid: g?.paid ?? 0,
        owed: g?.owed ?? 0,
        tripPrice: g?.tripPrice ?? 0,
        tier: g?.tier ?? "—",
      };
    }),
};
