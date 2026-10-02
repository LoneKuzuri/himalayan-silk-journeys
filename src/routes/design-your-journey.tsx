import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/design-your-journey")({
  head: () => ({ meta: [{ title: "Design Your Journey — Himavat Journeys" }, { name: "description", content: "Compose a private, tailored Himalayan itinerary with our journey designers." }, { property: "og:title", content: "Design Your Journey — Himavat Journeys" }, { property: "og:description", content: "Compose a private, tailored Himalayan itinerary." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <main className="flex min-h-screen flex-col items-center justify-center bg-charcoal px-6 text-center text-ivory">
      <p className="text-xs uppercase tracking-[0.3em] text-brass">Journey builder</p>
      <h1 className="mt-6 text-4xl md:text-6xl">Coming soon</h1>
      <Link to="/" className="mt-10 border-b border-brass pb-1 text-sm uppercase tracking-[0.2em] text-brass">Return home</Link>
    </main>
  ),
});
