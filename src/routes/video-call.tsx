import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { pageMeta } from "@/components/Landing";
import { WhatsAppIcon, waLink } from "@/components/WhatsAppIcon";
import { SITE } from "@/lib/site-config";
import founder from "@/assets/founder.jpg";

export const Route = createFileRoute("/video-call")({
  head: () => pageMeta("Schedule a Video Call with a Senior Travel Designer", "Book a private 30-minute video consultation to plan your luxury Nepal journey with a Himavat senior travel designer.", "/video-call"),
  component: VideoCall,
});

function VideoCall() {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1fr_1.2fr]">
        <section>
          <p className="font-serif text-3xl italic">A conversation, not a sales call</p>
          <h1 className="mt-2 text-5xl leading-tight md:text-6xl">Schedule a video call</h1>
          <div className="mt-8 flex items-center gap-4">
            <img src={founder} alt="Pemba Dorje, senior travel designer" width={80} height={80} loading="lazy" className="h-20 w-20 rounded-full object-cover" />
            <div><p className="font-serif text-xl">Pemba Dorje</p><p className="text-sm text-muted-foreground">Founder & senior travel designer</p></div>
          </div>
          <div className="mt-8 space-y-4 text-lg text-muted-foreground">
            <p>"I've walked these valleys for over twenty years. In thirty minutes I can tell you which season suits your party, which lodges you'll love, and how we'll manage altitude so you can simply enjoy the mountains."</p>
            <p>Bring your questions, your dates if you have them, and anyone travelling with you. There is no obligation — just honest advice.</p>
          </div>
          <ul className="mt-8 space-y-2 text-sm">
            <li>· 30 minutes on Zoom or Google Meet</li>
            <li>· Times shown in your own time zone</li>
            <li>· A written summary follows within 12 hours</li>
          </ul>
          <a href={waLink()} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 font-bold underline"><WhatsAppIcon className="h-4 w-4" /> Prefer WhatsApp?</a>
        </section>
        <section aria-label="Booking calendar" className="overflow-hidden rounded-[2rem] border border-border bg-card">
          <iframe title="Book a video call on Calendly" src={`${SITE.calendlyUrl}?hide_gdpr_banner=1`} loading="lazy" className="h-[720px] w-full" />
          <p className="border-t border-border p-4 text-center text-sm text-muted-foreground">Calendar not loading? <a href={SITE.calendlyUrl} target="_blank" rel="noreferrer" className="font-bold underline">Open it in a new tab</a> or <Link to="/contact" className="font-bold underline">send us a message</Link>.</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
