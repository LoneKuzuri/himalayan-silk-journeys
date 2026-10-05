import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { EditorialPage, pageMeta } from "@/components/Landing";

export const Route = createFileRoute("/prepare")({
  head: () => pageMeta("Prepare for Your Journey — Nepal Travel Guides", "Gear checklist, Nepal visa guide, altitude health guide and VIP arrival protocol for your Himalayan journey.", "/prepare"),
  component: Prepare,
});

const guides = [
  ["Gear Checklist", "What we provide, and exactly what to pack."],
  ["Nepal Visa Guide", "Visa on arrival, fees and photo requirements."],
  ["Altitude Health Guide", "AMS explained, and how our itineraries manage it."],
  ["VIP Arrival Protocol", "What happens the moment you land in Kathmandu."],
];

function Prepare() {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main>
        <EditorialPage eyebrow="Prepare" title="Prepare for your journey" intro="Four short guides to help you arrive ready, rested and relaxed." wide>
          <ul className="grid gap-5 md:grid-cols-2">
            {guides.map(([t, d]) => (
              <li key={t} className="rounded-[2rem] bg-sand p-8">
                <h2 className="text-3xl">{t}</h2>
                <p className="mt-2 text-muted-foreground">{d}</p>
                <p className="mt-4 text-sm font-bold">Full guide coming soon</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-muted-foreground">In the meantime, our <Link to="/faq" className="font-bold underline">FAQ</Link> covers gear, visas and altitude, or <Link to="/contact" className="font-bold underline">ask us directly</Link>.</p>
        </EditorialPage>
      </main>
      <SiteFooter />
    </div>
  );
}
