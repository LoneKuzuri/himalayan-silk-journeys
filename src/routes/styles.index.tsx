import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { landingMeta } from "@/components/Landing";
import { travelStyles } from "@/lib/landings";

export const Route = createFileRoute("/styles/")({
  head: () => landingMeta("Styles of Travel — Heli, Lodge, Culture, Safari & Wellness", "Heli treks, luxury lodge treks, cultural journeys, wildlife safaris and wellness retreats in Nepal — each delivered privately."),
  component: Styles,
});

function Styles() {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main className="mx-auto max-w-7xl px-6 py-20">
        <p className="font-serif text-3xl italic">Travel the way you like</p>
        <h1 className="mt-1 text-5xl md:text-7xl">Styles of Travel</h1>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {travelStyles.map((s) => (
            <Link key={s.slug} to="/styles/$slug" params={{ slug: s.slug }} className="group block overflow-hidden rounded-[2rem] bg-card shadow-sm">
              <img src={s.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
              <div className="p-7">
                <h2 className="text-3xl">{s.name}</h2>
                <p className="mt-2 line-clamp-2 text-muted-foreground">{s.definition}</p>
                <p className="mt-4 text-sm font-bold">Explore ↗</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
