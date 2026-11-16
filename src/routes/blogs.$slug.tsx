import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { JourneyCard } from "@/components/Landing";
import { blogs } from "@/lib/blogs";
import { journeys } from "@/lib/journeys";

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const idOf = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const Route = createFileRoute("/blogs/$slug")({
  loader: ({ params }) => {
    const blog = blogs.find((b) => b.slug === params.slug);
    if (!blog) throw notFound();
    return { blog };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Story not found — Himavat Journeys" }, { name: "robots", content: "noindex" }] };
    const b = loaderData.blog;
    const t = `${b.title} | Himavat Journeys`;
    return { meta: [{ title: t }, { name: "description", content: b.excerpt }, { property: "og:title", content: t }, { property: "og:description", content: b.excerpt }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }, { property: "og:url", content: `https://himalayan-silk-journeys.lovable.app/blogs/${b.slug}` }],
      links: [{ rel: "canonical", href: `https://himalayan-silk-journeys.lovable.app/blogs/${b.slug}` }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: b.title, description: b.excerpt, datePublished: b.date, author: { "@type": "Organization", name: b.author }, publisher: { "@type": "Organization", name: "Himavat Journeys" }, mainEntityOfPage: `https://himalayan-silk-journeys.lovable.app/blogs/${b.slug}` }) }] };
  },
  notFoundComponent: () => (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-ivory text-center">
      <h1 className="text-4xl">Story not found</h1>
      <Link to="/blogs" className="font-bold underline">Back to the journal</Link>
    </main>
  ),
  component: BlogPage,
});

function BlogPage() {
  const { blog: b } = Route.useLoaderData();
  const related = journeys.filter((j) => b.related.includes(j.slug));
  return (
    <>
      <SiteNav />
      <main className="bg-ivory">
        <header className="relative overflow-hidden bg-charcoal text-ivory">
          <img src={b.image} alt="" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="relative mx-auto max-w-4xl px-6 py-28">
            <Link to="/blogs" className="text-sm font-bold text-sun">← Journal</Link>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em]">{b.category}</p>
            <h1 className="mt-4 text-4xl leading-tight md:text-6xl">{b.title}</h1>
            <p className="mt-6 text-sm text-ivory/80">By {b.author} · {fmtDate(b.date)} · {b.readMins} min read</p>
          </div>
        </header>
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[220px_1fr]">
          <nav aria-label="Contents" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.25em]">Contents</p>
            <ol className="mt-4 space-y-2 text-sm">
              {b.sections.map((s) => <li key={s.heading}><a href={`#${idOf(s.heading)}`} className="text-muted-foreground hover:text-charcoal">{s.heading}</a></li>)}
            </ol>
          </nav>
          <article className="max-w-2xl">
            <p className="font-serif text-2xl leading-snug">{b.excerpt}</p>
            {b.sections.map((s) => (
              <section key={s.heading} id={idOf(s.heading)} className="mt-12 scroll-mt-28">
                <h2 className="text-3xl">{s.heading}</h2>
                {s.body.map((p, i) => <p key={i} className="mt-4 leading-relaxed text-muted-foreground">{p}</p>)}
              </section>
            ))}
            {b.bookingCta && (
              <aside className="mt-14 rounded-[2rem] bg-sand/70 p-8 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">Book with us</p>
                <p className="mt-3 font-serif text-2xl">{b.bookingCta}</p>
                <Link to="/design-your-journey" className="mt-5 inline-block rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-ivory">Design this journey</Link>
              </aside>
            )}
          </article>
        </div>
        {related.length > 0 && (
          <section className="bg-sand/60 px-6 py-20">
            <div className="mx-auto max-w-7xl">
              <h2 className="text-4xl">Related journeys</h2>
              <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{related.map((j) => <JourneyCard key={j.slug} j={j} />)}</div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
