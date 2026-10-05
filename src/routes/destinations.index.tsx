import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { landingMeta } from "@/components/Landing";
import { destinations } from "@/lib/landings";

export const Route = createFileRoute("/destinations/")({
  head: () => landingMeta("Destinations — Everest, Annapurna, Mustang & beyond", "Explore private luxury journeys across Everest, Annapurna, Mustang, Chitwan, Langtang and Nepal with Bhutan or Tibet."),
  component: Destinations,
});

function Destinations() {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main className="mx-auto max-w-7xl px-6 py-20">
        <p className="font-serif text-3xl italic">Where shall we go?</p>
        <h1 className="mt-1 text-5xl md:text-7xl">Destinations</h1>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link to="/circuits" className="rounded-full border border-charcoal px-5 py-2.5 text-sm font-bold">Browse & filter all circuits →</Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <Link key={d.slug} to="/destinations/$slug" params={{ slug: d.slug }} className="group relative block min-h-[380px] overflow-hidden rounded-[2rem] text-ivory">
              <img src={d.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal/90 to-transparent" />
              {d.bespoke && <span className="absolute left-5 top-5 rounded-full bg-ivory px-3 py-1 text-xs font-bold text-charcoal">Tailored on request</span>}
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h2 className="text-4xl">{d.name}</h2>
                <p className="mt-1 font-serif italic text-sun">{d.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
