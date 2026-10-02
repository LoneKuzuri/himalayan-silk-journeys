import { createFileRoute, Link } from "@tanstack/react-router";
import { journeys } from "@/lib/journeys";

export const Route = createFileRoute("/journeys/$slug")({
  head: ({ params }) => {
    const j = journeys.find((x) => x.slug === params.slug);
    const t = `${j?.title ?? "Journey"} — Himavat Journeys`;
    const d = j?.line ?? "A private Himalayan journey.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: JourneyPage,
});

function JourneyPage() {
  const { slug } = Route.useParams();
  const j = journeys.find((x) => x.slug === slug);
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-charcoal px-6 text-center text-ivory">
      <p className="text-xs uppercase tracking-[0.3em] text-brass">Itinerary in preparation</p>
      <h1 className="mt-6 max-w-2xl text-4xl md:text-6xl">{j?.title ?? "Journey"}</h1>
      <p className="mt-6 max-w-md text-ivory/70">{j?.line}</p>
      <Link to="/" className="mt-10 border-b border-brass pb-1 text-sm uppercase tracking-[0.2em] text-brass">Return home</Link>
    </main>
  );
}
