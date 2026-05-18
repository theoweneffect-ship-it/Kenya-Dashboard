"use client";

import { useState, useEffect, useMemo } from "react";
import { Card, StatCard, Badge } from "@/components/Card";
import { teamMembers, followUps, prospects, computed } from "@/data/trip";
import { UserPlus, Trash2, Download, Upload, Search, Edit3, Save, X, Phone, Mail, AlertCircle, AlertTriangle, Sparkles, DollarSign } from "lucide-react";

const usd = (n) => "$" + Math.round(n).toLocaleString();

const LS_KEY = "kenya_leads_v1";

const SOURCES = ["Instagram", "Referral", "Website", "Event", "Tik Tok", "Twitter / X", "Word of mouth", "Other"];
const STATUSES = [
  { id: "new",        label: "New",        variant: "cyan"   },
  { id: "contacted",  label: "Contacted",  variant: "blue"   },
  { id: "hot",        label: "Hot",        variant: "amber"  },
  { id: "converted",  label: "Converted",  variant: "green"  },
  { id: "cold",       label: "Cold",       variant: "neutral"},
  { id: "lost",       label: "Lost",       variant: "red"    },
];
const STATUS_VARIANT = Object.fromEntries(STATUSES.map((s) => [s.id, s.variant]));

const todayISO = () => new Date().toISOString().slice(0, 10);
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

function useLocalLeads() {
  const [leads, setLeads] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(LS_KEY) : null;
      if (raw) setLeads(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(LS_KEY, JSON.stringify(leads));
    } catch (e) {
      // ignore
    }
  }, [leads, loaded]);

  return [leads, setLeads, loaded];
}

const emptyForm = () => ({
  name: "",
  email: "",
  phone: "",
  source: "Instagram",
  status: "new",
  assignedTo: "Owen",
  tier: "full",
  notes: "",
  lastContact: todayISO(),
});

export default function Leads() {
  const [leads, setLeads, loaded] = useLocalLeads();
  const [form, setForm] = useState(emptyForm());
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [importMsg, setImportMsg] = useState("");

  const reset = () => {
    setForm(emptyForm());
    setEditingId(null);
  };

  const submit = (e) => {
    e?.preventDefault?.();
    if (!form.name.trim()) return;
    if (editingId) {
      setLeads((ls) => ls.map((l) => (l.id === editingId ? { ...l, ...form } : l)));
    } else {
      setLeads((ls) => [{ id: uid(), createdAt: todayISO(), ...form }, ...ls]);
    }
    reset();
  };

  const startEdit = (l) => {
    setEditingId(l.id);
    setForm({
      name: l.name || "",
      email: l.email || "",
      phone: l.phone || "",
      source: l.source || "Instagram",
      status: l.status || "new",
      assignedTo: l.assignedTo || "Owen",
      tier: l.tier || "full",
      notes: l.notes || "",
      lastContact: l.lastContact || todayISO(),
    });
  };

  const remove = (id) => {
    if (typeof window !== "undefined" && !window.confirm("Delete this lead?")) return;
    setLeads((ls) => ls.filter((l) => l.id !== id));
    if (editingId === id) reset();
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(leads, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kenya-leads-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!Array.isArray(data)) throw new Error("Not an array");
        // merge by id (existing wins on conflict unless missing fields)
        setLeads((ls) => {
          const map = new Map(ls.map((l) => [l.id, l]));
          let added = 0;
          data.forEach((d) => {
            if (!d.id) d.id = uid();
            if (!map.has(d.id)) {
              map.set(d.id, d);
              added += 1;
            }
          });
          setImportMsg(`Imported ${added} new lead${added === 1 ? "" : "s"}.`);
          setTimeout(() => setImportMsg(""), 4000);
          return Array.from(map.values());
        });
      } catch (err) {
        setImportMsg("Import failed — file must be exported JSON.");
        setTimeout(() => setImportMsg(""), 4000);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (filter !== "all" && l.status !== filter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = [l.name, l.email, l.phone, l.notes, l.source, l.assignedTo].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [leads, filter, search]);

  const stats = useMemo(() => {
    const by = { total: leads.length };
    STATUSES.forEach((s) => { by[s.id] = leads.filter((l) => l.status === s.id).length; });
    return by;
  }, [leads]);

  return (
    <div className="space-y-6">
      {/* Sync notice */}
      <Card>
        <div className="flex items-start gap-3 text-xs text-text-secondary leading-relaxed">
          <AlertCircle size={14} className="text-accent-cyan shrink-0 mt-0.5" />
          <div>
            <span className="text-text-primary font-medium">Storage:</span> leads are saved in this browser only.
            For shared team access, hit <span className="text-accent-cyan">Export</span> after each session and re-import on the other device — or wire this to Airtable / Supabase / Google Sheets when you're ready and the whole team will sync live.
          </div>
        </div>
      </Card>

      {/* SYSTEM: Outstanding payment follow-ups (from trip.js, always live) */}
      <Card
        title="Outstanding payment follow-ups"
        subtitle="Pulled live from the guest roster — chase these before June 15 vendor balances."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {computed.resolvedFollowUps().map((f) => {
            const pct = f.tripPrice ? Math.round((f.paid / f.tripPrice) * 100) : 0;
            return (
              <div
                key={f.guest}
                className="rounded-lg border border-accent-amber/30 bg-accent-amber/5 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <AlertTriangle size={13} className="text-accent-amber" />
                      <div className="font-medium text-sm">{f.guest}</div>
                      <Badge variant="amber">{f.needs}</Badge>
                    </div>
                    <div className="mt-1 text-[11px] text-text-secondary">
                      Owner · <span className="text-text-primary">{f.owner}</span>
                      <span className="text-text-muted"> · </span>
                      Tier · <span className="capitalize text-text-primary">{f.tier}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="mono-tab text-sm text-accent-red">{usd(f.owed)}</div>
                    <div className="text-[10px] text-text-muted">owed</div>
                  </div>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-bg overflow-hidden">
                  <div
                    className="h-full bg-accent-amber/70"
                    style={{ width: pct + "%" }}
                  />
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] text-text-muted mono-tab">
                  <span>{usd(f.paid)} paid</span>
                  <span>{usd(f.tripPrice)} total · {pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* SYSTEM: Active prospects in conversation */}
      <Card
        title="Active prospects in conversation"
        subtitle="Not yet booked — owners following up."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {prospects.map((p) => (
            <div
              key={p.name}
              className="rounded-lg border border-accent-cyan/30 bg-accent-cyan/5 p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles size={13} className="text-accent-cyan" />
                    <div className="font-medium text-sm">{p.name}</div>
                    <Badge variant="cyan">{p.status}</Badge>
                  </div>
                  <div className="mt-1 text-[11px] text-text-secondary">
                    {p.relationship && <>Relationship · <span className="text-text-primary">{p.relationship}</span><span className="text-text-muted"> · </span></>}
                    Owner · <span className="text-text-primary">{p.owner}</span>
                    <span className="text-text-muted"> · </span>
                    Tier · <span className="capitalize text-text-primary">{p.tier}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="mono-tab text-sm text-accent-cyan">
                    {p.estPrice
                      ? usd(p.estPrice)
                      : `${usd(p.estPriceLow)}–${usd(p.estPriceHigh)}`}
                  </div>
                  <div className="text-[10px] text-text-muted">est. price</div>
                </div>
              </div>
              {p.note && (
                <div className="mt-2 text-[11px] text-text-secondary leading-relaxed">{p.note}</div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Top stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        <StatCard label="Total leads" value={stats.total} accent="cyan" icon={UserPlus} />
        <StatCard label="New" value={stats.new || 0} accent="cyan" />
        <StatCard label="Contacted" value={stats.contacted || 0} accent="blue" />
        <StatCard label="Hot" value={stats.hot || 0} accent="amber" />
        <StatCard label="Converted" value={stats.converted || 0} accent="green" />
        <StatCard label="Lost / cold" value={(stats.lost || 0) + (stats.cold || 0)} accent="red" />
      </div>

      {/* Add / edit form */}
      <Card title={editingId ? "Edit lead" : "Add a lead"}>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <Field className="md:col-span-3" label="Name *">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Jane Doe"
              className={inputCls}
            />
          </Field>
          <Field className="md:col-span-3" label="Email">
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="jane@email.com"
              className={inputCls}
            />
          </Field>
          <Field className="md:col-span-2" label="Phone">
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+1 ..."
              className={inputCls}
            />
          </Field>
          <Field className="md:col-span-2" label="Source">
            <select
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
              className={inputCls}
            >
              {SOURCES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field className="md:col-span-2" label="Status">
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className={inputCls}
            >
              {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </Field>

          <Field className="md:col-span-3" label="Assigned to">
            <select
              value={form.assignedTo}
              onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
              className={inputCls}
            >
              {teamMembers.map((m) => <option key={m}>{m}</option>)}
              <option>Unassigned</option>
            </select>
          </Field>
          <Field className="md:col-span-2" label="Tier interest">
            <select
              value={form.tier}
              onChange={(e) => setForm({ ...form, tier: e.target.value })}
              className={inputCls}
            >
              <option value="full">Full ($4,400)</option>
              <option value="disc">Discounted</option>
              <option value="couple">Couple</option>
              <option value="undecided">Undecided</option>
            </select>
          </Field>
          <Field className="md:col-span-2" label="Last contact">
            <input
              type="date"
              value={form.lastContact}
              onChange={(e) => setForm({ ...form, lastContact: e.target.value })}
              className={inputCls}
            />
          </Field>
          <Field className="md:col-span-5" label="Notes">
            <input
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Said she'd confirm by Friday · already paid $500 · ..."
              className={inputCls}
            />
          </Field>

          <div className="md:col-span-12 flex items-center gap-2 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan text-xs font-medium hover:bg-accent-cyan/25"
            >
              {editingId ? <><Save size={13} /> Save changes</> : <><UserPlus size={13} /> Add lead</>}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-text-secondary text-xs hover:bg-bg-hover"
              >
                <X size={13} /> Cancel
              </button>
            )}
            <div className="flex-1" />
            <button
              type="button"
              onClick={exportJSON}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-text-secondary text-xs hover:bg-bg-hover"
              disabled={!leads.length}
            >
              <Download size={13} /> Export JSON
            </button>
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-text-secondary text-xs hover:bg-bg-hover cursor-pointer">
              <Upload size={13} /> Import JSON
              <input type="file" accept="application/json" className="hidden" onChange={importJSON} />
            </label>
          </div>
          {importMsg && (
            <div className="md:col-span-12 text-[11px] text-accent-cyan">{importMsg}</div>
          )}
        </form>
      </Card>

      {/* Filter bar */}
      <Card>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilter("all")}
            className={chipCls(filter === "all")}
          >
            All ({stats.total})
          </button>
          {STATUSES.map((s) => (
            <button
              key={s.id}
              onClick={() => setFilter(s.id)}
              className={chipCls(filter === s.id)}
            >
              {s.label} ({stats[s.id] || 0})
            </button>
          ))}
          <div className="flex-1" />
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads..."
              className={inputCls + " pl-7 w-56"}
            />
          </div>
        </div>
      </Card>

      {/* Leads table */}
      <Card title={`Leads · ${filtered.length} shown`}>
        {!loaded ? (
          <div className="text-text-muted text-sm py-8 text-center">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-text-muted text-sm py-12 text-center">
            {leads.length === 0 ? "No leads yet — add your first one above." : "No leads match this filter."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-text-secondary text-[11px] uppercase tracking-wider border-b border-border">
                  <th className="text-left py-2 px-2 font-medium">Name</th>
                  <th className="text-left py-2 px-2 font-medium">Contact</th>
                  <th className="text-left py-2 px-2 font-medium">Source</th>
                  <th className="text-left py-2 px-2 font-medium">Tier</th>
                  <th className="text-left py-2 px-2 font-medium">Owner</th>
                  <th className="text-left py-2 px-2 font-medium">Status</th>
                  <th className="text-left py-2 px-2 font-medium">Last contact</th>
                  <th className="text-left py-2 px-2 font-medium">Notes</th>
                  <th className="text-right py-2 px-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr key={l.id} className="border-b border-border/50 hover:bg-bg-hover">
                    <td className="py-2.5 px-2 font-medium">{l.name}</td>
                    <td className="py-2.5 px-2 text-text-secondary">
                      {l.email && (
                        <a href={`mailto:${l.email}`} className="inline-flex items-center gap-1 hover:text-accent-cyan">
                          <Mail size={11} /> {l.email}
                        </a>
                      )}
                      {l.email && l.phone && <span className="text-text-muted"> · </span>}
                      {l.phone && (
                        <a href={`tel:${l.phone}`} className="inline-flex items-center gap-1 hover:text-accent-cyan">
                          <Phone size={11} /> {l.phone}
                        </a>
                      )}
                    </td>
                    <td className="py-2.5 px-2 text-text-secondary text-xs">{l.source}</td>
                    <td className="py-2.5 px-2 text-text-secondary text-xs capitalize">{l.tier}</td>
                    <td className="py-2.5 px-2 text-text-secondary text-xs">{l.assignedTo}</td>
                    <td className="py-2.5 px-2">
                      <Badge variant={STATUS_VARIANT[l.status] || "neutral"}>
                        {STATUSES.find((s) => s.id === l.status)?.label || l.status}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-2 text-text-secondary mono-tab text-xs">{l.lastContact}</td>
                    <td className="py-2.5 px-2 text-text-secondary text-xs max-w-[260px] truncate" title={l.notes}>
                      {l.notes || <span className="text-text-muted">—</span>}
                    </td>
                    <td className="py-2.5 px-2 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => startEdit(l)}
                          className="p-1.5 rounded hover:bg-bg-hover text-text-secondary hover:text-accent-cyan"
                          title="Edit"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={() => remove(l.id)}
                          className="p-1.5 rounded hover:bg-bg-hover text-text-secondary hover:text-accent-red"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

const inputCls =
  "w-full bg-bg border border-border rounded-md px-2.5 py-1.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cyan/60 focus:ring-1 focus:ring-accent-cyan/30";

const chipCls = (active) =>
  "px-3 py-1 rounded-full text-xs border transition-colors " +
  (active
    ? "bg-accent-cyan/15 border-accent-cyan/40 text-accent-cyan"
    : "border-border text-text-secondary hover:bg-bg-hover hover:text-text-primary");

function Field({ label, children, className = "" }) {
  return (
    <label className={"flex flex-col gap-1 " + className}>
      <span className="text-[10px] uppercase tracking-widest text-text-secondary font-medium">{label}</span>
      {children}
    </label>
  );
}
