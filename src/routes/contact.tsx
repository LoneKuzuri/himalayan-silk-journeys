import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { pageMeta } from "@/components/Landing";
import { WhatsAppIcon, waLink } from "@/components/WhatsAppIcon";
import { SITE } from "@/lib/site-config";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Contact Our Kathmandu Office", "Contact Himavat Journeys in Kathmandu by form, WhatsApp or email. A senior travel designer replies within 12 hours.", "/contact"),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  whatsapp: z.string().trim().max(30).optional(),
  subject: z.string().trim().max(150).optional(),
  message: z.string().trim().min(1, "Please write a message").max(3000),
});

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const field = "w-full rounded-2xl border border-border bg-card px-4 py-3 outline-none focus:border-charcoal";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return setStatus("done");
    const g = (k: string) => ((f.get(k) as string) || "").trim() || undefined;
    const p = schema.safeParse({ name: g("name") ?? "", email: g("email") ?? "", whatsapp: g("whatsapp"), subject: g("subject"), message: g("message") ?? "" });
    if (!p.success) return setError(p.error.issues[0]?.message ?? "Please check the form");
    setStatus("sending");
    const { error } = await supabase.from("contact_messages").insert({ ...p.data, whatsapp: p.data.whatsapp ?? null, subject: p.data.subject ?? null });
    if (error) { setStatus("idle"); return setError("Something went wrong. Please try again or message us on WhatsApp."); }
    setStatus("done");
  }

  return (
    <div className="min-h-screen bg-ivory">
      <SiteNav />
      <main className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1fr_1.2fr]">
        <section>
          <p className="font-serif text-3xl italic">We'd love to hear from you</p>
          <h1 className="mt-2 text-5xl md:text-6xl">Contact us</h1>
          <p className="mt-6 text-lg text-muted-foreground">Every message is read by a senior travel designer, who will respond personally <strong className="text-charcoal">within 12 hours</strong>.</p>
          <dl className="mt-10 space-y-6">
            <div><dt className="text-xs font-bold uppercase tracking-[0.25em]">Kathmandu office</dt><dd className="mt-1 text-muted-foreground">{SITE.address.map((l) => <span key={l} className="block">{l}</span>)}<span className="block text-sm">{SITE.officeHours}</span></dd></div>
            <div><dt className="text-xs font-bold uppercase tracking-[0.25em]">WhatsApp</dt><dd className="mt-1"><a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-bold underline"><WhatsAppIcon className="h-4 w-4" /> {SITE.whatsappDisplay}</a></dd></div>
            <div><dt className="text-xs font-bold uppercase tracking-[0.25em]">Email</dt><dd className="mt-1"><a href={`mailto:${SITE.email}`} className="font-bold underline">{SITE.email}</a></dd></div>
            <div><dt className="text-xs font-bold uppercase tracking-[0.25em]">Telephone</dt><dd className="mt-1 text-muted-foreground">{SITE.phone}</dd></div>
          </dl>
          <Link to="/video-call" className="mt-10 inline-flex rounded-full border border-charcoal px-6 py-3 text-sm font-bold">Or schedule a video call →</Link>
        </section>
        <section className="rounded-[2rem] bg-sand p-8 md:p-10">
          {status === "done" ? (
            <div role="status" className="py-16 text-center">
              <h2 className="text-4xl">Thank you</h2>
              <p className="mt-4 text-muted-foreground">Your message has arrived. A senior travel designer will reply within 12 hours.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/video-call" className="rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-ivory">Schedule a video call</Link>
                <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-charcoal px-6 py-3 text-sm font-bold"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4" noValidate>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <h2 className="text-3xl">Send a message</h2>
              <label className="block"><span className="mb-1 block text-sm font-bold">Full name</span><input name="name" autoComplete="name" maxLength={100} className={field} /></label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block"><span className="mb-1 block text-sm font-bold">Email</span><input name="email" type="email" autoComplete="email" maxLength={255} className={field} /></label>
                <label className="block"><span className="mb-1 block text-sm font-bold">WhatsApp (optional)</span><input name="whatsapp" autoComplete="tel" maxLength={30} className={field} /></label>
              </div>
              <label className="block"><span className="mb-1 block text-sm font-bold">Subject (optional)</span><input name="subject" maxLength={150} className={field} /></label>
              <label className="block"><span className="mb-1 block text-sm font-bold">Message</span><textarea name="message" rows={6} maxLength={3000} className={field} /></label>
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              <button disabled={status === "sending"} className="w-full rounded-full bg-charcoal py-4 text-sm font-bold text-ivory disabled:opacity-60">{status === "sending" ? "Sending…" : "Send message"}</button>
              <p className="text-center text-xs text-muted-foreground">We reply within 12 hours. See our <Link to="/legal/$slug" params={{ slug: "privacy" }} className="underline">Privacy Policy</Link>.</p>
            </form>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
