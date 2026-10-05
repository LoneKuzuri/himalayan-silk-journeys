import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { EditorialPage, pageMeta } from "@/components/Landing";

const sections: { title: string; items: [string, string][] }[] = [
  { title: "Lodging & Comfort", items: [
    ["Are the lodges heated?", "Yes. Every lodge we use has heated bedrooms or electric blankets and a wood-stove dining room. Above 4,000 m, rooms are cosier than a city hotel but always warm enough to sleep well."],
    ["Will I have an en-suite bathroom?", "On our signature circuits, yes — every night has a private bathroom with a flushing toilet. On bespoke routes such as Langtang a few nights may be simpler, and we tell you exactly which before you book."],
    ["Is there reliable hot water?", "Hot showers are available at every lodge, heated by solar or gas. At the highest lodges we schedule showers for the afternoon, when water is warmest."],
    ["Can you cater to my diet?", "Yes. Vegetarian, vegan, gluten-free, dairy-free, halal and allergy-aware meals are prepared on request. We brief every lodge kitchen in advance, and your guide checks each meal."],
    ["Is the drinking water safe?", "We provide filtered or boiled water throughout, served in refillable bottles to avoid single-use plastic."],
  ] },
  { title: "Safety & Altitude", items: [
    ["What is altitude sickness, and will I get it?", "Acute Mountain Sickness (AMS) is the body's response to thinner air — usually headache, nausea or poor sleep. Anyone can feel it regardless of fitness. Gradual ascent and rest days, which are built into every itinerary, greatly reduce the risk."],
    ["How do you monitor our health?", "Your guide records your blood-oxygen level and pulse with a pulse oximeter every morning and evening, and asks a short set of symptom questions. Trends tell us early if someone needs rest or descent."],
    ["Do you carry oxygen?", "Yes. Supplemental medical oxygen and a portable altitude chamber travel with every party above 3,000 m, along with a comprehensive medical kit."],
    ["What happens in a medical emergency?", "Your guide is Wilderness First Responder certified. Our operations team, reachable by satellite communicator, coordinates priority helicopter evacuation at the earliest flyable window and liaises with hospitals and your insurer."],
    ["Who decides if we should descend?", "Your lead guide. Their decision is based on clear medical thresholds, and they will always explain it. Descending early is never a failure — it is how we keep every guest safe."],
  ] },
  { title: "Flights & Logistics", items: [
    ["Why are Lukla flights delayed so often?", "Lukla is a mountain airstrip where pilots fly visually. Cloud or wind can pause flights for hours or occasionally days. It is normal, and we plan around it."],
    ["What is a buffer day?", "An extra day in Kathmandu at the end of each mountain itinerary. If weather delays your return, the buffer absorbs it. If not, we fill it with a private heritage tour or spa time."],
    ["Is there helicopter standby?", "Yes. If a fixed-wing flight is cancelled, we place your party on priority helicopter standby for the earliest flyable window. Full terms are in our Weather Contingency Policy."],
    ["When should I book international flights?", "Arrive at least one full day before your trek starts, and book your onward flight after the buffer day. Flexible tickets are wise."],
    ["Who meets us at the airport?", "A Himavat greeter meets you before immigration, handles your luggage and escorts you to a private car. See our VIP Arrival Protocol."],
  ] },
  { title: "Payments & Booking", items: [
    ["How much is the deposit?", "25% of the journey price secures your dates. The balance is due 60 days before departure."],
    ["Is paying online secure?", "Yes. Card payments go through a PCI-compliant payment partner and we never see or store your full card details. Bank transfers go to our company account in Kathmandu, which we confirm by phone on request."],
    ["What if I need to cancel?", "60+ days before departure: full refund less a US$250 administration fee. 30–59 days: 50% refund. Under 30 days: no refund. Comprehensive travel insurance is required."],
    ["Can I change my dates?", "One free date change is allowed 60 or more days before departure, subject to availability."],
    ["Are prices per person?", "Yes, per guest, based on your party size. Your written proposal shows everything included."],
  ] },
  { title: "Gear & Preparation", items: [
    ["What gear do you provide?", "A 4-season down jacket, a down sleeping bag rated to −20°C, an expedition duffel, trekking poles and a full first-aid kit. Porters carry your duffel."],
    ["What do I need to pack?", "Broken-in hiking boots, layered clothing, personal medication, sunglasses, a day pack and a power bank. Our gear checklist covers everything."],
    ["How fit do I need to be?", "If you can walk 4–6 hours on hilly ground with a light day pack, you are ready. We suggest regular walks or stair climbing for 8–12 weeks before you travel."],
    ["Do I need a visa?", "Most nationalities get a visa on arrival in Kathmandu. Our visa guide explains the online form, fees and photo requirements."],
  ] },
];

export const Route = createFileRoute("/faq")({
  head: () => {
    const m = pageMeta("FAQ — Luxury Trekking in Nepal Questions Answered", "Heated lodges, altitude safety, Lukla flight delays, deposits and gear: honest answers for first-time Himalayan travelers.", "/faq");
    return { ...m, scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: sections.flatMap((s) => s.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))) }) }] };
  },
  component: Faq,
});

function Faq() {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main>
        <EditorialPage eyebrow="Before you book" title="Frequently asked questions" intro="Straight answers to the questions first-time Himalayan travelers ask us most.">
          <nav aria-label="FAQ sections" className="mb-12 flex flex-wrap gap-2">
            {sections.map((s) => <a key={s.title} href={`#${s.title.split(" ")[0]!.toLowerCase()}`} className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-sand">{s.title}</a>)}
          </nav>
          {sections.map((s) => (
            <section key={s.title} id={s.title.split(" ")[0]!.toLowerCase()} className="mb-14 scroll-mt-24">
              <h2 className="text-3xl">{s.title}</h2>
              <div className="mt-5 divide-y divide-border border-y border-border">
                {s.items.map(([q, a]) => (
                  <details key={q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl">{q}<span aria-hidden className="text-2xl text-brass transition-transform group-open:rotate-45">+</span></summary>
                    <p className="mt-3 text-muted-foreground">{a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <div className="rounded-[2rem] bg-sand p-8">
            <p className="font-serif text-2xl">Still have a question?</p>
            <p className="mt-2 text-muted-foreground">We reply within 12 hours.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/contact" className="rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-ivory">Contact us</Link>
              <Link to="/video-call" className="rounded-full border border-charcoal px-6 py-3 text-sm font-bold">Schedule a video call</Link>
            </div>
          </div>
        </EditorialPage>
      </main>
      <SiteFooter />
    </div>
  );
}
