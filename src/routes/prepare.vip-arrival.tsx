import { createFileRoute } from "@tanstack/react-router";
import { PrepareGuide } from "@/components/PrepareGuide";
import { pageMeta } from "@/components/Landing";

export const Route = createFileRoute("/prepare/vip-arrival")({
  head: () => pageMeta("VIP Arrival Protocol — Landing in Kathmandu", "What happens when you land in Kathmandu: airside greeter, luggage handled, private transfer and a welcome briefing at your hotel.", "/prepare/vip-arrival"),
  component: Arrival,
});

const STEPS = [
  ["Airside greeter", "A Himavat host holding your name meets you as you leave the aircraft, before immigration."],
  ["Visa & immigration", "Your host walks you through the visa form, payment and immigration desks."],
  ["Luggage handled", "Your bags are collected from the carousel and carried for you — you never queue at the belt."],
  ["Private transfer", "A private vehicle waits at the kerb with chilled water, cold towels and a local SIM card."],
  ["Hotel check-in", "Check-in is completed in advance; you go straight to your room."],
  ["Welcome briefing", "At a time that suits you, your lead guide meets you for a relaxed briefing, gear fitting and a final route review."],
];

function Arrival() {
  return (
    <PrepareGuide title="VIP arrival protocol" intro="From the aircraft door to your suite, every step of your arrival in Kathmandu is taken care of.">
      <ol className="space-y-4">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="flex gap-5 rounded-[2rem] bg-sand p-6">
            <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-charcoal font-bold text-ivory">{i + 1}</span>
            <div><h2 className="text-2xl">{t}</h2><p className="mt-1 text-muted-foreground">{d}</p></div>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-muted-foreground">Please send your flight number at least 72 hours before arrival. If your flight is delayed, we track it and adjust automatically.</p>
    </PrepareGuide>
  );
}
