import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

const docs: Record<string, { title: string; body: string[] }> = {
  privacy: { title: "Privacy Policy", body: ["We collect only the details you share with us — name, contact details and trip preferences — to plan and operate your journey.", "Your information is never sold. It is shared only with the lodges, airlines and partners needed to deliver your trip.", "To see, correct or delete your data, email journeys@himavat.com."] },
  terms: { title: "Terms & Conditions", body: ["Himavat Journeys Pvt. Ltd. is a licensed Nepali tour operator. All journeys are subject to these terms and to our booking policy.", "Itineraries may change for weather, safety or government directives; your guide's decision on safety is final.", "Comprehensive travel insurance including helicopter evacuation is required for every guest."] },
  "booking-policy": { title: "Booking Policy", body: ["A deposit secures your journey; the balance is due before departure.", "Cancellation charges depend on how far ahead you cancel, and are set out in your proposal.", "If a journey cannot proceed for safety reasons, we will offer alternative dates or an equivalent itinerary."] },
};

export const Route = createFileRoute("/legal/$slug")({
  loader: ({ params }) => { if (!docs[params.slug]) throw notFound(); return { slug: params.slug }; },
  head: ({ loaderData }) => {
    const d = loaderData ? docs[loaderData.slug] : undefined;
    if (!d) return { meta: [{ title: "Not found | Himavat Journeys" }, { name: "robots", content: "noindex" }] };
    return { meta: [
      { title: `${d.title} | Himavat Journeys` }, { name: "description", content: d.body[0]! },
      { property: "og:title", content: `${d.title} — Himavat Journeys` }, { property: "og:description", content: d.body[0]! },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" },
    ] };
  },
  component: Legal,
});

function Legal() {
  const { slug } = Route.useLoaderData();
  const d = docs[slug]!;
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-5xl">{d.title}</h1>
        <div className="mt-10 space-y-5 text-lg text-muted-foreground">{d.body.map((p) => <p key={p}>{p}</p>)}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
