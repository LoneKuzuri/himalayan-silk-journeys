import { createFileRoute } from "@tanstack/react-router";
import { TrustHeader, TrustSection, trustMeta } from "./trust-center";

export const Route = createFileRoute("/trust-center/sustainability")({
  head: () => trustMeta("Sustainability & Community Impact", "Local employment, porter welfare standards and long-term partnerships with family-run lodges."),
  component: Sustainability,
});

function List({ items }: { items: string[] }) {
  return <ul className="space-y-3">{items.map((i) => <li key={i} className="flex gap-4"><span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-brass" />{i}</li>)}</ul>;
}

function Sustainability() {
  return (
    <>
      <TrustHeader eyebrow="Impact" title="Sustainability & Community Impact" intro="Luxury in the Himalaya should leave the mountains — and the people who live in them — better off. These are the commitments we hold ourselves to." />
      <TrustSection title="Local employment">
        <List items={[
          "All guides, porters and operations staff are Nepali, employed year-round or on retained seasonal contracts.",
          "We hire from the regions we travel through, so income stays in mountain communities.",
          "Funded training each year: WFR renewals, English and language courses, and guide licensing for porters who want to progress.",
        ]} />
      </TrustSection>
      <TrustSection title="Porter welfare standards">
        <List items={[
          "Maximum load of 20 kg per porter, weighed at the trailhead.",
          "Full insurance, including medical and helicopter evacuation, for every porter.",
          "Issued kit: waterproof jacket, insulated layers, proper boots, sunglasses and sleeping bag.",
          "Porters sleep and eat indoors at the same lodges as the team, never in unheated shelters.",
          "A porter who becomes unwell is treated with the same protocols as a guest.",
        ]} />
      </TrustSection>
      <TrustSection title="Lodge partnerships">
        <List items={[
          "Long-term partnerships with family-run boutique lodges, booked directly at fair, published rates.",
          "Preference for lodges using solar power, filtered water refills and responsible waste handling.",
          "A share of every journey supports community projects chosen by our lodge partners, such as village schools and health posts.",
        ]} />
      </TrustSection>
    </>
  );
}
