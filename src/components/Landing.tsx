import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { DETAIL_SLUG, type Journey } from "@/lib/journeys";
import { useCurrency } from "@/lib/currency";

export function LandingHero({ eyebrow, title, tagline, image, children }: { eyebrow: string; title: string; tagline: string; image: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-ivory">
      <img src={image} alt="" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/10" />
      <div className="relative mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-end px-6 pb-16 pt-32">
        <span className="self-start rounded-full border border-ivory/25 bg-ivory/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">{eyebrow}</span>
        <h1 className="mt-6 max-w-4xl text-6xl leading-[0.95] md:text-8xl">{title}</h1>
        <p className="mt-4 font-serif text-2xl italic text-sun md:text-3xl">{tagline}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em]"><span aria-hidden className="h-px w-8 bg-charcoal/50" />{eyebrow}</p>
      <h2 className="mt-4 text-4xl md:text-5xl">{title}</h2>
    </div>
  );
}

export function JourneyCard({ j }: { j: Journey }) {
  const { format } = useCurrency();
  return (
    <Link to="/journeys/$slug" params={{ slug: DETAIL_SLUG }} className="group block overflow-hidden rounded-[2rem] bg-card shadow-sm">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={j.image} alt={j.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-ivory px-3 py-1 text-xs font-bold">{j.grade}</span>
          {j.heli && <span className="rounded-full bg-brass px-3 py-1 text-xs font-bold text-ivory">Heli Included</span>}
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{j.days} · Max {j.altitude}</p>
        <h3 className="mt-2 text-2xl leading-tight">{j.title}</h3>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
          <span className="text-muted-foreground">{j.region}</span>
          <span>from <span className="text-lg font-bold">{format(j.fromUsd)}</span></span>
        </div>
      </div>
    </Link>
  );
}

export function DesignCta({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[2rem] bg-charcoal p-10 text-ivory md:p-14">
      <p className="font-serif text-2xl italic text-sun">Tailored on request</p>
      <h2 className="mt-2 text-4xl md:text-5xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-ivory/80">{text}</p>
      <Link to="/design-your-journey" className="mt-8 inline-flex items-center gap-2 rounded-full bg-sun px-7 py-3.5 text-sm font-bold text-charcoal">Design your journey →</Link>
    </div>
  );
}

export const landingMeta = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Himavat Journeys` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — Himavat Journeys` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});

/** Clean editorial page shell for content pages (FAQ, policies, guides). */
export function EditorialPage({ eyebrow, title, intro, children, wide }: { eyebrow: string; title: string; intro?: string; children: ReactNode; wide?: boolean }) {
  return (
    <>
      <header className="bg-sand px-6 pb-14 pt-20">
        <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-3xl"}`}>
          <p className="text-xs font-bold uppercase tracking-[0.25em]">{eyebrow}</p>
          <h1 className="mt-4 text-5xl leading-tight md:text-6xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
        </div>
      </header>
      <div className={`mx-auto px-6 py-16 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>{children}</div>
    </>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="space-y-5 text-[17px] leading-relaxed text-foreground/80 [&_h2]:mt-12 [&_h2]:text-3xl [&_h2]:text-foreground [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2 [&_ol>li]:list-decimal">{children}</div>;
}

export const pageMeta = (title: string, description: string, path: string, type = "website") => ({
  meta: [
    { title: `${title} | Himavat Journeys` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — Himavat Journeys` },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: `https://himalayan-silk-journeys.lovable.app${path}` },
    { name: "twitter:card", content: "summary_large_image" },
  ],
  links: [{ rel: "canonical", href: `https://himalayan-silk-journeys.lovable.app${path}` }],
});
