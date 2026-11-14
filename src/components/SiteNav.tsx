import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CURRENCIES, useCurrency, type Currency } from "@/lib/currency";
import { WhatsAppIcon, waLink, waButtonClass } from "@/components/WhatsAppIcon";
import { destinations, travelStyles } from "@/lib/landings";
import logo from "@/assets/himavat-logo.png.asset.json";

export function CurrencySelect({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <span className={`relative inline-flex ${className}`}>
    <select
      aria-label="Currency"
      value={currency}
      onChange={(e) => setCurrency(e.target.value as Currency)}
      className="w-full cursor-pointer appearance-none rounded-full border border-border bg-transparent py-2 pl-3 pr-7 text-sm font-semibold outline-none [-webkit-appearance:none]"
    >
      {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
        <option key={c} value={c} className="text-charcoal">{c} {CURRENCIES[c].symbol}</option>
      ))}
    </select>
    <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs">▾</span>
    </span>
  );
}

type Item = { label: string; href: string };
type Group = { label: string; href?: string; items?: Item[] };

const groups: Group[] = [
  { label: "Destinations", items: [...destinations.map((d) => ({ label: d.name, href: `/destinations/${d.slug}` })), { label: "All circuits", href: "/circuits" }] },
  { label: "Styles", items: [...travelStyles.map((s) => ({ label: s.name, href: `/styles/${s.slug}` })), { label: "All styles", href: "/styles" }] },
  { label: "Trust & Prepare", items: [
    { label: "Safety & Medical", href: "/trust-center/safety" },
    { label: "Our Guides", href: "/trust-center/guides" },
    { label: "Accreditations", href: "/trust-center/accreditations" },
    { label: "Prepare for Your Journey", href: "/prepare" },
    { label: "FAQ", href: "/faq" },
  ] },
  { label: "Journal", href: "/blogs" },
  { label: "Contact", items: [
    { label: "Contact us", href: "/contact" },
    { label: "Schedule a video call", href: "/video-call" },
  ] },
];

function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2 leading-none" aria-label="Himavat Journeys home">
      <img src={logo.url} alt="" width={56} height={56} className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
      <span className="hidden sm:block">
        <span className="block font-serif text-xl font-semibold tracking-tight">Himavat</span>
        <span className="block text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Journeys · Nepal</span>
      </span>
    </Link>
  );
}

export function SiteNav(_: { transparent?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-border bg-ivory/95 backdrop-blur [-webkit-backdrop-filter:blur(8px)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 text-charcoal sm:h-20 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 text-[14px] font-semibold lg:flex">
          {groups.map((g) => g.href ? (
            <Link key={g.label} to={g.href} className="rounded-full px-3 py-2 text-charcoal/75 hover:bg-sand hover:text-charcoal">{g.label}</Link>
          ) : (
            <div key={g.label} className="group relative">
              <button className="flex items-center gap-1 rounded-full px-3 py-2 text-charcoal/75 hover:bg-sand hover:text-charcoal group-focus-within:bg-sand" aria-haspopup="true">
                {g.label}<svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3 transition-transform group-hover:rotate-180"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
              <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul className="min-w-60 rounded-2xl border border-border bg-ivory p-2 shadow-xl">
                  {g.items!.map((i) => (
                    <li key={i.href}><Link to={i.href} className="block rounded-xl px-3 py-2 text-sm text-charcoal/80 hover:bg-sand hover:text-charcoal">{i.label}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <CurrencySelect className="hidden md:block" />
          <a href={waLink()} aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" className={`${waButtonClass} h-11 w-11`}><WhatsAppIcon /></a>
          <Link to="/design-your-journey" className="hidden items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-ivory hover:opacity-90 md:inline-flex">Design your journey <span aria-hidden>↗</span></Link>
          <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-border lg:hidden">
            <span className="h-px w-5 bg-charcoal" /><span className="h-px w-5 bg-charcoal" /><span className="h-px w-5 bg-charcoal" />
          </button>
        </div>
      </div>

      {open && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ivory text-charcoal lg:hidden">
          <div className="flex h-16 items-center justify-between border-b border-border px-4 sm:h-20 sm:px-6">
            <Logo />
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-xl">×</button>
          </div>
          <nav aria-label="Mobile" className="flex-1 px-4 py-4 sm:px-6">
            {groups.map((g) => g.href ? (
              <Link key={g.label} to={g.href} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-serif text-2xl">{g.label}</Link>
            ) : (
              <div key={g.label} className="border-b border-border">
                <button onClick={() => setSub(sub === g.label ? null : g.label)} aria-expanded={sub === g.label} className="flex w-full items-center justify-between py-4 font-serif text-2xl">
                  {g.label}<span aria-hidden className={`text-brass transition-transform ${sub === g.label ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className={`grid transition-all duration-300 ${sub === g.label ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"}`}>
                  <ul className="overflow-hidden">
                    {g.items!.map((i) => <li key={i.href}><Link to={i.href} onClick={() => setOpen(false)} className="block py-2 pl-2 text-charcoal/75">{i.label}</Link></li>)}
                  </ul>
                </div>
              </div>
            ))}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CurrencySelect />
              <Link to="/design-your-journey" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-charcoal px-5 py-3 text-center text-sm font-bold text-ivory">Design your journey ↗</Link>
            </div>
          </nav>
        </div>,
        document.body,
      )}
    </header>
  );
}
