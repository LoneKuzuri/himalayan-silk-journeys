import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CURRENCIES, useCurrency, type Currency } from "@/lib/currency";
import { WhatsAppIcon, waLink, waButtonClass } from "@/components/WhatsAppIcon";

export function CurrencySelect({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <select
      aria-label="Currency"
      value={currency}
      onChange={(e) => setCurrency(e.target.value as Currency)}
      className={`cursor-pointer rounded-full border border-border bg-transparent px-3 py-2 text-sm font-semibold outline-none ${className}`}
    >
      {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
        <option key={c} value={c} className="text-charcoal">{c} {CURRENCIES[c].symbol}</option>
      ))}
    </select>
  );
}

const links = [
  { label: "Circuits", to: "/destinations" },
  { label: "Styles of Travel", to: "/styles" },
  { label: "Trust Center", to: "/trust-center/safety" },
  { label: "Prepare", to: "/prepare" },
  { label: "Journal", to: "/blogs" },
  { label: "FAQ", to: "/faq" },
  { label: "Video Call", to: "/video-call" },
  { label: "Contact", to: "/contact" },
  { label: "Design Your Journey", to: "/design-your-journey" },
] as const;

/** Light cream header used on every page. `transparent` is kept for API compatibility. */
export function SiteNav(_: { transparent?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-border bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 text-charcoal">
        <Link to="/" className="flex items-center gap-3 leading-none">
          <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/40 bg-sand">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-charcoal" fill="currentColor"><path d="M2 19 9 7l4 6 2-3 7 9H2z" /></svg>
          </span>
          <span>
            <span className="block font-serif text-2xl font-semibold tracking-tight">Himavat</span>
            <span className="block text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Journeys · Nepal</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 text-[14px] font-semibold xl:flex">
          {links.slice(0, 8).map((l) => (
            <Link key={l.label} to={l.to} className="text-charcoal/75 transition-colors hover:text-charcoal" activeProps={{ className: "!text-charcoal" }} >{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <CurrencySelect className="hidden sm:block" />
          <a href={waLink()} aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" className={`${waButtonClass} h-11 w-11`}><WhatsAppIcon /></a>
          <Link to="/design-your-journey" className="hidden items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-ivory transition-opacity hover:opacity-90 md:inline-flex">Design your journey <span aria-hidden>↗</span></Link>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-border xl:hidden">
            <span className="h-px w-5 bg-charcoal" /><span className="h-px w-5 bg-charcoal" />
          </button>
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-5 border-t border-border px-6 py-8 font-semibold text-charcoal xl:hidden">
          {links.map((l) => <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>)}
          <CurrencySelect className="self-start sm:hidden" />
        </div>
      )}
    </header>
  );
}
