import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { LandingHero, SectionHead, JourneyCard, DesignCta } from "@/components/Landing";
import { destinations } from "@/lib/landings";
import { journeys, MONTHS } from "@/lib/journeys";

export const Route = createFileRoute("/destinations/$slug")({
  loader: ({ params }) => {
    const d = destinations.find((x) => x.slug === params.slug);
    if (!d) throw notFound();
    return { slug: d.slug };
  },
  head: ({ loaderData }) => {
    const d = destinations.find((x) => x.slug === loaderData?.slug);
    if (!d) return { meta: [{ title: "Destination not found | Himavat Journeys" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${d.name} — Private Luxury Journeys | Himavat Journeys` },
        { name: "description", content: d.intro.slice(0, 155) },
        { property: "og:title", content: `${d.name} — ${d.tagline}` },
        { property: "og:description", content: d.intro.slice(0, 155) },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: DestNotFound,
  component: DestinationPage,
});

function DestNotFound() {
  return (
    <div className="min-h-screen bg-ivory"><SiteNav />
      <div className="px-6 py-32 text-center"><h1 className="text-5xl">Destination not found</h1>
        <Link to="/destinations" className="mt-6 inline-block rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-ivory">All destinations</Link></div>
    </div>
  );
}

function DestinationPage() {
  const { slug } = Route.useLoaderData();
  const d = destinations.find((x) => x.slug === slug)!;
  const circuits = d.region ? journeys.filter((j) => j.region === d.region) : [];
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main>
        <LandingHero eyebrow={`Destinations · ${d.bespoke ? "Tailored on request" : "Nepal"}`} title={d.name} tagline={d.tagline} image={d.image} />

        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <p className="font-serif text-3xl leading-snug md:text-4xl">{d.intro}</p>
        </section>

        <section aria-labelledby="when" className="bg-sand px-6 py-16">
          <div className="mx-auto max-w-7xl">
            <p id="when" className="text-xs font-bold uppercase tracking-[0.25em]">When to go</p>
            <ol className="mt-6 grid grid-cols-6 gap-1.5 md:grid-cols-12">
              {MONTHS.map((m) => {
                const best = d.bestMonths.includes(m);
                return (
                  <li key={m} className={`rounded-2xl py-4 text-center text-sm font-bold ${best ? "bg-charcoal text-ivory" : "bg-ivory text-muted-foreground"}`}>
                    {m}<span className="sr-only">{best ? " — best" : ""}</span>
                    {best && <span aria-hidden className="mx-auto mt-1.5 block h-1.5 w-1.5 rounded-full bg-sun" />}
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 max-w-3xl text-muted-foreground"><span className="font-bold text-charcoal">Best months highlighted.</span> {d.climate}</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          {d.bespoke === "multi" && d.combos ? (
            <>
              <SectionHead eyebrow="Sample combinations" title="Journeys across kingdoms" />
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {d.combos.map((c) => (
                  <article key={c.title} className="rounded-[2rem] border border-border bg-card p-8">
                    <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold">Tailored on request</span>
                    <h3 className="mt-5 text-2xl leading-tight">{c.title}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{c.days}</p>
                    <p className="mt-4 text-muted-foreground">{c.line}</p>
                  </article>
                ))}
              </div>
              <div className="mt-10"><DesignCta title="Compose your multi-country journey" text="Tell us which kingdoms call to you. A senior travel designer will send a tailored proposal within 12 hours." /></div>
            </>
          ) : d.bespoke === "langtang" ? (
            <DesignCta title="Private bespoke journeys on request" text="Langtang has no fixed circuit — each journey is designed privately around your dates, pace and comforts. A senior travel designer will reply within 12 hours." />
          ) : (
            <>
              <SectionHead eyebrow="Featured circuits" title={`Journeys in ${d.name}`} />
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{circuits.map((j) => <JourneyCard key={j.slug} j={j} />)}</div>
            </>
          )}
        </section>

        <section className="bg-sand/60 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHead eyebrow="Where you stay" title="Lodges & retreats" />
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {d.lodges.map((l) => (
                <li key={l.name} className="rounded-[1.75rem] bg-ivory p-7">
                  <p className="font-serif text-2xl leading-tight">{l.name}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{l.place}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-20">
          <SectionHead eyebrow="Good to know" title="Questions, answered" />
          <div className="mt-8 divide-y divide-border border-y border-border">
            {d.faq.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl">{q}<span aria-hidden className="text-2xl text-brass transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
