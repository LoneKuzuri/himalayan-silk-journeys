import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { journeys } from "@/lib/journeys";
import { useCurrency } from "@/lib/currency";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { cardBrand, depositUsd, expiryValid, luhn, simulateCharge } from "@/lib/demo-payment";

export const Route = createFileRoute("/checkout/$slug")({
  validateSearch: (s: Record<string, unknown>) => ({ guests: Math.min(20, Math.max(1, Number(s['guests']) || 2)), date: typeof s['date'] === "string" ? s['date'] : "" }),
  loader: ({ params }) => {
    const journey = journeys.find((j) => j.slug === params.slug);
    if (!journey) throw notFound();
    return { journey };
  },
  head: ({ loaderData }) => {
    const t = `Secure Deposit — ${loaderData?.journey.title ?? "Journey"} | Himavat Journeys`;
    const d = "Reserve your private Himalayan journey with a 25% deposit through our secure test checkout.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] };
  },
  component: Checkout,
});

const schema = z.object({ name: z.string().trim().min(1, "Enter the cardholder name").max(200), email: z.string().trim().email("Enter a valid email").max(255) });
const field = "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-brass";

function Checkout() {
  const { journey } = Route.useLoaderData();
  const search = Route.useSearch();
  const { format, currency } = useCurrency();
  const [guests, setGuests] = useState(search.guests);
  const [date, setDate] = useState(search.date);
  const [card, setCard] = useState("");
  const [exp, setExp] = useState("");
  const [state, setState] = useState<"idle" | "processing" | "done" | "declined">("idle");
  const [error, setError] = useState("");
  const [ref, setRef] = useState("");
  const amount = depositUsd(journey.fromUsd, guests);

  async function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError("");
    const f = new FormData(e.currentTarget);
    const p = schema.safeParse({ name: f.get("name"), email: f.get("email") });
    if (!p.success) return setError(p.error.issues[0]?.message ?? 'Check the form');
    if (!luhn(card)) return setError("That card number isn't valid.");
    if (!expiryValid(exp)) return setError("Enter a future expiry date as MM/YY.");
    if (!/^\d{3,4}$/.test(String(f.get("cvc") ?? ""))) return setError("Enter the 3–4 digit security code.");
    setState("processing");
    await new Promise((r) => setTimeout(r, 1800));
    const status = simulateCharge(card);
    const reference = "HJ-" + Math.random().toString(36).slice(2, 10).toUpperCase();
    const { error: dbErr } = await supabase.from("demo_payments").insert({ reference, tour_slug: journey.slug, name: p.data.name, email: p.data.email, guests, departure_date: date || null, amount_usd: amount, currency, card_brand: cardBrand(card), card_last4: card.replace(/\D/g, "").slice(-4), status });
    if (dbErr) { setState("idle"); return setError("Payment couldn't be recorded. Please try again."); }
    setRef(reference);
    setState(status === "succeeded" ? "done" : "declined");
  }

  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-5xl px-5 py-16">
        <p className="rounded-full bg-sand px-4 py-2 text-center text-xs font-semibold">Test mode — no real money is charged. Use card 4242 4242 4242 4242, any future date and any CVC.</p>
        {state === "done" ? (
          <section role="status" className="mx-auto mt-12 max-w-lg rounded-3xl border border-border p-10 text-center">
            <h1 className="text-4xl">Deposit received</h1>
            <p className="mt-4 text-muted-foreground">Your {journey.title} dates are held. A confirmation and invoice for the balance will follow within 12 hours.</p>
            <p className="mt-6 font-serif text-2xl">{format(amount)}</p>
            <p className="mt-1 text-xs text-muted-foreground">Reference {ref}</p>
            <Link to="/journeys/$slug" params={{ slug: journey.slug }} className="mt-8 inline-block rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-ivory">Back to journey</Link>
          </section>
        ) : (
          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_1.2fr]">
            <aside className="rounded-3xl bg-sand p-8">
              <p className="text-xs uppercase tracking-[0.25em] text-brass">Order summary</p>
              <h1 className="mt-3 text-3xl">{journey.title}</h1>
              <label className="mt-6 block text-sm">Departure<input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} /></label>
              <div className="mt-4 flex items-center justify-between text-sm">Guests
                <div className="flex items-center gap-3">
                  <button type="button" aria-label="Fewer guests" onClick={() => setGuests(Math.max(1, guests - 1))} className="h-8 w-8 rounded-full border border-border">−</button>
                  <span>{guests}</span>
                  <button type="button" aria-label="More guests" onClick={() => setGuests(Math.min(20, guests + 1))} className="h-8 w-8 rounded-full border border-border">+</button>
                </div>
              </div>
              <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between"><dt>From {format(journey.fromUsd)} × {guests}</dt><dd>{format(journey.fromUsd * guests)}</dd></div>
                <div className="flex justify-between font-semibold"><dt>25% deposit due today</dt><dd>{format(amount)}</dd></div>
              </dl>
              <p className="mt-4 text-xs text-muted-foreground">Balance due 60 days before departure. <Link to="/legal/$slug" params={{ slug: "cancellation" }} className="underline">Cancellation policy</Link></p>
            </aside>
            <form onSubmit={pay} className="space-y-4">
              <h2 className="text-2xl">Card details</h2>
              <input name="name" placeholder="Name on card" autoComplete="cc-name" className={field} />
              <input name="email" type="email" placeholder="Email for receipt" autoComplete="email" className={field} />
              <input value={card} onChange={(e) => setCard(e.target.value.replace(/[^\d ]/g, "").slice(0, 23))} inputMode="numeric" placeholder="Card number" autoComplete="cc-number" aria-label="Card number" className={field} />
              <div className="grid grid-cols-2 gap-4">
                <input value={exp} onChange={(e) => setExp(e.target.value.slice(0, 5))} placeholder="MM/YY" autoComplete="cc-exp" aria-label="Expiry" className={field} />
                <input name="cvc" inputMode="numeric" maxLength={4} placeholder="CVC" autoComplete="cc-csc" aria-label="CVC" className={field} />
              </div>
              {card && <p className="text-xs text-muted-foreground">{cardBrand(card)}</p>}
              {state === "declined" && <p role="alert" className="text-sm text-destructive">Your card was declined (test card 4000 0000 0000 0002). Try another card.</p>}
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              <button disabled={state === "processing"} className="w-full rounded-full bg-charcoal py-4 text-sm font-semibold text-ivory hover:bg-brass disabled:opacity-60">
                {state === "processing" ? "Processing securely…" : `Pay ${format(amount)} deposit`}
              </button>
              <p className="text-center text-xs text-muted-foreground">Visa · Mastercard · Amex accepted · Card numbers are never stored</p>
            </form>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
