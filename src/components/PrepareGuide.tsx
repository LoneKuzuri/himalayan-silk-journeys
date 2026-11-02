import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { EditorialPage } from "@/components/Landing";

const GUIDES = [
  ["Gear Checklist", "/prepare/gear-checklist"],
  ["Nepal Visa", "/prepare/nepal-visa"],
  ["Altitude Health", "/prepare/altitude-health"],
  ["VIP Arrival", "/prepare/vip-arrival"],
] as const;

export function PrepareGuide({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main>
        <EditorialPage eyebrow="Prepare for your journey" title={title} intro={intro}>
          <nav aria-label="Guides" className="mb-12 flex flex-wrap gap-2">
            <Link to="/prepare" className="rounded-full border border-border px-4 py-2 text-sm font-semibold">← All guides</Link>
            {GUIDES.map(([l, to]) => (
              <Link key={to} to={to} className="rounded-full border border-border px-4 py-2 text-sm font-semibold" activeProps={{ className: "!bg-charcoal !text-ivory" }}>{l}</Link>
            ))}
          </nav>
          {children}
          <div className="mt-16 rounded-[2rem] bg-charcoal p-8 text-ivory">
            <h2 className="text-3xl">Questions before you travel?</h2>
            <p className="mt-2 text-ivory/80">Your travel designer replies within 12 hours.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-full bg-brass px-5 py-3 text-sm font-bold text-ivory">Ask us directly</Link>
              <Link to="/faq" className="rounded-full border border-ivory/40 px-5 py-3 text-sm font-bold">Read the FAQ</Link>
            </div>
          </div>
        </EditorialPage>
      </main>
      <SiteFooter />
    </div>
  );
}
