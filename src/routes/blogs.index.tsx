import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { blogs, BLOG_CATEGORIES } from "@/lib/blogs";

export const Route = createFileRoute("/blogs/")({
  head: () => {
    const t = "Himalayan Travel Stories & Guides — Himavat Journeys";
    const d = "Expert guides to Everest, Annapurna, Mustang and Chitwan: altitude, packing, culture and choosing your first Himalayan journey.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: BlogsPage,
});

export const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function BlogsPage() {
  const [cat, setCat] = useState<string | null>(null);
  const list = cat ? blogs.filter((b) => b.category === cat) : blogs;
  return (
    <>
      <SiteNav />
      <main className="bg-ivory">
        <section className="bg-charcoal px-6 py-24 text-ivory">
          <div className="mx-auto max-w-5xl text-center">
            <span className="rounded-full border border-ivory/25 bg-ivory/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em]">Journal</span>
            <h1 className="mt-6 text-5xl md:text-7xl">Himalayan <em className="text-sun">stories</em> & guides</h1>
            <p className="mx-auto mt-5 max-w-2xl text-ivory/75">Dispatches from our guides and travel designers — on routes, altitude, culture and the quiet details of travelling well in Nepal.</p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap justify-center gap-2">
            {[null, ...BLOG_CATEGORIES].map((c) => (
              <button key={c ?? "all"} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full border px-4 py-2 text-sm font-semibold ${cat === c ? "border-charcoal bg-charcoal text-ivory" : "border-border"}`}>{c ?? "All"}</button>
            ))}
          </div>
          <p aria-live="polite" className="sr-only">{list.length} articles</p>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {list.map((b) => (
              <Link key={b.slug} to="/blogs/$slug" params={{ slug: b.slug }} className="group block overflow-hidden rounded-[2rem] bg-card shadow-sm">
                <div className="aspect-[4/3] overflow-hidden"><img src={b.image} alt="" loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground"><span className="rounded-full bg-sand px-3 py-1 font-bold text-charcoal">{b.category}</span>{fmtDate(b.date)} · {b.readMins} min read</div>
                  <h2 className="mt-4 text-2xl leading-snug">{b.title}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{b.excerpt}</p>
                  <span className="mt-4 inline-block text-sm font-bold underline">Read story</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
