import { createFileRoute } from "@tanstack/react-router";
import { PrepareGuide } from "@/components/PrepareGuide";
import { pageMeta, Prose } from "@/components/Landing";

export const Route = createFileRoute("/prepare/altitude-health")({
  head: () => pageMeta("Altitude Health Guide — AMS & Acclimatization in Nepal", "Plain-language guide to Acute Mountain Sickness, how our itineraries acclimatize, hydration tips and when guides intervene.", "/prepare/altitude-health"),
  component: Altitude,
});

const PRINCIPLES = [
  ["Rest days", "High itineraries include dedicated acclimatization days — for example two nights in Namche Bazaar at 3,440 m."],
  ["Climb high, sleep low", "On rest days you walk a few hundred metres higher, then return to sleep lower."],
  ["Gentle ascent", "Above 3,000 m we aim to raise sleeping altitude by no more than 300–500 m a night."],
  ["Twice-daily oximetry", "Your guide records oxygen saturation and heart rate every morning and evening."],
];

function Altitude() {
  return (
    <PrepareGuide title="Altitude health guide" intro="Altitude is the one thing on a Himalayan journey you cannot hurry. Here is how it works, and how we manage it with you.">
      <Prose>
        <h2>What is AMS?</h2>
        <p>Above roughly 2,500 m, each breath carries less oxygen. Acute Mountain Sickness (AMS) is the body's response when it climbs faster than it adapts. Early signs feel like a hangover: headache, poor sleep, nausea, tiredness or loss of appetite. Fitness does not prevent it — pace does.</p>
        <h2>Acclimatization built into every itinerary</h2>
      </Prose>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map(([t, d]) => <div key={t} className="rounded-[2rem] bg-sand p-6"><h3 className="text-xl">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>)}
      </div>
      <Prose>
        <h2>Hydration & diet</h2>
        <ul>
          <li>Drink three to four litres a day — clear urine is a good sign.</li>
          <li>Eat well even when appetite dips; carbohydrates help at altitude.</li>
          <li>Avoid alcohol and sleeping pills above 3,000 m.</li>
          <li>Speak to your doctor before travel about acetazolamide (Diamox) and any existing conditions.</li>
        </ul>
        <h2>When your guide intervenes</h2>
        <ul>
          <li><strong>Mild symptoms:</strong> rest, fluids and no further ascent until you feel well.</li>
          <li><strong>Persistent or worsening symptoms:</strong> descent with your guide, and supplemental oxygen if needed.</li>
          <li><strong>Serious signs</strong> (confusion, loss of coordination, breathlessness at rest): immediate descent and a call for priority helicopter evacuation at the earliest flyable window.</li>
        </ul>
        <p>Always tell your guide how you feel. The decision to descend is made with you, and your safety comes before any summit or schedule.</p>
        <p className="text-sm text-muted-foreground">This guide is general information, not medical advice. Please consult a travel-medicine doctor before your journey.</p>
      </Prose>
    </PrepareGuide>
  );
}
