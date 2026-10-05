import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { LandingHero, SectionHead, JourneyCard, DesignCta } from "@/components/Landing";
import { travelStyles } from "@/lib/landings";
import { journeys } from "@/lib/journeys";

export const Route = createFileRoute("/styles/$slug")({
  loader: ({ params }) => {
    const s = travelStyles.find((x) => x.slug === params.slug);
    if (!s) throw notFound();
    return { slug: s.slug };
  },
  head: ({ loaderData }) => {
    const s = travelStyles.find((x) => x.slug === loaderData?.slug);
    if (!s) return { meta: [{ title: "Style not found | Himavat Journeys" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${s.name} in Nepal — Styles of Travel | Himavat Journeys` },
        { name: "description", content: s.definition.slice(0, 155) },
        { property: "og:title", content: `${s.name} — Himavat Journeys` },
        { property: "og:description", content: s.definition.slice(0, 155) },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: StyleNotFound,
  component: StylePage,
});

function StyleNotFound() {
  return (
    <div className="min-h-screen bg-ivory"><SiteNav />
      <div className="px-6 py-32 text-center"><h1 className="text-5xl">Style not found</h1>
        <Link to="/styles" className="mt-6 inline-block rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-ivory">All styles of travel</Link></div>
    </div>
  );
}

function StylePage() {
  const { slug } = Route.useLoaderData();
  const s = travelStyles.find((x) => x.slug === slug)!;
  const list = journeys.filter((j) => j.styles.includes(s.match)).slice(0, 4);
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main>
        <LandingHero eyebrow="Styles of Travel" title={s.name} tagline="The Himavat way" image={s.image} />
        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">What it means</p>
          <p className="mt-5 font-serif text-3xl leading-snug md:text-4xl">{s.definition}</p>
        </section>
        <section className="bg-sand px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHead eyebrow="Why ours is different" title="Our standards" />
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {s.points.map(([t, d], i) => (
                <li key={t} className="rounded-[2rem] bg-ivory p-8">
                  <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal font-serif text-lg text-ivory">{i + 1}</span>
                  <h3 className="mt-5 text-2xl">{t}</h3>
                  <p className="mt-2 text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-20">
          <SectionHead eyebrow="Matching circuits" title={`${s.name} journeys`} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((j) => <JourneyCard key={j.slug} j={j} />)}</div>
          <div className="mt-14"><DesignCta title="Prefer something of your own?" text="Every journey can be reshaped — or composed from nothing — around your party." /></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
