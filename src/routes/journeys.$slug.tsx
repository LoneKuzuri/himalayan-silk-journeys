import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Area, AreaChart, CartesianGrid, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { supabase } from "@/integrations/supabase/client";
import { journeys } from "@/lib/journeys";
import { getTour } from "@/lib/tours";
import { SITE } from "@/lib/site-config";
import { WhatsAppIcon, waLink } from "@/components/WhatsAppIcon";
import { useCurrency } from "@/lib/currency";
import { CurrencySelect, SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/journeys/$slug")({
  loader: ({ params }) => {
    const journey = journeys.find((j) => j.slug === params.slug);
    const tour = getTour(params.slug);
    if (!journey || !tour) throw notFound();
    return { journey, tour };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Journey not found — Himavat Journeys" }, { name: "robots", content: "noindex" }] };
    const { journey: j, tour } = loaderData;
    const t = `${j.title} — Private Nepal Journey | Himavat Journeys`;
    const ld = { "@context": "https://schema.org", "@type": "TouristTrip", name: j.title, description: tour.summary, touristType: "Luxury travelers", itinerary: { "@type": "ItemList", itemListElement: tour.days.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `Day ${d.day}: ${d.title}` })) }, offers: { "@type": "Offer", price: j.fromUsd, priceCurrency: "USD", url: `${SITE.url}/journeys/${j.slug}` }, provider: { "@type": "TravelAgency", name: SITE.name, url: SITE.url } };
    return {
      meta: [{ title: t }, { name: "description", content: tour.summary }, { property: "og:title", content: t }, { property: "og:description", content: tour.summary }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }],
      links: [{ rel: "canonical", href: `${SITE.url}/journeys/${j.slug}` }],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(ld) }],
    };
  },
  notFoundComponent: () => (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-ivory px-6 text-center">
      <h1 className="text-4xl">Journey not found</h1>
      <Link to="/circuits" className="font-bold underline">See all circuits</Link>
    </main>
  ),
  component: TourPage,
});

const useTour = () => Route.useLoaderData();

function SummaryBar({ show }: { show: boolean }) {
  const { format } = useCurrency();
  const { journey: EVEREST, tour } = useTour();
  return (
    <div className={`fixed inset-x-0 top-0 z-50 bg-charcoal/95 text-ivory backdrop-blur transition-transform duration-500 ${show ? "translate-y-0" : "-translate-y-full"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link to="/" className="hidden font-serif text-lg tracking-[0.18em] md:block">HIMAVAT</Link>
          <p className="truncate font-serif text-lg">{EVEREST.title}</p>
          <div className="hidden gap-5 text-[11px] uppercase tracking-[0.2em] text-ivory/60 lg:flex">
            <span>{tour.duration}</span><span>{tour.difficulty}</span><span>Max {tour.maxAltitude}</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-5">
          <span className="hidden font-serif text-lg sm:inline">From {format(EVEREST.fromUsd)}</span>
          <CurrencySelect className="hidden text-ivory/80 md:block" />
          <Link to="/brochure/$slug" params={{ slug: EVEREST.slug }} target="_blank" className="bg-brass px-4 py-2.5 text-sm text-ivory rounded-full font-semibold">Download PDF Brochure</Link>
        </div>
      </div>
    </div>
  );
}

function ElevationChart() {
  const { tour } = useTour();
  const max = Math.max(...tour.days.map((d) => d.elevation));
  const data = tour.days.map((d) => ({ day: `D${d.day}`, elevation: d.elevation, accl: d.acclimatization }));
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 20, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="elev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--brass)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--brass)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} unit=" m" width={70} domain={[0, Math.ceil((max + 500) / 1000) * 1000]} />
          <Tooltip contentStyle={{ background: "var(--charcoal)", border: "none", color: "var(--ivory)", fontSize: 12 }} formatter={(v) => [`${v} m`, "Elevation"]} />
          <Area type="monotone" dataKey="elevation" stroke="var(--brass)" strokeWidth={2} fill="url(#elev)" dot={{ r: 3, fill: "var(--brass)" }} />
          {data.filter((d) => d.accl).map((d) => (
            <ReferenceDot key={d.day} x={d.day} y={d.elevation} r={8} fill="var(--charcoal)" stroke="var(--brass)" strokeWidth={2} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  whatsapp: z.string().trim().max(30).optional(),
  departure_date: z.string().optional(),
  preferred_dates: z.string().trim().max(200).optional(),
  party_size: z.number().int().min(1).max(20),
  dietary_needs: z.string().trim().max(500).optional(),
  special_requests: z.string().trim().max(2000).optional(),
});

const field = "w-full border-b border-border bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-brass";
const label = "block text-[10px] uppercase tracking-[0.25em] text-brass";

function BookingPanel() {
  const { format } = useCurrency();
  const { journey: EVEREST } = useTour();
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const s = (k: string) => (f.get(k) as string) || undefined;
    if (f.get("website")) return setStatus("done");
    const parsed = inquirySchema.safeParse({
      name: s("name") ?? "", email: s("email") ?? "", whatsapp: s("whatsapp"), departure_date: date || undefined,
      preferred_dates: s("preferred_dates"), party_size: guests, dietary_needs: s("dietary_needs"), special_requests: s("special_requests"),
    });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Please check the form");
    setStatus("sending");
    const { error } = await supabase.from("tour_inquiries").insert({ ...Object.fromEntries(Object.entries(parsed.data).map(([k, v]) => [k, v ?? null])), name: parsed.data.name, email: parsed.data.email, tour_slug: EVEREST.slug });
    if (error) { setStatus("idle"); return setError("Something went wrong. Please try again or message us on WhatsApp."); }
    setStatus("done");
  }

  if (status === "done")
    return (
      <div role="status" className="py-10 text-center">
        <div className="mx-auto h-px w-12 bg-brass" />
        <h3 className="mt-6 text-3xl">Thank you</h3>
        <p className="mt-4 text-sm text-muted-foreground">Your request has been received. A senior journey designer will respond personally within 12 hours.</p>
        <a href={waLink(`Hello, I just requested a quote for ${EVEREST.title}.`)} className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brass"><WhatsAppIcon className="h-4 w-4" /> Continue on WhatsApp</a>
        <Link to="/video-call" className="mt-4 block text-sm font-bold underline">Schedule a video call</Link>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-5">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex items-baseline justify-between">
        <p className="font-serif text-3xl">From {format(EVEREST.fromUsd)}</p>
        <span className="text-xs text-muted-foreground">per guest</span>
      </div>
      <div className="grid grid-cols-2 gap-5">
        <label><span className={label}>Departure</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} /></label>
        <div>
          <span className={label} id="guests-label">Guests</span>
          <div className="flex items-center justify-between border-b border-border py-1.5">
            <button type="button" aria-label="Fewer guests" onClick={() => setGuests(Math.max(1, guests - 1))} className="h-7 w-7 border border-border">−</button>
            <span className="text-sm" aria-live="polite" aria-label={`${guests} guests`}>{guests}</span>
            <button type="button" aria-label="More guests" onClick={() => setGuests(Math.min(20, guests + 1))} className="h-7 w-7 border border-border">+</button>
          </div>
        </div>
      </div>
      <p className="pt-2 font-serif text-xl">Request Custom Quote</p>
      <input name="name" aria-label="Full name" autoComplete="name" placeholder="Full name" className={field} maxLength={100} />
      <input name="email" type="email" aria-label="Email" autoComplete="email" placeholder="Email" className={field} maxLength={255} />
      <input name="whatsapp" aria-label="WhatsApp number" autoComplete="tel" placeholder="WhatsApp number" className={field} maxLength={30} />
      <input name="preferred_dates" aria-label="Preferred dates or flexibility" placeholder="Preferred dates or flexibility" className={field} maxLength={200} />
      <input name="dietary_needs" aria-label="Dietary needs" placeholder="Dietary needs" className={field} maxLength={500} />
      <textarea name="special_requests" aria-label="Special requests" placeholder="Special requests" rows={3} className={field} maxLength={2000} />
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <button disabled={status === "sending"} className="w-full bg-charcoal py-4 text-sm text-ivory transition-colors hover:bg-brass disabled:opacity-60 rounded-full font-semibold">
        {status === "sending" ? "Sending…" : "Request Custom Quote"}
      </button>
      <Link to="/checkout/$slug" params={{ slug: EVEREST.slug }} search={{ guests, date }} className="flex w-full items-center justify-center rounded-full bg-brass py-3.5 text-sm font-semibold text-ivory">Reserve with 25% deposit</Link>
      <a href={waLink(`Hello, I'd like to discuss ${EVEREST.title}.`)} className="flex w-full items-center justify-center gap-2 border border-brass py-3.5 text-sm text-brass rounded-full font-semibold">
        <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
      </a>
      <Link to="/video-call" className="flex w-full items-center justify-center rounded-full border border-charcoal py-3.5 text-sm font-semibold">Schedule a Video Call</Link>
      <aside aria-labelledby="glance" className="rounded-2xl bg-sand p-5 text-sm">
        <p id="glance" className="font-serif text-lg">Booking & Cancellation at a Glance</p>
        <ul className="mt-2 space-y-1 text-muted-foreground">
          <li>· 25% deposit secures your dates; balance due 60 days before departure</li>
          <li>· 60+ days: full refund less US$250 admin fee</li>
          <li>· 30–59 days: 50% refund · under 30 days: non-refundable</li>
          <li>· Weather buffer day built into every itinerary</li>
        </ul>
        <Link to="/legal/$slug" params={{ slug: "cancellation" }} className="mt-3 inline-block font-bold underline">Read the full policy</Link>
      </aside>
    </form>
  );
}

function TourPage() {
  const { format } = useCurrency();
  const { journey: EVEREST, tour } = useTour();
  const facts = [["Duration", tour.duration], ["Max altitude", tour.maxAltitude], ["Group size", "Private"], ["Comfort grade", tour.comfort]];
  const [scrolled, setScrolled] = useState(false);
  const [sheet, setSheet] = useState(false);
  useEffect(() => {
    if (!sheet) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [sheet]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 600);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <main className="bg-ivory pb-24 lg:pb-0">
      <SummaryBar show={scrolled} />
      <SiteNav />

      <section className="relative h-[85svh] min-h-[520px] overflow-hidden">
        <img src={tour.hero} alt={tour.heroAlt} width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-transparent to-charcoal/80" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-6 pb-14 text-ivory">
          <p className="text-[11px] uppercase tracking-[0.35em] text-brass">{tour.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-[1.05] md:text-7xl">{EVEREST.title}</h1>
        </div>
      </section>

      <div className="border-b border-brass/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k} className="border-r border-border px-6 py-8 last:border-r-0">
              <p className="text-[10px] uppercase tracking-[0.3em] text-brass">{k}</p>
              <p className="mt-2 font-serif text-2xl md:text-3xl">{v}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-24">
          <section>
            <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Day by day</p>
            <h2 className="mt-4 text-4xl md:text-5xl">The Itinerary</h2>
            <Accordion type="single" collapsible defaultValue="d1" className="mt-10 border-t border-border">
              {tour.days.map((d) => (
                <AccordionItem key={d.day} value={`d${d.day}`} className="border-border">
                  <AccordionTrigger className="py-6 hover:no-underline">
                    <div className="flex flex-1 flex-wrap items-baseline gap-x-5 gap-y-1 text-left">
                      <span className="w-14 text-[11px] uppercase tracking-[0.25em] text-brass">Day {d.day}</span>
                      <span className="font-serif text-xl md:text-2xl">{d.title}</span>
                      {d.acclimatization && <span className="border border-brass px-2 py-0.5 text-[9px] text-brass rounded-full font-semibold">Acclimatization</span>}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="grid gap-8 pb-6 md:grid-cols-2 md:pl-[76px]">
                      <div>
                        <dl className="grid grid-cols-3 gap-4 border-y border-border py-4 text-center">
                          <div><dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Gain</dt><dd className="font-serif text-lg">+{d.gain} m</dd></div>
                          <div><dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Loss</dt><dd className="font-serif text-lg">−{d.loss} m</dd></div>
                          <div><dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Walking</dt><dd className="font-serif text-lg">{d.hours}</dd></div>
                        </dl>
                        <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                          {d.highlights.map((h) => <li key={h} className="flex gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-brass" />{h}</li>)}
                        </ul>
                        <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-brass">Overnight · {d.elevation.toLocaleString()} m</p>
                        <p className="mt-1 font-serif text-xl">{d.lodge}</p>
                      </div>
                      <Carousel className="mx-10 md:mx-12">
                        <CarouselContent>
                          {d.photos.map((p, i) => (
                            <CarouselItem key={i}><img src={p} alt={`${d.lodge} room ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover" /></CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious className="rounded-none" />
                        <CarouselNext className="rounded-none" />
                      </Carousel>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {tour.showChart && <section>
            <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Altitude</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Elevation Profile</h2>
            <p className="mt-4 max-w-xl text-sm text-muted-foreground">{tour.chartNote}</p>
            <div className="mt-10"><ElevationChart /></div>
          </section>}

          <section>
            <h2 className="text-4xl md:text-5xl">What's Included</h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              <div>
                <p className="border-b border-brass pb-3 text-[11px] uppercase tracking-[0.3em] text-brass">Included</p>
                <ul className="mt-4 space-y-3 text-sm">{tour.included.map((i) => <li key={i} className="flex gap-3"><span className="text-brass">✓</span>{i}</li>)}</ul>
              </div>
              <div>
                <p className="border-b border-border pb-3 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Not included</p>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">{tour.excluded.map((i) => <li key={i} className="flex gap-3"><span>—</span>{i}</li>)}</ul>
              </div>
            </div>
          </section>

          <section className="bg-charcoal p-10 text-ivory md:p-14">
            <p className="text-[11px] uppercase tracking-[0.35em] text-brass">Safety & Altitude</p>
            <h2 className="mt-4 text-4xl">Considered at every metre</h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-2">
              {tour.safety.map(([t, d]) => (
                <li key={t} className="border-t border-brass/40 pt-5">
                  <p className="font-serif text-xl">{t}</p>
                  <p className="mt-2 text-sm text-ivory/65">{d}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 border border-border bg-card p-8">
            <BookingPanel />
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-brass/40 bg-ivory px-6 py-4 lg:hidden">
        <p className="font-serif text-xl">From {format(EVEREST.fromUsd)}</p>
        <button onClick={() => setSheet(true)} className="bg-charcoal px-6 py-3 text-sm text-ivory rounded-full font-semibold">Request Quote</button>
      </div>
      {sheet && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div aria-hidden className="absolute inset-0 bg-charcoal/60" onClick={() => setSheet(false)} />
          <div role="dialog" aria-modal="true" aria-label="Request a custom quote" className="absolute inset-x-0 bottom-0 max-h-[90svh] overflow-y-auto bg-ivory p-6">
            <button autoFocus onClick={() => setSheet(false)} className="mb-4 ml-auto block text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Close</button>
            <BookingPanel />
          </div>
        </div>
      )}
      <SiteFooter />
    </main>
  );
}
