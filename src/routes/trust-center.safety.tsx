import { createFileRoute } from "@tanstack/react-router";
import { TrustHeader, TrustSection, trustMeta } from "./trust-center";

export const Route = createFileRoute("/trust-center/safety")({
  head: () => trustMeta("Safety & Medical Protocols", "Medical kit, pulse oximetry schedule, oxygen and PAC bag policy, and our helicopter evacuation dispatch process."),
  component: Safety,
});

const kit = [
  "Pulse oximeters (two per party) and digital thermometer",
  "Supplemental medical oxygen cylinders with regulator and masks (routes above 3,000 m)",
  "Portable hyperbaric chamber (PAC / Gamow-type bag) on routes above 4,000 m",
  "Acetazolamide, dexamethasone and nifedipine — administered only under remote physician guidance",
  "Broad-spectrum antibiotics, oral rehydration salts, antiemetics and analgesics",
  "Wound care, blister kit, SAM splint, triangular bandages and trauma dressings",
  "Epinephrine auto-injector, antihistamines and asthma inhaler",
  "Satellite messenger with SOS function, plus a backup satellite phone",
];

const schedule = [
  ["Morning", "SpO₂ and heart rate before breakfast, plus a Lake Louise symptom questionnaire"],
  ["Evening", "Second reading after arrival and rest, logged and shared with our Kathmandu operations desk"],
  ["Any time", "Additional readings whenever a guest reports headache, nausea, breathlessness or unusual fatigue"],
];

const dispatch = [
  ["Assess", "Your WFR-certified lead guide assesses the guest and begins descent or oxygen where indicated."],
  ["Notify", "The guide contacts our 24-hour Kathmandu operations desk by satellite, with readings and location."],
  ["Coordinate", "Operations confirms insurance details and requests a helicopter from our partner operators."],
  ["Fly", "Priority evacuation is dispatched at the earliest flyable window — timing depends on weather, daylight and aircraft availability."],
  ["Receive", "A team member meets the guest at the landing site and accompanies them to a Kathmandu hospital."],
];

const compare = [
  ["Heating", "Communal stove in dining room only; unheated bedrooms", "Heated suites, electric blankets or wood stoves, hot water bottles nightly"],
  ["Bathrooms", "Shared squat toilets, often outside; bucket showers", "En-suite Western bathrooms with hot showers in most lodges"],
  ["Water", "Purchased bottled or untreated tap", "UV- and filter-treated water, refilled daily; boiled water on request"],
  ["Meals", "Set teahouse menu; repetitive dal bhat and noodles", "Chef-prepared seasonal menus, dietary needs planned in advance"],
  ["Porterage", "Up to 25–30 kg per porter, variable conditions", "Maximum 20 kg per porter, insured, properly equipped (see Sustainability)"],
];

function Safety() {
  return (
    <>
      <TrustHeader eyebrow="Safety" title="Safety & Medical Protocols" intro="Mountains carry real risk. We cannot remove it, but we plan for it in detail — with trained people, proper equipment and a clear chain of response." />
      <TrustSection title="The medical kit">
        <p>Carried by your lead guide on every departure and checked before each journey.</p>
        <ul className="mt-6 space-y-3">{kit.map((k) => <li key={k} className="flex gap-4"><span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-brass" />{k}</li>)}</ul>
      </TrustSection>
      <TrustSection title="Pulse oximetry schedule">
        <dl className="divide-y divide-border border-y border-border">
          {schedule.map(([k, v]) => <div key={k} className="grid gap-2 py-4 sm:grid-cols-[120px_1fr]"><dt className="text-[11px] uppercase tracking-[0.25em] text-brass">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <p className="mt-5 text-sm text-muted-foreground">Readings are interpreted together with symptoms. A low number alone does not decide a descent; a worsening trend or symptoms will.</p>
      </TrustSection>
      <TrustSection title="Oxygen & PAC bag policy">
        <p>Supplemental oxygen is carried on all routes above 3,000 m. A portable hyperbaric (PAC) bag travels with every party above 4,000 m, including our Everest and Upper Mustang journeys. Both are used as a bridge to descent or evacuation — never as a reason to keep climbing.</p>
      </TrustSection>
      <TrustSection title="Helicopter evacuation">
        <ol className="space-y-5">
          {dispatch.map(([k, v], i) => (
            <li key={k} className="flex gap-5"><span className="font-serif text-3xl italic text-brass">{i + 1}</span><div><p className="font-serif text-xl">{k}</p><p className="mt-1">{v}</p></div></li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted-foreground">Comprehensive travel insurance with helicopter evacuation cover up to 6,000 m is required for all high-altitude journeys.</p>
      </TrustSection>
      <section className="mx-auto max-w-5xl border-t border-border px-6 py-14">
        <h2 className="text-3xl">Standard teahouse vs. our luxury standard</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Comparison of standard teahouse conditions with Himavat's luxury standard</caption>
            <thead className="border-b border-brass text-[10px] uppercase tracking-[0.25em]">
              <tr><th scope="col" className="py-3 pr-6 font-normal text-muted-foreground"><span className="sr-only">Category</span></th><th scope="col" className="py-3 pr-6 font-normal text-muted-foreground">Standard teahouse</th><th scope="col" className="py-3 font-normal text-brass">Our luxury standard</th></tr>
            </thead>
            <tbody>
              {compare.map(([k, a, b]) => (
                <tr key={k} className="border-b border-border align-top">
                  <th scope="row" className="py-5 pr-6 font-serif text-xl font-normal">{k}</th>
                  <td className="py-5 pr-6 text-muted-foreground">{a}</td>
                  <td className="py-5">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
