import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";

export const Route = createFileRoute("/trust-center")({
  component: TrustLayout,
});

const pages = [
  { to: "/trust-center/safety", label: "Safety & Medical" },
  { to: "/trust-center/guides", label: "Our Guides" },
  { to: "/trust-center/sustainability", label: "Sustainability" },
  { to: "/trust-center/accreditations", label: "Accreditations" },
] as const;

function TrustLayout() {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <nav aria-label="Trust Center" className="border-b border-brass/40 bg-ivory">
        <div className="mx-auto flex max-w-6xl gap-8 overflow-x-auto px-6">
          {pages.map((p) => (
            <Link key={p.to} to={p.to} className="shrink-0 border-b-2 border-transparent py-5 text-[11px] uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-brass"
              activeProps={{ className: "!border-brass !text-foreground", "aria-current": "page" }}>{p.label}</Link>
          ))}
        </div>
      </nav>
      <main id="main"><Outlet /></main>
      <footer className="border-t border-brass/40 px-6 py-10 text-center text-xs text-muted-foreground">
        © 2026 Himavat Journeys Pvt. Ltd. · Lazimpat, Kathmandu · journeys@himavat.com
      </footer>
    </div>
  );
}

export function TrustHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <header className="mx-auto max-w-4xl px-6 pb-12 pt-20 text-center">
      <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Trust Center · {eyebrow}</p>
      <h1 className="mt-5 text-5xl leading-tight md:text-6xl">{title}</h1>
      <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">{intro}</p>
      <div className="mx-auto mt-12 h-px w-16 bg-brass" />
    </header>
  );
}

export function TrustSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl border-t border-border px-6 py-14 md:grid md:grid-cols-[240px_1fr] md:gap-12">
      <h2 className="text-3xl leading-tight">{title}</h2>
      <div className="mt-6 text-[15px] leading-relaxed text-foreground/80 md:mt-0">{children}</div>
    </section>
  );
}

export const trustMeta = (title: string, description: string) => ({
  meta: [
    { title: `${title} — Trust Center | Himavat Journeys` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — Himavat Journeys` },
    { property: "og:description", content: description },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
