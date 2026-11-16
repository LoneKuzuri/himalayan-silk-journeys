import { createFileRoute } from "@tanstack/react-router";
import { journeys } from "@/lib/journeys";
import { blogs } from "@/lib/blogs";
import { destinations, travelStyles } from "@/lib/landings";

const BASE = "https://himalayan-silk-journeys.lovable.app";
const STATIC = ["/", "/circuits", "/destinations", "/styles", "/design-your-journey", "/video-call", "/contact", "/faq", "/blogs", "/prepare", "/prepare/gear-checklist", "/prepare/nepal-visa", "/prepare/altitude-health", "/prepare/vip-arrival", "/trust-center/safety", "/trust-center/guides", "/trust-center/accreditations", "/trust-center/sustainability", "/legal/terms", "/legal/cancellation", "/legal/weather", "/legal/privacy"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [
          ...STATIC,
          ...journeys.map((j) => `/journeys/${j.slug}`),
          ...destinations.map((d) => `/destinations/${d.slug}`),
          ...travelStyles.map((s) => `/styles/${s.slug}`),
          ...blogs.map((b) => `/blogs/${b.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${BASE}${p}</loc></url>`).join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
