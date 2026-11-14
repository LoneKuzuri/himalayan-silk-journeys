import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Fragment, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useServerFn } from "@tanstack/react-start";
import { generateWeeklySummary } from "@/lib/weekly-summary.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Lead CRM — Himavat Journeys" },
      { name: "description", content: "Internal lead management for Himavat Journeys." },
      { property: "og:title", content: "Lead CRM — Himavat Journeys" },
      { property: "og:description", content: "Internal lead management for Himavat Journeys." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

const STATUSES = ["new", "contacted", "quoted", "booked", "closed"] as const;
type Status = (typeof STATUSES)[number];
type TableName = "tour_inquiries" | "bespoke_trip_requests" | "contact_messages";
type Lead = Record<string, unknown> & {
  id: string;
  name: string;
  email: string;
  status: string;
  internal_notes: string | null;
  created_at: string;
};

const TABS: { key: TableName; label: string; summary: (l: Lead) => string }[] = [
  { key: "tour_inquiries", label: "Tour Inquiries", summary: (l) => `${l["tour_slug"]} · ${l["party_size"]} guests` },
  { key: "bespoke_trip_requests", label: "Bespoke Requests", summary: (l) => `${((l["travel_styles"] as string[]) ?? []).join(", ") || "—"} · ${l["travel_month"] ?? "any month"}` },
  { key: "contact_messages", label: "Contact Messages", summary: (l) => (l["subject"] as string) || String(l["message"]).slice(0, 60) },
];

const SKIP = new Set(["id", "status", "internal_notes", "updated_at"]);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function useLeads(table: TableName, enabled: boolean) {
  return useQuery({
    queryKey: ["admin", table],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as unknown as Lead[];
    },
  });
}

function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const admin = useQuery({
    queryKey: ["admin", "role"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return false;
      const { data, error } = await supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
      if (error) throw error;
      return !!data;
    },
  });
  const ok = admin.data === true;
  const tour = useLeads("tour_inquiries", ok);
  const bespoke = useLeads("bespoke_trip_requests", ok);
  const contact = useLeads("contact_messages", ok);
  const byTable = { tour_inquiries: tour, bespoke_trip_requests: bespoke, contact_messages: contact };

  const [tab, setTab] = useState<TableName>("tour_inquiries");
  const [status, setStatus] = useState<"all" | Status>("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const all = [...(tour.data ?? []), ...(bespoke.data ?? []), ...(contact.data ?? [])];
  const weekAgo = Date.now() - 7 * 864e5;
  const stats = [
    ["New inquiries (7 days)", all.filter((l) => new Date(l.created_at).getTime() >= weekAgo).length],
    ["Open leads", all.filter((l) => l.status !== "booked" && l.status !== "closed").length],
    ["Bespoke requests", bespoke.data?.length ?? 0],
    ["Quotes pending", all.filter((l) => l.status === "quoted").length],
  ] as const;

  const current = byTable[tab];
  const rows = useMemo(() => {
    return (current.data ?? []).filter((l) => {
      if (status !== "all" && l.status !== status) return false;
      const d = l.created_at.slice(0, 10);
      if (from && d < from) return false;
      if (to && d > to) return false;
      return true;
    });
  }, [current.data, status, from, to]);

  if (admin.isLoading) return <p className="p-8 text-sm">Loading…</p>;
  if (!ok)
    return (
      <main className="p-8 text-sm">
        <p>This account doesn't have admin access.</p>
        <button onClick={signOut} className="mt-4 underline">Sign out</button>
      </main>
    );

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 font-sans text-sm sm:p-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Lead CRM</h1>
        <button onClick={signOut} className="rounded border px-3 py-1.5">Sign out</button>
      </header>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map(([label, n]) => (
          <div key={label} className="rounded-lg border bg-card p-4">
            <div className="text-muted-foreground">{label}</div>
            <div className="mt-1 text-2xl font-semibold">{n}</div>
          </div>
        ))}
      </section>

      <WeeklySummary />

      <nav role="tablist" className="flex flex-wrap gap-1 border-b">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`-mb-px border-b-2 px-3 py-2 ${tab === t.key ? "border-primary font-semibold" : "border-transparent text-muted-foreground"}`}
          >
            {t.label} ({byTable[t.key].data?.length ?? 0})
          </button>
        ))}
      </nav>

      <div className="flex flex-wrap items-end gap-3">
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value as "all" | Status)} className="ml-2 rounded border bg-background px-2 py-1">
            <option value="all">All</option>
            {STATUSES.map((s) => <option key={s} value={s}>{cap(s)}</option>)}
          </select>
        </label>
        <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="ml-1 rounded border bg-background px-2 py-1" /></label>
        <label>To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="ml-1 rounded border bg-background px-2 py-1" /></label>
        {(status !== "all" || from || to) && (
          <button onClick={() => { setStatus("all"); setFrom(""); setTo(""); }} className="underline">Clear</button>
        )}
      </div>

      {current.isLoading ? (
        <div className="space-y-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 animate-pulse rounded bg-muted" />)}</div>
      ) : current.error ? (
        <p className="text-destructive">Couldn't load leads: {(current.error as Error).message}</p>
      ) : (
        <LeadTable table={tab} rows={rows} summary={TABS.find((t) => t.key === tab)!.summary} />
      )}
    </main>
  );
}

function LeadTable({ table, rows, summary }: { table: TableName; rows: Lead[]; summary: (l: Lead) => string }) {
  const [open, setOpen] = useState<string | null>(null);
  if (!rows.length) return <p className="text-muted-foreground">No leads match these filters.</p>;
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-left">
        <thead className="bg-muted/50">
          <tr>
            <th className="p-2">Received</th><th className="p-2">Name</th><th className="p-2">Email</th>
            <th className="p-2">Summary</th><th className="p-2">Status</th><th className="p-2" />
          </tr>
        </thead>
        <tbody>
          {rows.map((l) => (
            <Fragment key={l.id}>
              <tr className="border-t">
                <td className="whitespace-nowrap p-2">{new Date(l.created_at).toLocaleString()}</td>
                <td className="p-2 font-medium">{l.name}</td>
                <td className="p-2">{l.email}</td>
                <td className="max-w-xs truncate p-2 text-muted-foreground">{summary(l)}</td>
                <td className="p-2"><StatusSelect table={table} lead={l} /></td>
                <td className="p-2">
                  <button aria-expanded={open === l.id} onClick={() => setOpen(open === l.id ? null : l.id)} className="underline">
                    {open === l.id ? "Hide" : "Details"}
                  </button>
                </td>
              </tr>
              {open === l.id && (
                <tr className="border-t bg-muted/20">
                  <td colSpan={6} className="p-4"><LeadDetails table={table} lead={l} /></td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function useUpdateLead(table: TableName) {
  const qc = useQueryClient();
  return async (id: string, patch: { status?: string; internal_notes?: string }) => {
    const { error } = await supabase.from(table).update({ ...patch, updated_at: new Date().toISOString() }).eq("id", id);
    if (error) throw error;
    await qc.invalidateQueries({ queryKey: ["admin", table] });
  };
}

function StatusSelect({ table, lead }: { table: TableName; lead: Lead }) {
  const update = useUpdateLead(table);
  const [saving, setSaving] = useState(false);
  return (
    <select
      aria-label={`Status for ${lead.name}`}
      value={lead.status}
      disabled={saving}
      onChange={async (e) => {
        setSaving(true);
        try { await update(lead.id, { status: e.target.value }); } catch (err) { alert((err as Error).message); }
        setSaving(false);
      }}
      className="rounded border bg-background px-2 py-1"
    >
      {STATUSES.map((s) => <option key={s} value={s}>{cap(s)}</option>)}
    </select>
  );
}

function LeadDetails({ table, lead }: { table: TableName; lead: Lead }) {
  const update = useUpdateLead(table);
  const [notes, setNotes] = useState(lead.internal_notes ?? "");
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1">
        {Object.entries(lead).filter(([k]) => !SKIP.has(k)).map(([k, v]) => (
          <Fragment key={k}>
            <dt className="text-muted-foreground">{cap(k.replace(/_/g, " "))}</dt>
            <dd className="whitespace-pre-wrap break-words">
              {Array.isArray(v) ? v.join(", ") || "—" : typeof v === "boolean" ? (v ? "Yes" : "No") : v == null || v === "" ? "—" : String(v)}
            </dd>
          </Fragment>
        ))}
      </dl>
      <div>
        <label className="block font-medium" htmlFor={`notes-${lead.id}`}>Internal notes</label>
        <textarea id={`notes-${lead.id}`} rows={6} value={notes} onChange={(e) => { setNotes(e.target.value); setState("idle"); }} className="mt-1 w-full rounded border bg-background p-2" />
        <button
          disabled={state === "saving"}
          onClick={async () => {
            setState("saving");
            try { await update(lead.id, { internal_notes: notes }); setState("saved"); } catch (err) { alert((err as Error).message); setState("idle"); }
          }}
          className="mt-2 rounded bg-primary px-3 py-1.5 text-primary-foreground disabled:opacity-50"
        >
          {state === "saving" ? "Saving…" : "Save notes"}
        </button>
        {state === "saved" && <span role="status" className="ml-2 text-muted-foreground">Saved</span>}
      </div>
    </div>
  );
}

function WeeklySummary() {
  const run = useServerFn(generateWeeklySummary);
  const [state, setState] = useState<{ loading: boolean; error?: string | undefined; summary?: string | undefined; at?: string | undefined }>({ loading: false });
  return (
    <section className="rounded-lg border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">AI weekly summary</h2>
        <button
          disabled={state.loading}
          onClick={async () => {
            setState((s) => ({ ...s, loading: true, error: undefined }));
            try {
              const r = await run();
              setState({ loading: false, summary: r.summary, at: r.generatedAt });
            } catch (e) {
              setState((s) => ({ ...s, loading: false, error: (e as Error).message }));
            }
          }}
          className="rounded bg-primary px-3 py-1.5 text-primary-foreground disabled:opacity-50"
        >
          {state.loading ? "Generating…" : state.summary ? "Regenerate" : "Generate summary"}
        </button>
      </div>
      <p className="mt-1 text-muted-foreground">Requested journeys and travel dates from the last 7 days of inquiries.</p>
      {state.error && <p role="alert" className="mt-3 text-destructive">{state.error}</p>}
      {state.summary && (
        <div className="mt-3">
          <p className="whitespace-pre-wrap leading-relaxed">{state.summary.replace(/\*\*|^#+\s*/gm, "")}</p>
          {state.at && <p className="mt-2 text-xs text-muted-foreground">Generated {new Date(state.at).toLocaleString()}</p>}
        </div>
      )}
    </section>
  );
}
