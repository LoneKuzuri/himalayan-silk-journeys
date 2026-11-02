import { createFileRoute } from "@tanstack/react-router";
import { PrepareGuide } from "@/components/PrepareGuide";
import { pageMeta, Prose } from "@/components/Landing";

export const Route = createFileRoute("/prepare/nepal-visa")({
  head: () => pageMeta("Nepal Visa on Arrival Guide — Fees, Form & Photos", "Step-by-step Nepal tourist visa on arrival: the online form, fees by duration, photo requirements and when to apply.", "/prepare/nepal-visa"),
  component: Visa,
});

const FEES = [["15 days", "US$30"], ["30 days", "US$50"], ["90 days", "US$125"]];

function Visa() {
  return (
    <PrepareGuide title="Nepal visa guide" intro="Most nationalities receive a tourist visa on arrival at Kathmandu's Tribhuvan International Airport. It takes minutes when you prepare in advance.">
      <Prose>
        <h2>Step by step</h2>
        <ol className="space-y-3">
          <li><strong>Complete the online arrival form</strong> on the official Nepal Department of Immigration website within 15 days before you fly. Print or save the confirmation with its barcode.</li>
          <li><strong>Pay the visa fee</strong> at the airport payment counter — card or cash in US dollars, euros or pounds.</li>
          <li><strong>Present your passport, form and receipt</strong> at the visa-on-arrival desk. Your visa sticker is issued on the spot.</li>
          <li><strong>Pass immigration</strong> and collect your luggage — or let our greeter handle it for you.</li>
        </ol>
        <h2>Fees by duration</h2>
      </Prose>
      <table className="mt-5 w-full overflow-hidden rounded-2xl text-left">
        <thead className="bg-sand"><tr><th className="p-4">Stay</th><th className="p-4">Fee (multiple entry)</th></tr></thead>
        <tbody>{FEES.map(([d, f]) => <tr key={d} className="border-t border-border"><td className="p-4">{d}</td><td className="p-4 font-bold">{f}</td></tr>)}</tbody>
      </table>
      <p className="mt-3 text-sm text-muted-foreground">Fees as published at the time of writing; please confirm on the official immigration website before travel.</p>
      <Prose>
        <h2>Photo & passport requirements</h2>
        <ul>
          <li>Passport valid for at least six months beyond arrival, with one blank page.</li>
          <li>One recent passport-size photo (35 × 45 mm, white background) — the online form usually accepts a digital upload instead.</li>
          <li>Indian nationals do not need a visa; citizens of a few countries must apply at an embassy in advance — we will tell you if this applies.</li>
        </ul>
        <h2>When to apply</h2>
        <p>Fill in the online form no earlier than 15 days before arrival. If your passport requires an embassy visa, allow four to six weeks.</p>
        <h2>VIP arrival assistance</h2>
        <p>Your Himavat greeter meets you inside the terminal and guides you through the visa, payment and immigration desks, so the airport process is as quiet as possible.</p>
      </Prose>
    </PrepareGuide>
  );
}
