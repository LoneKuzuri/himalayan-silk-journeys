import { createFileRoute } from "@tanstack/react-router";
import { TrustHeader, trustMeta } from "./trust-center";

export const Route = createFileRoute("/trust-center/guides")({
  head: () => trustMeta("Our Guides", "Government-licensed senior guides with Wilderness First Responder certification. IFMGA-certified guides available on request."),
  component: Guides,
});

const guides = [
  { name: "Ang Tshering Sherpa", role: "Senior Lead Guide · Khumbu", license: "NTB-TG-2011-04812", wfr: "WFR · renewed 2025", years: 19, bio: "Born in Khumjung, Ang Tshering has led more than 140 journeys in the Everest region. He is known for his quiet pacing and his deep friendships with lodge families along the trail." },
  { name: "Maya Gurung", role: "Lead Guide · Annapurna & Mustang", license: "NTB-TG-2014-06275", wfr: "WFR · renewed 2024", years: 12, bio: "One of Nepal's first female senior trekking guides, Maya grew up in Ghandruk. She speaks English and German and specialises in culture-led walks through Gurung and Thakali villages." },
  { name: "Dawa Lama", role: "Lead Guide · Upper Mustang", license: "NTB-TG-2009-03390", wfr: "WFR · renewed 2025", years: 21, bio: "Dawa studied Tibetan Buddhist art in Lo Manthang before guiding. Guests remember his private monastery introductions and his patience at altitude." },
  { name: "Rajan Shrestha", role: "Naturalist & Heritage Guide", license: "NTB-TG-2016-07741", wfr: "WFR · renewed 2024", years: 10, bio: "A trained naturalist and Kathmandu historian, Rajan leads our Chitwan and valley journeys. He has logged over 400 bird species in Nepal." },
];

function Guides() {
  return (
    <>
      <TrustHeader eyebrow="Guides" title="Our Guides" intro="Every Himavat journey is led by a government-licensed senior guide holding a current Wilderness First Responder certification. Most have guided for more than a decade." />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 md:grid-cols-2">
        {guides.map((g) => (
          <article key={g.name} className="border border-border bg-card">
            <div role="img" aria-label={`Portrait placeholder for ${g.name}`} className="flex aspect-[4/3] items-center justify-center bg-secondary">
              <span aria-hidden className="font-serif text-6xl italic text-brass">{g.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</span>
            </div>
            <div className="p-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-brass">{g.role}</p>
              <h2 className="mt-2 text-3xl">{g.name}</h2>
              <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-border py-4 text-sm">
                <div><dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">License</dt><dd className="mt-1 font-mono text-xs">{g.license}</dd></div>
                <div><dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Certification</dt><dd className="mt-1">{g.wfr}</dd></div>
                <div><dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Experience</dt><dd className="mt-1">{g.years} years</dd></div>
              </dl>
              <p className="mt-6 text-[15px] leading-relaxed text-foreground/80">{g.bio}</p>
            </div>
          </article>
        ))}
      </section>
      <p className="mx-auto max-w-3xl px-6 pb-20 text-center font-serif text-2xl italic">IFMGA-certified guides available on request.</p>
    </>
  );
}
