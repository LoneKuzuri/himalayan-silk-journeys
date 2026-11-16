import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { journeys, STYLES, MONTHS } from "@/lib/journeys";
import { useCurrency } from "@/lib/currency";

export const Route = createFileRoute("/circuits")({
  head: () => ({
    meta: [
      { title: "Circuits — Private Luxury Journeys in Nepal | Himavat Journeys" },
      { name: "description", content: "Browse private Himalayan circuits by destination, duration, travel style and month." },
      { property: "og:title", content: "Circuits — Himavat Journeys" },
      { property: "og:description", content: "Browse private Himalayan circuits by destination, duration, travel style and month." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  validateSearch: (s: Record<string, unknown>): { destination?: string | undefined; duration?: string | undefined; month?: string | undefined } => ({
    destination: typeof s["destination"] === "string" ? s["destination"] : undefined,
    duration: typeof s["duration"] === "string" ? s["duration"] : undefined,
    month: typeof s["month"] === "string" ? s["month"] : undefined,
  }),
  component: Circuits,
});

const DESTS = ["Everest", "Annapurna", "Mustang", "Chitwan", "Kathmandu"];
const DURS = [["Up to 6 days", 0, 6], ["7–10 days", 7, 10]] as const;

function Chip({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} aria-pressed={on} className={`border px-4 py-2 text-[11px] uppercase tracking-[0.15em] transition-colors ${on ? "border-brass bg-brass text-ivory" : "border-border text-foreground/70 hover:border-brass"}`}>{label}</button>
  );
}

function Circuits() {
  const { format } = useCurrency();
  const sp = Route.useSearch();
  const [dest, setDest] = useState<string | null>(sp.destination && DESTS.includes(sp.destination) ? sp.destination : null);
  const [dur, setDur] = useState<string | null>(DURS.some((d) => d[0] === sp.duration) ? sp.duration! : null);
  const [style, setStyle] = useState<string | null>(null);
  const [month, setMonth] = useState<string | null>(sp.month && (MONTHS as readonly string[]).includes(sp.month) ? sp.month : null);

  const list = useMemo(() => journeys.filter((j) => {
    if (dest && j.region !== dest) return false;
    if (style && !j.styles.includes(style)) return false;
    if (month && !j.months.includes(month)) return false;
    if (dur) { const d = DURS.find((x) => x[0] === dur)!; if (j.minDays > d[2] || j.maxDays < d[1]) return false; }
    return true;
  }), [dest, dur, style, month]);

  const rows: [string, readonly string[], string | null, (v: string | null) => void][] = [
    ["Destination", DESTS, dest, setDest],
    ["Duration", DURS.map((d) => d[0]), dur, setDur],
    ["Travel style", STYLES, style, setStyle],
    ["Month", MONTHS, month, setMonth],
  ];

  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <header className="mx-auto max-w-7xl px-6 pb-10 pt-20">
        <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Circuits</p>
        <h1 className="mt-4 text-5xl md:text-7xl">Every journey, privately yours</h1>
      </header>
      <div aria-label="Filter circuits" role="region" className="mx-auto max-w-7xl space-y-5 border-y border-brass/40 px-6 py-8">
        {rows.map(([label, opts, val, set]) => (
          <div key={label} role="group" aria-labelledby={`f-${label}`} className="flex flex-col gap-3 md:flex-row md:items-center">
            <p id={`f-${label}`} className="w-32 shrink-0 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</p>
            <div className="flex flex-wrap gap-2">
              <Chip on={val === null} onClick={() => set(null)} label="All" />
              {opts.map((o) => <Chip key={o} on={val === o} onClick={() => set(val === o ? null : o)} label={o} />)}
            </div>
          </div>
        ))}
      </div>
      <main className="mx-auto max-w-7xl px-6 py-16">
        <p className="mb-8 text-sm text-muted-foreground" role="status" aria-live="polite">{list.length} {list.length === 1 ? "journey" : "journeys"}</p>
        {list.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-3xl">No circuit matches every filter.</p>
            <Link to="/design-your-journey" className="mt-6 inline-block border-b border-brass pb-1 text-[11px] uppercase tracking-[0.25em] text-brass">Let us design one for you</Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {list.map((j) => (
              <Link key={j.slug} to="/journeys/$slug" params={{ slug: j.slug }} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={j.image} alt={j.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                  <div className="absolute left-4 top-4 flex gap-2">
                    <span className="bg-charcoal/50 px-3 py-1 text-sm text-ivory backdrop-blur rounded-full font-semibold">{j.grade}</span>
                    {j.heli && <span className="bg-brass px-3 py-1 text-sm text-ivory rounded-full font-semibold">Heli Included</span>}
                  </div>
                </div>
                <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-brass">{j.region} · {j.styles.join(" · ")}</p>
                <h2 className="mt-2 text-2xl leading-tight">{j.title}</h2>
                <div className="mt-3 flex justify-between border-t border-border pt-3 text-sm text-muted-foreground">
                  <span>{j.days} · Max {j.altitude}</span>
                  <span className="font-serif text-lg text-foreground">From {format(j.fromUsd)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
