import { Link } from "@tanstack/react-router";
import { WhatsAppIcon, waLink } from "@/components/WhatsAppIcon";
import { SITE } from "@/lib/site-config";
import { FooterPanorama } from "@/components/AnimatedScenes";
import logo from "@/assets/himavat-logo.png.asset.json";
import { destinations, travelStyles } from "@/lib/landings";

export const POLICY_LINKS = [["terms", "Booking Terms"], ["cancellation", "Cancellation & Refunds"], ["weather", "Weather Contingency"], ["privacy", "Privacy Policy"]] as const;

export function SiteFooter() {
  const h = "mb-4 text-xs font-bold uppercase tracking-[0.25em] text-sun";
  return (
    <>
    <FooterPanorama />
    <footer className="bg-charcoal px-6 pb-10 pt-20 text-ivory/75">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <img src={logo.url} alt="Himavat Journeys Nepal" width={160} height={160} loading="lazy" className="h-28 w-28 rounded-2xl bg-ivory object-contain p-1" />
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
          {SITE.address.map((l) => <p key={l}>{l}</p>)}
          <p><a href={`mailto:${SITE.email}`} className="hover:text-ivory">{SITE.email}</a></p>
          <p><a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-ivory">{SITE.phone}</a></p>
          <a href={waLink()} className="inline-flex items-center gap-2 hover:text-ivory"><WhatsAppIcon className="h-4 w-4" /> WhatsApp {SITE.whatsappDisplay}</a>
        </div>
        <div className="space-y-2 text-sm">
          <p className={h}>Licenses</p>
          <p>NTB Reg. No. NTB-REG-2006-01457</p>
          <p>DOT Trekking Lic. No. DOT-TA-1874/063</p>
          <p>TAAN No. TAAN-M-1129</p>
          <Link to="/trust-center/accreditations" className="inline-block pt-2 font-bold text-ivory hover:text-sun">Verify us ↗</Link>
          <Link to="/trust-center/safety" className="block hover:text-ivory">Trust Center</Link>
          <Link to="/faq" className="block hover:text-ivory">FAQ</Link>
          <Link to="/blogs" className="block hover:text-ivory">Journal</Link>
          <Link to="/prepare" className="block hover:text-ivory">Prepare for Your Journey</Link>
          <Link to="/contact" className="block hover:text-ivory">Contact</Link>
          <Link to="/video-call" className="block hover:text-ivory">Schedule a Video Call</Link>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-4 border-t border-ivory/15 pt-8 text-xs md:flex-row">
        <p>© 2026 Himavat Journeys Pvt. Ltd.</p>
        <nav aria-label="Policies" className="flex flex-wrap gap-x-6 gap-y-2">
          {POLICY_LINKS.map(([slug, label]) => <Link key={slug} to="/legal/$slug" params={{ slug }} className="hover:text-ivory">{label}</Link>)}
        </nav>
      </div>
    </footer>
    </>
  );
}
