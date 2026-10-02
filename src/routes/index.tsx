import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { journeys } from "@/lib/journeys";
import hero from "@/assets/hero.jpg";
import dining from "@/assets/dining.jpg";
import suite from "@/assets/suite.jpg";
import heli from "@/assets/heli.jpg";
import sherpa from "@/assets/sherpa.jpg";
import founder from "@/assets/founder.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Himavat Journeys — Luxury Private Himalayan Journeys in Nepal" },
      { name: "description", content: "Private departures, boutique mountain lodges, helicopter connectivity and WFR-trained senior guides across Nepal." },
      { property: "og:title", content: "Himavat Journeys — The Himalayas, in Comfort" },
      { property: "og:description", content: "Private luxury journeys through Everest, Annapurna, Mustang, Chitwan and Kathmandu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA = "https://wa.me/9779800000000";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Divider() {
  return <div className="mx-auto h-px w-full max-w-6xl bg-brass/50" />;
}

function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p className={`text-[11px] uppercase tracking-[0.35em] ${light ? "text-brass" : "text-brass"}`}>{children}</p>;
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [
    ["Circuits", "#circuits"],
    ["Styles of Travel", "#experience"],
    ["Trust Center", "#trust"],
  ];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? "bg-charcoal/95 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 text-ivory">
        <a href="#top" className="leading-none">
          <span className="font-serif text-2xl tracking-[0.18em]">HIMAVAT</span>
          <span className="block text-[9px] uppercase tracking-[0.5em] text-brass">Journeys · Nepal</span>
        </a>
        <nav className="hidden items-center gap-9 text-[12px] uppercase tracking-[0.2em] lg:flex">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="text-ivory/80 transition-colors hover:text-brass">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden text-[12px] tracking-[0.2em] text-ivory/70 sm:inline">USD $</span>
          <Link to="/design-your-journey" className="hidden bg-brass px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory transition-opacity hover:opacity-90 md:inline-block">Design Your Journey</Link>
          <a href={WA} aria-label="Chat on WhatsApp" className="text-ivory/80 hover:text-brass"><WhatsAppIcon /></a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="flex flex-col gap-1.5 lg:hidden">
            <span className="h-px w-6 bg-ivory" /><span className="h-px w-6 bg-ivory" />
          </button>
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-6 border-t border-brass/30 px-6 py-8 text-sm uppercase tracking-[0.2em] text-ivory lg:hidden">
          {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <Link to="/design-your-journey" className="bg-brass px-5 py-3 text-center text-xs">Design Your Journey</Link>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const sel = "w-full bg-transparent text-sm text-charcoal outline-none appearance-none cursor-pointer";
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <img src={hero} alt="Sunrise over the Himalaya from a lodge balcony" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/20 to-charcoal/70" />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-24 text-center text-ivory">
        <Eyebrow>Private Himalayan Journeys</Eyebrow>
        <h1 className="mt-6 text-5xl leading-[1.05] md:text-7xl lg:text-8xl">
          The Himalaya,<br /><em className="font-light">experienced in comfort.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-ivory/85 md:text-lg">
          Wake to first light on Everest from a heated suite. Boutique lodges, private guides and helicopter connections — composed around you.
        </p>
        <form
          onSubmit={(e) => { e.preventDefault(); document.getElementById("circuits")?.scrollIntoView({ behavior: "smooth" }); }}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-1 bg-ivory/95 text-left shadow-2xl backdrop-blur md:grid-cols-[1fr_1fr_1fr_auto]"
        >
          {[
            ["Destination", ["Everest", "Annapurna", "Upper Mustang", "Chitwan", "Kathmandu Valley"]],
            ["Duration", ["4–6 days", "7–10 days", "11+ days"]],
            ["Travel Month", ["October", "November", "December", "March", "April", "May"]],
          ].map(([label, opts]) => (
            <label key={label as string} className="border-b border-border px-6 py-4 md:border-b-0 md:border-r">
              <span className="block text-[10px] uppercase tracking-[0.25em] text-brass">{label as string}</span>
              <select className={sel} defaultValue="">
                <option value="" disabled>Any</option>
                {(opts as string[]).map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          ))}
          <button className="bg-charcoal px-8 py-5 text-[11px] uppercase tracking-[0.25em] text-ivory transition-colors hover:bg-brass">Explore</button>
        </form>
      </div>
    </section>
  );
}

const pillars = [
  { t: "Guaranteed Private Departures", d: "Your party only. Your dates. No shared groups.", icon: <path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" /> },
  { t: "Boutique Lodge Network", d: "Handpicked mountain lodges with heated suites.", icon: <path d="M3 20h18M5 20V10l7-6 7 6v10M10 20v-5h4v5" /> },
  { t: "Helicopter Connectivity", d: "Scenic transfers that turn days of walking into minutes.", icon: <path d="M3 6h18M12 6v4M6 10h10a3 3 0 0 1 0 6H9l-3-6zM8 20h10" /> },
  { t: "WFR-Trained Guides & Medical Standby", d: "Senior guides with Wilderness First Responder certification.", icon: <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3zM12 9v6M9 12h6" /> },
];

function Pillars() {
  return (
    <section className="bg-ivory px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <div key={p.t} className="reveal text-center" style={{ transitionDelay: `${i * 120}ms` }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto h-10 w-10 text-brass">{p.icon}</svg>
            <h3 className="mt-6 text-xl leading-snug">{p.t}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Journeys() {
  return (
    <section id="circuits" className="scroll-mt-20 bg-ivory px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Circuits</Eyebrow>
            <h2 className="mt-4 text-4xl md:text-6xl">Signature Journeys</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">Five itineraries refined over two decades — each a starting point, tailored entirely to your party.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {journeys.map((j, i) => (
            <Link
              key={j.slug}
              to="/journeys/$slug"
              params={{ slug: "everest-luxury-lodge-heli-trek" }}
              className={`reveal group relative block overflow-hidden ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
              style={{ transitionDelay: `${(i % 3) * 120}ms` }}
            >
              <div className={`relative overflow-hidden ${i < 2 ? "aspect-[4/3]" : "aspect-[3/4]"}`}>
                <img src={j.image} alt={j.title} loading="lazy" width={1024} height={1280} className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent" />
                <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                  <span className="border border-ivory/50 bg-charcoal/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ivory backdrop-blur">{j.grade}</span>
                  {j.heli && <span className="bg-brass px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ivory">Heli Included</span>}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brass">{j.region}</p>
                  <h3 className="mt-2 text-2xl leading-tight md:text-3xl">{j.title}</h3>
                  <div className="mt-4 flex items-center justify-between border-t border-ivory/25 pt-4 text-xs tracking-wider text-ivory/80">
                    <span>{j.days} · Max {j.altitude}</span>
                    <span className="font-serif text-lg text-ivory">From {j.from}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Builder() {
  const steps = [
    ["I", "Choose Interest", "Summits, wildlife, culture or quiet restoration."],
    ["II", "Set Duration", "From a long weekend to a fortnight at altitude."],
    ["III", "Receive Tailored Itinerary", "A private proposal from your journey designer within 48 hours."],
  ];
  return (
    <section className="bg-charcoal px-6 py-28 text-ivory">
      <div className="mx-auto max-w-6xl text-center">
        <div className="reveal">
          <Eyebrow>Bespoke</Eyebrow>
          <h2 className="mt-4 text-4xl md:text-6xl">Design Your Journey</h2>
        </div>
        <div className="mt-20 grid gap-14 md:grid-cols-3 md:gap-0">
          {steps.map(([n, t, d], i) => (
            <div key={t} className="reveal relative px-8" style={{ transitionDelay: `${i * 150}ms` }}>
              {i > 0 && <span className="absolute left-0 top-8 hidden h-px w-1/4 -translate-x-1/2 bg-brass/50 md:block" />}
              <span className="font-serif text-6xl italic text-brass">{n}</span>
              <h3 className="mt-6 text-2xl">{t}</h3>
              <p className="mt-3 text-sm text-ivory/65">{d}</p>
            </div>
          ))}
        </div>
        <Link to="/design-your-journey" className="reveal mt-20 inline-block border border-brass px-10 py-4 text-[11px] uppercase tracking-[0.3em] text-brass transition-colors hover:bg-brass hover:text-ivory">Begin the Journey Builder</Link>
      </div>
    </section>
  );
}

function Experience() {
  const items = [
    { img: dining, c: "Fine dining at 3,800 m", d: "Seasonal tasting menus by lodge chefs, paired with views of the Khumbu.", cls: "md:col-span-7 aspect-[4/3]" },
    { img: suite, c: "Heated suites", d: "Wood stoves, down duvets and en-suite bathrooms above the treeline.", cls: "md:col-span-5 aspect-[4/5] md:mt-24" },
    { img: heli, c: "Private heli transfers", d: "Scheduled around weather windows by experienced mountain pilots.", cls: "md:col-span-5 aspect-[4/5]" },
    { img: sherpa, c: "Sherpa heritage", d: "Private audiences in monasteries and family homes, by invitation.", cls: "md:col-span-7 aspect-[4/3] md:mt-24" },
  ];
  return (
    <section id="experience" className="scroll-mt-20 bg-ivory px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow>Styles of Travel</Eyebrow>
          <h2 className="mt-4 text-4xl md:text-6xl">The Himalayan Luxury Experience</h2>
          <p className="mt-6 text-muted-foreground">Altitude without austerity. Every detail considered, from the thread count to the oxygen saturation.</p>
        </div>
        <div className="mt-20 grid gap-10 md:grid-cols-12">
          {items.map((it) => (
            <figure key={it.c} className={`reveal ${it.cls.split(" ").filter((c) => c.startsWith("md:")).join(" ")}`}>
              <div className={`overflow-hidden ${it.cls.split(" ").find((c) => c.startsWith("aspect"))}`}>
                <img src={it.img} alt={it.c} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-5 flex gap-4">
                <span className="mt-3 h-px w-10 shrink-0 bg-brass" />
                <div>
                  <p className="font-serif text-2xl">{it.c}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{it.d}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Badge({ top, main, sub }: { top: string; main: string; sub: string }) {
  return (
    <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-brass/60 text-center">
      <span className="text-[9px] uppercase tracking-[0.25em] text-brass">{top}</span>
      <span className="mt-1 font-serif text-lg leading-tight">{main}</span>
      <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">{sub}</span>
    </div>
  );
}

function Trust() {
  const quotes = [
    ["The helicopter connections were seamless, and when weather closed in at Lukla our guide had a plan before we'd even asked. We never felt anything but cared for.", "Eleanor W.", "United Kingdom"],
    ["Our lodge at Kongde was the most extraordinary room I have slept in. Discreet, professional, deeply knowledgeable people.", "Marcus & Ingrid H.", "Switzerland"],
  ];
  return (
    <section id="trust" className="scroll-mt-20 bg-secondary px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="reveal text-center">
          <Eyebrow>Trust Center</Eyebrow>
          <h2 className="mt-4 text-4xl md:text-5xl">Licensed, reviewed, accountable</h2>
        </div>
        <div className="reveal mt-14 flex flex-wrap justify-center gap-8">
          <Badge top="TripAdvisor" main="Travelers' Choice" sub="2026" />
          <Badge top="Nepal Tourism Board" main="Licensed Operator" sub="Reg. No. 0000/080" />
          <Badge top="TAAN" main="Member Agency" sub="Lic. No. 0000" />
        </div>
        <p className="reveal mx-auto mt-12 max-w-2xl text-center text-sm text-muted-foreground">
          Government-licensed senior guides with Wilderness First Responder certification accompany every departure. Should a medical concern arise, we coordinate priority helicopter evacuation at the earliest flyable window, supported by 24-hour operations in Kathmandu.
        </p>
        <div className="mt-20 grid gap-12 md:grid-cols-2">
          {quotes.map(([q, n, c]) => (
            <blockquote key={n} className="reveal border-l border-brass pl-8">
              <p className="font-serif text-2xl italic leading-snug">“{q}”</p>
              <footer className="mt-6 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{n} · {c}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="bg-ivory px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <div className="reveal aspect-[4/5] overflow-hidden">
          <img src={founder} alt="Founder portrait" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
        </div>
        <div className="reveal">
          <Eyebrow>A Personal Promise</Eyebrow>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">“Every journey carries my name. I take that personally.”</h2>
          <div className="mt-8 space-y-5 text-muted-foreground">
            <p>I grew up beneath these mountains and spent twenty years guiding in them before founding Himavat. I built this company for travelers who want the Himalaya's grandeur without surrendering comfort — or peace of mind.</p>
            <p>I review every itinerary before it is sent, I know every lodge owner by name, and my number is in every guest's phone. If something is not right, I want to hear it from you directly.</p>
          </div>
          <p className="mt-10 font-serif text-3xl italic">Pemba Dorje</p>
          <p className="text-[11px] uppercase tracking-[0.25em] text-brass">Founder & Managing Director</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal px-6 pt-24 pb-10 text-ivory/75">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl tracking-[0.18em] text-ivory">HIMAVAT</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.5em] text-brass">Journeys · Nepal</p>
          <p className="mt-6 max-w-xs text-sm">Private, comfort-led Himalayan journeys since 2006.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-brass">Contact</p>
          <p>Lazimpat, Kathmandu 44600, Nepal</p>
          <p><a href="mailto:journeys@himavat.com" className="hover:text-brass">journeys@himavat.com</a></p>
          <p>+977 1 400 0000</p>
          <a href={WA} className="inline-flex items-center gap-2 hover:text-brass"><WhatsAppIcon className="h-4 w-4" /> WhatsApp +977 980 000 0000</a>
        </div>
        <div className="space-y-2 text-sm">
          <p className="mb-4 text-[11px] uppercase tracking-[0.3em] text-brass">Licenses</p>
          <p>Nepal Tourism Board Reg. No. 0000/080</p>
          <p>Dept. of Tourism Trekking Agency Lic. No. 0000</p>
          <p>TAAN Membership No. 0000</p>
        </div>
      </div>
      <div className="mx-auto mt-20 flex max-w-6xl flex-col justify-between gap-4 border-t border-brass/30 pt-8 text-xs md:flex-row">
        <p>© 2026 Himavat Journeys Pvt. Ltd.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-brass">Privacy</a>
          <a href="#" className="hover:text-brass">Terms & Conditions</a>
          <a href="#" className="hover:text-brass">Booking Policy</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  useReveal();
  return (
    <main className="bg-ivory">
      <Nav />
      <Hero />
      <Pillars />
      <Divider />
      <Journeys />
      <Builder />
      <Experience />
      <Divider />
      <Trust />
      <Founder />
      <Footer />
    </main>
  );
}
