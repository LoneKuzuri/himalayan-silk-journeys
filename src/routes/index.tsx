import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { journeys, DETAIL_SLUG, type Journey } from "@/lib/journeys";
import { SiteNav } from "@/components/SiteNav";
import { WhatsAppIcon, waLink } from "@/components/WhatsAppIcon";
import { useCurrency } from "@/lib/currency";
import hero from "@/assets/hero.jpg";
import dining from "@/assets/dining.jpg";
import suite from "@/assets/suite.jpg";
import heli from "@/assets/heli.jpg";
import sherpa from "@/assets/sherpa.jpg";
import founder from "@/assets/founder.jpg";
import everest from "@/assets/everest.jpg";
import annapurna from "@/assets/annapurna.jpg";
import mustang from "@/assets/mustang.jpg";
import chitwan from "@/assets/chitwan.jpg";
import kathmandu from "@/assets/kathmandu.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Himavat Journeys — Luxury Private Himalayan Journeys in Nepal" },
      { name: "description", content: "Private departures, boutique mountain lodges, helicopter connectivity and WFR-trained senior guides across Nepal." },
      { property: "og:title", content: "Himavat Journeys — The Himalaya, in Comfort" },
      { property: "og:description", content: "Private luxury journeys through Everest, Annapurna, Mustang, Chitwan and Kathmandu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Eyebrow({ children, center }: { children: ReactNode; center?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-charcoal ${center ? "justify-center" : ""}`}>
      {!center && <span aria-hidden className="h-px w-8 bg-charcoal/50" />}{children}
    </p>
  );
}

function Script({ children }: { children: ReactNode }) {
  return <p className="font-serif text-3xl italic text-charcoal/90 md:text-4xl">{children}</p>;
}

const Check = () => <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 text-sun" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m5 12 5 5L20 7" /></svg>;
const Arrow = () => <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M8 7h9v9" /></svg>;

/* ---------------- Hero ---------------- */
const seasons = [
  { name: "Spring", months: "Mar · Apr · May", pick: 0 },
  { name: "Monsoon", months: "Jun · Jul · Aug", pick: 2 },
  { name: "Autumn", months: "Sep · Oct · Nov", pick: 0 },
  { name: "Winter", months: "Dec · Jan · Feb", pick: 3 },
];

function Hero() {
  const [season, setSeason] = useState(2);
  const s = seasons[season]!;
  const featured = journeys[s.pick]!;
  const sel = "w-full appearance-none bg-transparent text-[15px] font-semibold text-charcoal outline-none cursor-pointer";
  return (
    <section id="top" className="relative overflow-hidden bg-charcoal text-ivory">
      <img src={hero} alt="Sunrise over the Himalaya from a lodge balcony" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/75 to-charcoal/10" />
      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col px-6 pt-16 md:pt-24">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-ivory/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">
            <span aria-hidden className="h-2 w-2 rounded-full bg-sun" /> Private departures · Senior guides · Boutique lodges
          </span>
          <h1 className="mt-6 text-6xl leading-[0.95] md:text-8xl">
            The Himalaya,<br />in <em className="relative inline-block text-sun">comfort.<span aria-hidden className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-sun/80" /></em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85">
            Wake to first light on Everest from a heated suite. Boutique lodges, private guides and helicopter connections — composed entirely around you.
          </p>
          <form
            onSubmit={(e) => { e.preventDefault(); document.getElementById("circuits")?.scrollIntoView({ behavior: "smooth" }); }}
            className="mt-8 grid grid-cols-1 gap-1 rounded-[1.75rem] bg-ivory p-2 shadow-2xl sm:grid-cols-[1fr_1fr_1fr_auto]"
          >
            {[
              ["Destination", ["Everest", "Annapurna", "Upper Mustang", "Chitwan", "Kathmandu Valley"]],
              ["Duration", ["4–6 days", "7–10 days", "11+ days"]],
              ["Travel month", ["October", "November", "December", "March", "April", "May"]],
            ].map(([label, opts]) => (
              <label key={label as string} className="rounded-2xl px-5 py-2.5 hover:bg-sand">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{label as string}</span>
                <select className={sel} defaultValue="">
                  <option value="">Any</option>
                  {(opts as string[]).map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
            ))}
            <button className="flex items-center justify-center gap-2 rounded-2xl bg-charcoal px-6 py-4 text-sm font-bold text-ivory hover:opacity-90 sm:rounded-full">Find my journey <span aria-hidden>→</span></button>
          </form>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/80">
            {["Private by default", "WFR-certified guides", "24/7 Kathmandu operations"].map((t) => <li key={t} className="flex items-center gap-2"><Check />{t}</li>)}
          </ul>
        </div>

        <div className="mt-auto border-t border-ivory/15 py-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-ivory/70">Nepal seasons & timing <span className="text-sun">· {s.name} ({s.months})</span></p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div role="tablist" aria-label="Travel season" className="flex rounded-full border border-ivory/20 bg-charcoal/60 p-1 backdrop-blur">
              {seasons.map((x, i) => (
                <button key={x.name} role="tab" aria-selected={season === i} onClick={() => setSeason(i)}
                  className={`rounded-full px-4 py-1.5 text-center leading-tight transition-colors ${season === i ? "bg-ivory/15 text-ivory shadow-[inset_0_-2px_0_var(--sun)]" : "text-ivory/60 hover:text-ivory"}`}>
                  <span className="block text-sm font-bold">{x.name}</span>
                  <span className="block text-[10px]">{x.months}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-ivory/20 bg-charcoal/60 px-4 py-2 text-sm backdrop-blur"><span className="font-bold">{featured.region}</span> · max {featured.altitude}</span>
              <Link to="/circuits" className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-bold text-ivory hover:opacity-90">Explore {s.name.toLowerCase()} journeys <Arrow /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Pillars ---------------- */
const pillars = [
  { t: "Private Departures", d: "Your party only", icon: <path d="M16 11a4 4 0 1 0-8 0M4 20a8 8 0 0 1 16 0" /> },
  { t: "Boutique Lodges", d: "Heated suites", icon: <path d="M3 20h18M5 20V10l7-6 7 6v10M10 20v-5h4v5" /> },
  { t: "Helicopter Links", d: "Weather-planned", icon: <path d="M3 6h18M12 6v4M6 10h10a3 3 0 0 1 0 6H9l-3-6zM8 20h10" /> },
  { t: "WFR Guides", d: "Medical standby", icon: <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3zM12 9v6M9 12h6" /> },
];

function Pillars() {
  return (
    <section className="bg-sand px-6 py-20 text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em]"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brass" />Why Himavat</span>
      <h2 className="reveal mt-5 text-4xl md:text-6xl">One journey. Every comfort.</h2>
      <p className="reveal mx-auto mt-4 max-w-2xl text-muted-foreground">Lodges, flights, guides and medical planning handled as one — so the only thing you carry is a day pack.</p>
      <ul className="reveal mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-2 rounded-[2rem] bg-ivory p-3 shadow-xl md:grid-cols-4">
        {pillars.map((p) => (
          <li key={p.t} className="rounded-3xl px-3 py-5 hover:bg-sand">
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="mx-auto h-6 w-6 text-charcoal">{p.icon}</svg>
            <p className="mt-2 text-sm font-bold">{p.t}</p>
            <p className="text-xs text-muted-foreground">{p.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Styles carousel ---------------- */
const styleCards = [
  { tag: "Mountain Lodges", name: "Luxury Trekking", img: everest, cap: "Gentle daily walks between Nepal's finest boutique lodges." },
  { tag: "Gentle Trails", name: "Foothill Retreats", img: annapurna, cap: "Terraced valleys, spa evenings and low-altitude ridge walks." },
  { tag: "Aerial Vistas", name: "Heli Expeditions", img: heli, cap: "Private helicopter landings in the Khumbu and Annapurna Sanctuary." },
  { tag: "Jungle Nature", name: "Wildlife Safari", img: chitwan, cap: "Dawn tracking in Chitwan with expert naturalists." },
  { tag: "Living Heritage", name: "Culture & Heritage", img: kathmandu, cap: "Private access to Kathmandu's temples, courtyards and artisans." },
];

function Styles() {
  const [active, setActive] = useState(2);
  const go = (d: number) => setActive((a) => (a + d + styleCards.length) % styleCards.length);
  return (
    <section id="styles" className="scroll-mt-20 overflow-hidden bg-ivory px-6 py-24">
      <div className="text-center">
        <Script>Wonderful places for you</Script>
        <h2 className="mt-1 text-5xl font-semibold md:text-6xl">Styles of Travel</h2>
        <p className="mt-4 text-muted-foreground">Find your journey across Nepal's most extraordinary landscapes.</p>
      </div>
      <div className="relative mx-auto mt-16 flex h-[380px] max-w-6xl items-center justify-center" aria-roledescription="carousel" aria-label="Styles of travel">
        {styleCards.map((c, i) => {
          const off = i - active;
          const abs = Math.abs(off);
          return (
            <button key={c.name} onClick={() => setActive(i)} aria-label={`${c.name}${off === 0 ? " (selected)" : ""}`}
              className="absolute w-[200px] transition-all duration-500 md:w-[230px]"
              style={{ transform: `translateX(${off * 215}px) rotate(${off * 5}deg) translateY(${abs * 18}px) scale(${off === 0 ? 1.08 : 0.92})`, zIndex: 10 - abs, opacity: abs > 2 ? 0 : 1, filter: abs ? "saturate(.85)" : "none" }}>
              <div className={`relative aspect-square overflow-hidden rounded-[1.75rem] shadow-xl ${off === 0 ? "ring-4 ring-charcoal" : ""}`}>
                <img src={c.img} alt="" loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-ivory px-3 py-1 text-[11px] font-bold text-charcoal">{c.tag}</span>
              </div>
              <p className="mt-4 font-serif text-xl font-semibold">{c.name}</p>
              <p className="text-sm font-semibold text-muted-foreground">Explore ↗</p>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-5">
        <button onClick={() => go(-1)} aria-label="Previous style" className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-sand">‹</button>
        <div className="flex gap-2">{styleCards.map((c, i) => <button key={c.name} onClick={() => setActive(i)} aria-label={`Show ${c.name}`} className={`h-2.5 w-2.5 rounded-full ${i === active ? "bg-brass" : "bg-border"}`} />)}</div>
        <button onClick={() => go(1)} aria-label="Next style" className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-sand">›</button>
      </div>
      <p className="mt-6 text-center text-sm italic text-muted-foreground" aria-live="polite">{styleCards[active]!.cap}</p>
      <div className="mt-5 text-center">
        <Link to="/circuits" className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-ivory">Explore {styleCards[active]!.name} →</Link>
      </div>
    </section>
  );
}

/* ---------------- Plan with us ---------------- */
function PlanWithUs() {
  const steps = [
    ["Choose your interest", "Summits, wildlife, culture or quiet restoration — or a blend of all four.", <path key="a" d="M4 6h10M4 12h16M4 18h7" />],
    ["Set your duration", "From a long weekend to a fortnight at altitude, with buffer days built in.", <path key="b" d="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />],
    ["Receive your itinerary", "A senior travel designer sends a tailored proposal within 12 hours.", <path key="c" d="M4 4h16v12H5.5L4 18V4zM8 9h8M8 12h5" />],
  ] as const;
  return (
    <section className="bg-ivory px-6 pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div className="reveal grid grid-cols-2 gap-4">
          <div className="relative row-span-2 overflow-hidden rounded-t-full rounded-b-[3rem]">
            <img src={annapurna} alt="Lodge terrace above the Annapurna foothills" loading="lazy" className="h-full min-h-[420px] w-full object-cover" />
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-ivory px-3 py-1 text-xs font-bold">Annapurna</span>
          </div>
          <div className="relative overflow-hidden rounded-t-full rounded-b-[2rem]">
            <img src={mustang} alt="Upper Mustang canyons" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-charcoal px-3 py-1 text-xs font-bold text-ivory">Mustang</span>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] rounded-b-full">
            <img src={suite} alt="Heated lodge suite" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <span className="absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-charcoal px-3 py-1 text-xs font-bold text-ivory">Heated suites</span>
          </div>
        </div>
        <div className="reveal">
          <Script>Let's go together</Script>
          <h2 className="mt-1 text-5xl font-semibold leading-[1.05] md:text-6xl">Design your journey with us</h2>
          <p className="mt-6 text-muted-foreground">Every Himavat journey is composed around your pace, season and comforts — then refined with you until it feels exactly right.</p>
          <ol className="mt-8 space-y-6">
            {steps.map(([t, d, icon]) => (
              <li key={t} className="flex gap-5">
                <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-charcoal text-ivory">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">{icon}</svg>
                </span>
                <div><h3 className="text-xl font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
          <Link to="/design-your-journey" className="mt-10 inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-bold text-ivory shadow-lg">Begin the journey builder →</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Packages bento ---------------- */
function PackageCard({ j, big }: { j: Journey; big?: boolean }) {
  const { format } = useCurrency();
  return (
    <Link to="/journeys/$slug" params={{ slug: DETAIL_SLUG }} className={`group relative block overflow-hidden rounded-[2rem] text-ivory ${big ? "min-h-[560px] lg:row-span-2" : "min-h-[270px]"}`}>
      <img src={j.image} alt={j.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
      <div className="absolute left-5 top-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-ivory px-3 py-1 text-xs font-bold text-charcoal">{j.region}</span>
        <span className="rounded-full bg-charcoal px-3 py-1 text-xs font-bold">{j.grade}</span>
        {j.heli && <span className="rounded-full bg-brass px-3 py-1 text-xs font-bold">Heli Included</span>}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ivory/75">{j.days} · Max {j.altitude}</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h3 className={`${big ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"} leading-tight`}>{j.title}</h3>
          <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sun text-charcoal transition-transform group-hover:rotate-45"><Arrow /></span>
        </div>
        {big && <p className="mt-3 max-w-md text-ivory/85">{j.line}</p>}
        <div className="mt-4 flex justify-between border-t border-ivory/20 pt-4 text-sm">
          <span className="text-ivory/75">Private · guided</span>
          <span>from <span className="text-lg font-bold">{format(j.fromUsd)}</span></span>
        </div>
      </div>
    </Link>
  );
}

function Packages() {
  return (
    <section id="circuits" className="scroll-mt-20 bg-sand/60 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Most loved routes</Eyebrow>
            <h2 className="mt-4 text-5xl md:text-6xl">Signature journeys</h2>
            <p className="mt-4 max-w-lg text-muted-foreground">Five itineraries refined over two decades — each a starting point, tailored entirely to your party.</p>
          </div>
          <Link to="/circuits" className="self-start border-b-2 border-charcoal pb-1 text-sm font-bold md:self-auto">Browse every journey ↗</Link>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <PackageCard j={journeys[0]!} big />
          <PackageCard j={journeys[2]!} />
          <PackageCard j={journeys[1]!} />
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <PackageCard j={journeys[3]!} />
          <PackageCard j={journeys[4]!} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */
function Experience() {
  const items = [
    { img: dining, c: "Fine dining at 3,800 m", d: "Seasonal tasting menus by lodge chefs." },
    { img: suite, c: "Heated suites", d: "Wood stoves and down duvets above the treeline." },
    { img: heli, c: "Private heli transfers", d: "Scheduled around weather windows by mountain pilots." },
    { img: sherpa, c: "Sherpa heritage", d: "Private audiences in monasteries, by invitation." },
  ];
  return (
    <section id="experience" className="bg-ivory px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="reveal text-center">
          <Script>Altitude without austerity</Script>
          <h2 className="mt-1 text-5xl font-semibold md:text-6xl">The Himalayan luxury experience</h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <figure key={it.c} className={`reveal overflow-hidden rounded-[2rem] bg-card shadow-sm ${i % 2 ? "lg:mt-12" : ""}`}>
              <img src={it.img} alt={it.c} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="p-5">
                <p className="font-serif text-xl font-semibold">{it.c}</p>
                <p className="mt-1 text-sm text-muted-foreground">{it.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust ---------------- */
function Trust() {
  const badges = [["TripAdvisor", "Travelers' Choice 2026"], ["Nepal Tourism Board", "Reg. No. NTB-REG-2006-01457"], ["TAAN", "Member No. TAAN-M-1129"]];
  const quotes = [
    ["The helicopter connections were seamless, and when weather closed in at Lukla our guide had a plan before we'd even asked.", "Eleanor W.", "United Kingdom"],
    ["Our lodge at Kongde was the most extraordinary room I have slept in. Discreet, professional, deeply knowledgeable people.", "Marcus & Ingrid H.", "Switzerland"],
  ];
  return (
    <section id="trust" className="bg-sand px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="reveal text-center">
          <Eyebrow center>Trust Center</Eyebrow>
          <h2 className="mt-4 text-5xl md:text-6xl">Licensed, reviewed, accountable</h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">Government-licensed senior guides with Wilderness First Responder certification lead every departure. If a medical concern arises, we coordinate priority helicopter evacuation at the earliest flyable window.</p>
        </div>
        <ul className="reveal mt-10 flex flex-wrap justify-center gap-3">
          {badges.map(([a, b]) => (
            <li key={a} className="flex items-center gap-3 rounded-full bg-ivory px-5 py-3 shadow-sm">
              <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal text-ivory"><Check /></span>
              <span><span className="block text-sm font-bold">{a}</span><span className="block text-xs text-muted-foreground">{b}</span></span>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {quotes.map(([q, n, c]) => (
            <blockquote key={n} className="reveal rounded-[2rem] bg-ivory p-8 shadow-sm">
              <p aria-hidden className="text-sun">★★★★★</p>
              <p className="mt-4 font-serif text-2xl leading-snug">“{q}”</p>
              <footer className="mt-6 text-sm font-bold">{n} <span className="font-normal text-muted-foreground">· {c}</span></footer>
            </blockquote>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/trust-center/safety" className="border-b-2 border-charcoal pb-1 text-sm font-bold">Visit the Trust Center ↗</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Founder ---------------- */
function Founder() {
  return (
    <section className="bg-ivory px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <div className="reveal mx-auto w-full max-w-md overflow-hidden rounded-t-full rounded-b-[3rem]">
          <img src={founder} alt="Pemba Dorje, founder" loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover" />
        </div>
        <div className="reveal">
          <Script>A personal promise</Script>
          <h2 className="mt-2 text-4xl leading-tight md:text-5xl">“Every journey carries my name. I take that personally.”</h2>
          <div className="mt-8 space-y-5 text-muted-foreground">
            <p>I grew up beneath these mountains and spent twenty years guiding in them before founding Himavat. I built this company for travelers who want the Himalaya's grandeur without surrendering comfort — or peace of mind.</p>
            <p>I review every itinerary before it is sent, I know every lodge owner by name, and my number is in every guest's phone. If something is not right, I want to hear it from you directly.</p>
          </div>
          <p className="mt-8 font-serif text-3xl italic">Pemba Dorje</p>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">Founder & Managing Director</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="bg-charcoal px-6 pb-10 pt-20 text-ivory/75">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl font-semibold text-ivory">Himavat</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-sun">Journeys · Nepal</p>
          <p className="mt-6 max-w-xs text-sm">Private, comfort-led Himalayan journeys since 2006.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-sun">Contact</p>
          <p>Lazimpat, Kathmandu 44600, Nepal</p>
          <p><a href="mailto:journeys@himavat.com" className="hover:text-ivory">journeys@himavat.com</a></p>
          <p>+977 1 400 0000</p>
          <a href={waLink()} className="inline-flex items-center gap-2 hover:text-ivory"><WhatsAppIcon className="h-4 w-4" /> WhatsApp +977 980 000 0000</a>
        </div>
        <div className="space-y-2 text-sm">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-sun">Licenses</p>
          <p>Nepal Tourism Board Reg. No. NTB-REG-2006-01457</p>
          <p>Dept. of Tourism Trekking Agency Lic. No. DOT-TA-1874/063</p>
          <p>TAAN Membership No. TAAN-M-1129</p>
          <Link to="/trust-center/accreditations" className="inline-block pt-2 font-bold text-ivory hover:text-sun">Verify us ↗</Link>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-6xl flex-col justify-between gap-4 border-t border-ivory/15 pt-8 text-xs md:flex-row">
        <p>© 2026 Himavat Journeys Pvt. Ltd.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-ivory">Privacy</a>
          <a href="#" className="hover:text-ivory">Terms & Conditions</a>
          <a href="#" className="hover:text-ivory">Booking Policy</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  useReveal();
  return (
    <div className="bg-ivory">
      <SiteNav />
      <main>
        <Hero />
        <Pillars />
        <Styles />
        <PlanWithUs />
        <Packages />
        <Experience />
        <Trust />
        <Founder />
      </main>
      <Footer />
    </div>
  );
}
