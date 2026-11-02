import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { EditorialPage, pageMeta } from "@/components/Landing";

export const Route = createFileRoute("/prepare/")({
  head: () => pageMeta("Prepare for Your Journey — Nepal Travel Guides", "Gear checklist, Nepal visa guide, altitude health guide and VIP arrival protocol for your Himalayan journey.", "/prepare"),
  component: Prepare,
});

const guides = [
  ["Gear Checklist", "What we provide, and exactly what to pack.", "/prepare/gear-checklist"],
  ["Nepal Visa Guide", "Visa on arrival, fees and photo requirements.", "/prepare/nepal-visa"],
  ["Altitude Health Guide", "AMS explained, and how our itineraries manage it.", "/prepare/altitude-health"],
  ["VIP Arrival Protocol", "What happens the moment you land in Kathmandu.", "/prepare/vip-arrival"],
] as const;

function Prepare() {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main>
        <EditorialPage eyebrow="Prepare" title="Prepare for your journey" intro="Four short guides to help you arrive ready, rested and relaxed." wide>
          <ul className="grid gap-5 md:grid-cols-2">
            {guides.map(([t, d, to]) => (
              <li key={t}>
                <Link to={to} className="block h-full rounded-[2rem] bg-sand p-8 transition-transform hover:-translate-y-1">
                  <h2 className="text-3xl">{t}</h2>
                  <p className="mt-2 text-muted-foreground">{d}</p>
                  <p className="mt-4 text-sm font-bold">Read the guide →</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-muted-foreground">Still have questions? Our <Link to="/faq" className="font-bold underline">FAQ</Link> covers gear, visas and altitude, or <Link to="/contact" className="font-bold underline">ask us directly</Link>.</p>
        </EditorialPage>
      </main>
      <SiteFooter />
    </div>
  );
}
