import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter, POLICY_LINKS } from "@/components/SiteFooter";
import { EditorialPage, Prose, pageMeta } from "@/components/Landing";
import { SITE } from "@/lib/site-config";

const docs: Record<string, { title: string; description: string; body: () => ReactNode }> = {
  terms: {
    title: "Booking Terms & Conditions",
    description: "The terms that govern every Himavat Journeys booking: deposits, payments, itinerary changes, insurance and responsibilities.",
    body: () => (
      <>
        <h2>1. Who we are</h2>
        <p>Himavat Journeys Pvt. Ltd. is a tour operator licensed by the Department of Tourism, Government of Nepal (Lic. No. DOT-TA-1874/063), registered with the Nepal Tourism Board and a member of TAAN.</p>
        <h2>2. Making a booking</h2>
        <p>Your booking is confirmed when we receive your signed booking form and deposit and send you written confirmation. The person making the booking accepts these terms on behalf of every member of the party.</p>
        <h2>3. Deposit & payments</h2>
        <ul>
          <li>A deposit of 25% of the journey price secures your dates and our lodge, flight and helicopter reservations.</li>
          <li>The balance is due 60 days before departure. Bookings made within 60 days require full payment.</li>
          <li>Payments are made by bank transfer or via our secure card-payment partner. We never ask for card details by email or WhatsApp.</li>
        </ul>
        <h2>4. Prices</h2>
        <p>Prices are quoted in US dollars per guest, based on the party size and dates in your proposal. Once confirmed, your price will not change except for government-imposed taxes, permit fees or fuel surcharges, which we pass on at cost with written notice.</p>
        <h2>5. Changes to your journey</h2>
        <p>Mountain journeys depend on weather, trail and health conditions. Your lead guide may change the daily plan for safety, and their decision is final. Changes caused by weather are handled under our <Link to="/legal/$slug" params={{ slug: "weather" }}>Weather Contingency Policy</Link>.</p>
        <h2>6. Insurance</h2>
        <p>Comprehensive travel insurance is a condition of booking. It must cover medical treatment, helicopter rescue and evacuation to at least 6,000 m, and cancellation. We will ask for your policy details before departure.</p>
        <h2>7. Health & fitness</h2>
        <p>Please tell us about any medical condition that could affect your journey. We may ask for a doctor's note for higher-altitude itineraries.</p>
        <h2>8. Our responsibility</h2>
        <p>We take care in selecting lodges, airlines and partners, and accept responsibility for the services we arrange. We are not liable for events beyond our reasonable control, including weather, natural disasters, strikes or government action.</p>
        <h2>9. Cancellation</h2>
        <p>See our <Link to="/legal/$slug" params={{ slug: "cancellation" }}>Cancellation & Refund Policy</Link>.</p>
        <h2>10. Governing law</h2>
        <p>These terms are governed by the laws of Nepal.</p>
      </>
    ),
  },
  cancellation: {
    title: "Cancellation & Refund Policy",
    description: "Tiered refunds by notice period, how to cancel, date changes and what happens if we have to cancel your journey.",
    body: () => (
      <>
        <p>We understand plans change. These terms reflect the costs we commit to lodges, airlines and helicopter operators on your behalf.</p>
        <h2>If you cancel</h2>
        <div className="not-prose overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">Refund by notice period</caption>
            <thead className="bg-sand"><tr><th scope="col" className="p-4">Notice before departure</th><th scope="col" className="p-4">Refund</th></tr></thead>
            <tbody className="divide-y divide-border">
              <tr><td className="p-4">60 days or more</td><td className="p-4">Full refund, less a US$250 per-guest administration fee</td></tr>
              <tr><td className="p-4">30–59 days</td><td className="p-4">50% of the journey price</td></tr>
              <tr><td className="p-4">Under 30 days</td><td className="p-4">No refund</td></tr>
            </tbody>
          </table>
        </div>
        <p>Cancellations must be made in writing to {SITE.email}. The notice period is counted from the day we receive your email.</p>
        <h2>Changing your dates</h2>
        <p>One date change is free when requested 60 or more days before departure, subject to availability. Later changes are treated as a cancellation and new booking, though we will always try to help.</p>
        <h2>Leaving a journey early</h2>
        <p>No refund is made for unused services once a journey begins, including for illness or altitude-related descent. Your travel insurance should cover these situations.</p>
        <h2>If we cancel</h2>
        <p>If we must cancel for reasons within our control, you receive a full refund or an alternative journey of equal value. If government action, natural disaster or other events beyond our control prevent travel, we will offer new dates or refund all costs we are able to recover.</p>
        <h2>Refund timing</h2>
        <p>Refunds are paid to the original payment method within 14 business days.</p>
      </>
    ),
  },
  weather: {
    title: "Weather Contingency Policy",
    description: "Built-in buffer days, priority helicopter rerouting and what happens when mountain flights are grounded.",
    body: () => (
      <>
        <p>The Himalaya sets its own timetable. Flights to Lukla, Jomsom and other mountain airstrips are visual-flight only and are often delayed by cloud or wind. We plan for this from the start.</p>
        <h2>Built-in buffer days</h2>
        <p>Every mountain itinerary includes at least one buffer day in Kathmandu at the end of the journey. If weather delays your return, the buffer day absorbs it. If it isn't needed, we fill it with a private heritage experience or spa time.</p>
        <h2>Priority helicopter reroute</h2>
        <ul>
          <li>If a scheduled fixed-wing flight is cancelled, we place your party on priority helicopter standby for the earliest flyable window.</li>
          <li>Helicopters can often fly in conditions that ground planes, but they too need safe visibility. Pilots and our operations team make the final call; we never pressure a flight.</li>
          <li>Helicopter reroutes caused by weather on journeys marked "Heli Included" are covered in your price. On other journeys, the reroute cost is shared per seat and shown to you before booking it.</li>
        </ul>
        <h2>If mountain flights are grounded</h2>
        <ol>
          <li>Your guide and our Kathmandu operations team agree a revised plan the same day.</li>
          <li>Outbound delays: we rearrange your lodge nights and, where possible, shorten the trek rather than cut acclimatization days.</li>
          <li>Return delays: you stay at your mountain lodge with meals included until the earliest flyable window.</li>
          <li>We rebook connecting international flights where possible and provide documentation for your insurer.</li>
        </ol>
        <h2>Costs</h2>
        <p>Extra lodge nights caused by weather during your journey are covered by us. Changes to international flights, and additional nights after the buffer day is used, are claimed through your travel insurance.</p>
        <p>For medical situations, see our <Link to="/trust-center/safety">safety and evacuation protocol</Link>.</p>
      </>
    ),
  },
  privacy: {
    title: "Privacy Policy",
    description: "How Himavat Journeys collects, uses and protects your personal data, including your rights under GDPR, UK GDPR and the Australian Privacy Act.",
    body: () => (
      <>
        <p>This policy explains how Himavat Journeys Pvt. Ltd. handles your personal data. It applies to travelers from all countries, and is written to meet the EU GDPR, UK GDPR and the Australian Privacy Principles.</p>
        <h2>What we collect</h2>
        <ul>
          <li>Details you give us: name, email, WhatsApp number, travel dates, party size, dietary and medical needs, and messages.</li>
          <li>Booking details: passport information and insurance details, collected only once you book.</li>
          <li>With your consent, analytics data about how you use this website.</li>
        </ul>
        <h2>How we use it</h2>
        <p>To answer your inquiry, design and operate your journey, meet legal obligations in Nepal, and — only if you agree — improve our website. We never sell your data.</p>
        <h2>Who we share it with</h2>
        <p>Only the lodges, airlines, helicopter operators and government permit offices needed to deliver your journey, and service providers who host our website and data under contract.</p>
        <h2>Cookies</h2>
        <p>Essential cookies keep the site working and remember your currency and cookie choice. Analytics cookies (Google Analytics) load only if you click Accept on our cookie banner. You can change your choice by clearing your browser's site data.</p>
        <h2>How long we keep it</h2>
        <p>Inquiries are kept for two years. Booking records are kept for seven years to meet tax and legal requirements.</p>
        <h2>Your rights</h2>
        <p>You may ask to access, correct, delete or export your data, or object to its use. Email {SITE.email} and we will reply within 30 days. You may also complain to your local data protection authority.</p>
        <h2>Contact</h2>
        <p>Himavat Journeys Pvt. Ltd., {SITE.address.join(", ")} · {SITE.email}</p>
      </>
    ),
  },
};

export const Route = createFileRoute("/legal/$slug")({
  loader: ({ params }) => { if (!docs[params.slug]) throw notFound(); return { slug: params.slug }; },
  head: ({ loaderData }) => {
    const d = loaderData ? docs[loaderData.slug] : undefined;
    if (!d) return { meta: [{ title: "Not found | Himavat Journeys" }, { name: "robots", content: "noindex" }] };
    return pageMeta(d.title, d.description, `/legal/${loaderData!.slug}`, "article");
  },
  component: Legal,
});

function Legal() {
  const { slug } = Route.useLoaderData();
  const d = docs[slug]!;
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main>
        <EditorialPage eyebrow="Policies" title={d.title} intro="Last updated October 2026. Placeholder text pending legal review.">
          <nav aria-label="Policies" className="mb-12 flex flex-wrap gap-2">
            {POLICY_LINKS.map(([s, label]) => (
              <Link key={s} to="/legal/$slug" params={{ slug: s }} className={`rounded-full border px-4 py-2 text-sm font-semibold ${s === slug ? "border-charcoal bg-charcoal text-ivory" : "border-border"}`}>{label}</Link>
            ))}
          </nav>
          <Prose>{d.body()}</Prose>
        </EditorialPage>
      </main>
      <SiteFooter />
    </div>
  );
}
