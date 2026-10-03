import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CURRENCIES, useCurrency, type Currency } from "@/lib/currency";
import { WhatsAppIcon, waLink } from "@/components/WhatsAppIcon";

export function CurrencySelect({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <select
      aria-label="Currency"
      value={currency}
      onChange={(e) => setCurrency(e.target.value as Currency)}
      className={`cursor-pointer bg-transparent text-[12px] tracking-[0.2em] outline-none ${className}`}
    >
      {(Object.keys(CURRENCIES) as Currency[]).map((c) => (
        <option key={c} value={c} className="text-charcoal">{c} {CURRENCIES[c].symbol}</option>
      ))}
    </select>
  );
}

const links = [
  { label: "Circuits", to: "/circuits" },
  { label: "Styles of Travel", to: "/", hash: "experience" },
  { label: "Trust Center", to: "/trust-center/safety" },
] as const;

export function SiteNav({ transparent = false }: { transparent?: boolean }) {
  const [solid, setSolid] = useState(!transparent);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!transparent) return;
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, [transparent]);

  return (
    <header className={`${transparent ? "fixed" : "sticky"} inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? "bg-charcoal/95 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 text-ivory">
        <Link to="/" className="leading-none">
          <span className="font-serif text-2xl tracking-[0.18em]">HIMAVAT</span>
          <span className="block text-[9px] uppercase tracking-[0.5em] text-brass">Journeys · Nepal</span>
        </Link>
        <nav className="hidden items-center gap-9 text-[12px] uppercase tracking-[0.2em] lg:flex">
          {links.map((l) => (
            <Link key={l.label} to={l.to} {..."hash" in l ? { hash: l.hash } : {}} className="text-ivory/80 transition-colors hover:text-brass" activeProps={{ className: "text-brass" }} activeOptions={{ exact: l.to === "/" }}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <CurrencySelect className="hidden text-ivory/80 sm:block" />
          <Link to="/design-your-journey" className="hidden bg-brass px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory transition-opacity hover:opacity-90 md:inline-block">Design Your Journey</Link>
          <a href={waLink()} aria-label="Chat on WhatsApp" className="text-ivory/80 hover:text-brass"><WhatsAppIcon /></a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="flex flex-col gap-1.5 lg:hidden">
            <span className="h-px w-6 bg-ivory" /><span className="h-px w-6 bg-ivory" />
          </button>
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-6 border-t border-brass/30 px-6 py-8 text-sm uppercase tracking-[0.2em] text-ivory lg:hidden">
          {links.map((l) => <Link key={l.label} to={l.to} {..."hash" in l ? { hash: l.hash } : {}} onClick={() => setOpen(false)}>{l.label}</Link>)}
          <CurrencySelect className="text-ivory sm:hidden" />
          <Link to="/design-your-journey" className="bg-brass px-5 py-3 text-center text-xs">Design Your Journey</Link>
        </div>
      )}
    </header>
  );
}
