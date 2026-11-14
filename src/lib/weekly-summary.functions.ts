import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const generateWeeklySummary = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (!isAdmin) throw new Error("Forbidden");

    const since = new Date(Date.now() - 7 * 864e5).toISOString();
    const [tour, bespoke, contact] = await Promise.all([
      supabase.from("tour_inquiries").select("tour_slug, departure_date, preferred_dates, party_size, dietary_needs, special_requests, status, created_at").gte("created_at", since),
      supabase.from("bespoke_trip_requests").select("travel_styles, duration_min, duration_max, travel_month, party_size, budget_tier, heli_upgrade, specialist_guide, fitness_level, notes, status, created_at").gte("created_at", since),
      supabase.from("contact_messages").select("subject, message, status, created_at").gte("created_at", since),
    ]);
    const err = tour.error || bespoke.error || contact.error;
    if (err) throw new Error("Couldn't load inquiries");
    const counts = { tour: tour.data.length, bespoke: bespoke.data.length, contact: contact.data.length };
    if (!counts.tour && !counts.bespoke && !counts.contact) {
      return { summary: "No new inquiries in the last 7 days.", counts, generatedAt: new Date().toISOString() };
    }

    const { generateResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "You write a concise weekly briefing for the sales team of a luxury Nepal tour operator. Use short markdown-free plain text with these headings on their own lines: Overview, Requested journeys, Travel dates, Notable requests, Suggested follow-ups. Use '- ' bullets. Be factual; only use the data given. Guest names and emails are deliberately omitted.",
        input: `New inquiries from the last 7 days (JSON):\n${JSON.stringify({ tour_inquiries: tour.data, bespoke_trip_requests: bespoke.data, contact_messages: contact.data })}`,
      });
      const summary = (res.output ?? [])
        .flatMap((o) => (o.type === "message" ? o.content : []))
        .map((c) => (c.type === "output_text" ? c.text : ""))
        .join("")
        .trim();
      return { summary: summary || "The summary came back empty — please try again.", counts, generatedAt: new Date().toISOString() };
    } catch (e) {
      if (e instanceof GatewayError) {
        console.error("weekly summary gateway error", e.code, e.ids);
        if (e.code === "payment_required") throw new Error("AI credits are used up. Top up to generate summaries.");
        if (e.code === "rate_limited") throw new Error("Too many requests right now. Try again in a minute.");
      }
      throw new Error("Couldn't generate the summary. Please try again.");
    }
  });
