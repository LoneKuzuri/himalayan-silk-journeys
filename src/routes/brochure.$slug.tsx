import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { journeys } from "@/lib/journeys";
import { getTour } from "@/lib/tours";
import { SITE } from "@/lib/site-config";
import { useCurrency } from "@/lib/currency";

export const Route = createFileRoute("/brochure/$slug")({
  loader: ({ params }) => {
    const j = journeys.find((x) => x.slug === params.slug);
    const tour = getTour(params.slug);
    if (!j || !tour) throw notFound();
    return { j, tour };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `Brochure — ${loaderData?.j.title ?? "Journey"} | Himavat Journeys` },
      { name: "description", content: `Printable summary of ${loaderData?.j.title ?? "this journey"}: itinerary, inclusions and price.` },
      { property: "og:title", content: `${loaderData?.j.title ?? "Journey"} — Brochure` },
      { property: "og:description", content: "Printable itinerary, inclusions and price." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Brochure,
});

function Brochure() {
  const { j, tour } = Route.useLoaderData();
  const { format, currency } = useCurrency();
  useEffect(() => {
    const t = setTimeout(() => window.print(), 600);
    return () => clearTimeout(t);
  }, [currency]);

  return (
    <main className="mx-auto max-w-3xl bg-background px-10 py-12 text-foreground print:p-0">
      <div className="mb-8 flex justify-end gap-3 print:hidden">
        <button onClick={() => window.print()} className="bg-charcoal px-5 py-2.5 text-sm text-ivory rounded-full font-semibold">Save as PDF / Print</button>
      </div>
      <header className="border-b border-brass pb-6">
        <p className="font-serif text-xl tracking-[0.18em]">HIMAVAT JOURNEYS</p>
        <h1 className="mt-6 text-4xl leading-tight">{j.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{j.line}</p>
        <div className="mt-6 grid grid-cols-4 gap-4 text-sm">
          {[["Duration", tour.duration], ["Max altitude", tour.maxAltitude], ["Group", "Private"], ["From", `${format(j.fromUsd)} pp`]].map(([k, v]) => (
            <div key={k}><p className="text-[9px] uppercase tracking-[0.25em] text-brass">{k}</p><p className="font-serif text-lg">{v}</p></div>
          ))}
        </div>
      </header>

      <section className="mt-8">
        <h2 className="text-2xl">Itinerary</h2>
        <table className="mt-4 w-full text-left text-[12px]">
          <thead className="border-b border-border text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            <tr><th className="py-2">Day</th><th>Route</th><th>Overnight</th><th className="text-right">Elev.</th></tr>
          </thead>
          <tbody>
            {tour.days.map((d) => (
              <tr key={d.day} className="break-inside-avoid border-b border-border align-top">
                <td className="py-2 pr-3">{d.day}</td>
                <td className="pr-3">{d.title}{d.acclimatization && <span className="ml-2 text-brass">· Acclimatization</span>}</td>
                <td className="pr-3 text-muted-foreground">{d.lodge}</td>
                <td className="text-right">{d.elevation.toLocaleString()} m</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-8 grid grid-cols-2 gap-8 text-[12px] break-inside-avoid">
        <div><h2 className="text-2xl">Included</h2><ul className="mt-3 space-y-1.5">{tour.included.map((i) => <li key={i}>✓ {i}</li>)}</ul></div>
        <div><h2 className="text-2xl">Not included</h2><ul className="mt-3 space-y-1.5 text-muted-foreground">{tour.excluded.map((i) => <li key={i}>— {i}</li>)}</ul></div>
      </section>

      <footer className="mt-10 border-t border-brass pt-4 text-[11px] text-muted-foreground">
        Prices shown in {currency}, converted from USD at a fixed indicative rate. Final quotation in USD. · {SITE.email} · WhatsApp {SITE.whatsappDisplay}
      </footer>
    </main>
  );
}
