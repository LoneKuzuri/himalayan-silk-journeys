import { Link } from "@tanstack/react-router";
import { WhatsAppIcon, waLink } from "@/components/WhatsAppIcon";
import { destinations, travelStyles } from "@/lib/landings";

export function SiteFooter() {
  const h = "mb-4 text-xs font-bold uppercase tracking-[0.25em] text-sun";
  return (
    <footer className="bg-charcoal px-6 pb-10 pt-20 text-ivory/75">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <p className="font-serif text-3xl font-semibold text-ivory">Himavat</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-sun">Journeys · Nepal</p>
          <p className="mt-6 max-w-xs text-sm">Private, comfort-led Himalayan journeys since 2006.</p>
        </div>
        <nav aria-label="Destinations" className="space-y-2 text-sm">
          <p className={h}>Destinations</p>
          {destinations.map((d) => <Link key={d.slug} to="/destinations/$slug" params={{ slug: d.slug }} className="block hover:text-ivory">{d.name}</Link>)}
          <Link to="/circuits" className="block hover:text-ivory">All circuits</Link>
        </nav>
        <nav aria-label="Styles of travel" className="space-y-2 text-sm">
          <p className={h}>Styles of Travel</p>
          {travelStyles.map((s) => <Link key={s.slug} to="/styles/$slug" params={{ slug: s.slug }} className="block hover:text-ivory">{s.name}</Link>)}
          <Link to="/design-your-journey" className="block hover:text-ivory">Design Your Journey</Link>
        </nav>
        <div className="space-y-2 text-sm">
          <p className={h}>Contact</p>
          <p>Lazimpat, Kathmandu 44600, Nepal</p>
          <p><a href="mailto:journeys@himavat.com" className="hover:text-ivory">journeys@himavat.com</a></p>
          <p><a href="tel:+97714000000" className="hover:text-ivory">+977 1 400 0000</a></p>
          <a href={waLink()} className="inline-flex items-center gap-2 hover:text-ivory"><WhatsAppIcon className="h-4 w-4" /> WhatsApp +977 980 000 0000</a>
        </div>
        <div className="space-y-2 text-sm">
          <p className={h}>Licenses</p>
          <p>NTB Reg. No. NTB-REG-2006-01457</p>
          <p>DOT Trekking Lic. No. DOT-TA-1874/063</p>
          <p>TAAN No. TAAN-M-1129</p>
          <Link to="/trust-center/accreditations" className="inline-block pt-2 font-bold text-ivory hover:text-sun">Verify us ↗</Link>
          <Link to="/trust-center/safety" className="block hover:text-ivory">Trust Center</Link>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-4 border-t border-ivory/15 pt-8 text-xs md:flex-row">
        <p>© 2026 Himavat Journeys Pvt. Ltd.</p>
        <div className="flex gap-6">
          <Link to="/legal/$slug" params={{ slug: "privacy" }} className="hover:text-ivory">Privacy</Link>
          <Link to="/legal/$slug" params={{ slug: "terms" }} className="hover:text-ivory">Terms & Conditions</Link>
          <Link to="/legal/$slug" params={{ slug: "booking-policy" }} className="hover:text-ivory">Booking Policy</Link>
        </div>
      </div>
    </footer>
  );
}
