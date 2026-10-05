import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { WhatsAppIcon, waLink, waButtonClass } from "@/components/WhatsAppIcon";
import { SITE } from "@/lib/site-config";

export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 240);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" tabIndex={show ? 0 : -1}
      className={`${waButtonClass} wa-float fixed bottom-6 right-6 z-40 h-14 w-14 transition-all duration-500 print:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

const KEY = "himavat-cookie-consent";
type Consent = "accepted" | "declined";

function loadGA() {
  if (document.getElementById("ga4")) return;
  const s = document.createElement("script");
  s.id = "ga4"; s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.ga4Id}`;
  document.head.appendChild(s);
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag("js", new Date());
  w.gtag("config", SITE.ga4Id, { anonymize_ip: true });
}

/** GDPR-style banner: analytics only load after the visitor accepts. */
export function CookieBanner() {
  const [state, setState] = useState<Consent | null | "unknown">("unknown");
  useEffect(() => {
    const v = localStorage.getItem(KEY) as Consent | null;
    setState(v);
    if (v === "accepted") loadGA();
  }, []);
  const choose = (v: Consent) => { localStorage.setItem(KEY, v); setState(v); if (v === "accepted") loadGA(); };
  if (state !== null) return null;
  return (
    <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-[1.5rem] border border-border bg-ivory p-6 shadow-2xl print:hidden md:right-24">
      <p className="font-serif text-xl">Your privacy</p>
      <p className="mt-2 text-sm text-muted-foreground">We use essential cookies to run this site and, with your permission, analytics cookies to understand how it is used. Read our <Link to="/legal/$slug" params={{ slug: "privacy" }} className="font-bold text-charcoal underline">Privacy Policy</Link>.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={() => choose("accepted")} className="rounded-full bg-charcoal px-6 py-2.5 text-sm font-bold text-ivory">Accept</button>
        <button onClick={() => choose("declined")} className="rounded-full border border-charcoal px-6 py-2.5 text-sm font-bold">Decline</button>
      </div>
    </div>
  );
}
