import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { z } from "zod";
import { Slider } from "@/components/ui/slider";
import { supabase } from "@/integrations/supabase/client";
import { WhatsAppIcon, waLink } from "@/components/WhatsAppIcon";

export const Route = createFileRoute("/design-your-journey")({
  head: () => ({
    meta: [
      { title: "Design Your Journey — Himavat Journeys" },
      { name: "description", content: "Compose a private, tailored Himalayan itinerary in four quiet steps." },
      { property: "og:title", content: "Design Your Journey — Himavat Journeys" },
      { property: "og:description", content: "Compose a private, tailored Himalayan itinerary in four quiet steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Wizard,
});

const STYLES = ["Luxury Trekking", "Heli Expeditions", "Culture & Heritage", "Wildlife Safari", "Wellness Retreat", "Multi-Country (Nepal + Bhutan/Tibet)"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December", "Flexible"];
const DIETS = ["None", "Vegetarian", "Vegan", "Gluten-free", "Dairy-free", "Halal", "Kosher", "Nut allergy"];
const FITNESS = ["Leisurely", "Moderate", "Active", "Very fit"];
const CALENDLY = "https://calendly.com/";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  whatsapp: z.string().trim().max(30),
  notes: z.string().trim().max(2000),
});

function Chip({ on, onClick, children, big }: { on: boolean; onClick: () => void; children: ReactNode; big?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on}
      className={`border text-left transition-colors ${big ? "p-6 font-serif text-xl md:text-2xl" : "px-5 py-3 text-sm"} ${on ? "border-brass bg-brass/15 text-ivory" : "border-ivory/20 text-ivory/80 hover:border-ivory/50"}`}>
      {children}
    </button>
  );
}

function Q({ label, children }: { label: string; children: ReactNode }) {
  const id = `q-${label.replace(/\W+/g, "-")}`;
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className="mb-4 text-[11px] uppercase tracking-[0.3em] text-brass">{label}</p>
      {children}
    </div>
  );
}

const input = "w-full border-b border-ivory/25 bg-transparent py-3 text-lg text-ivory outline-none placeholder:text-ivory/35 focus:border-brass";

function Wizard() {
  const [step, setStep] = useState(0);
  const [styles, setStyles] = useState<string[]>([]);
  const [duration, setDuration] = useState<number[]>([7, 12]);
  const [month, setMonth] = useState("");
  const [party, setParty] = useState(2);
  const [budget, setBudget] = useState("");
  const [diet, setDiet] = useState<string[]>([]);
  const [heli, setHeli] = useState<boolean | null>(null);
  const [guide, setGuide] = useState<boolean | null>(null);
  const [fitness, setFitness] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", whatsapp: "", notes: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) headingRef.current?.focus();
    mounted.current = true;
  }, [step, done]);

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const steps = [
    { title: "How would you like to travel?", sub: "Choose as many as appeal.", valid: styles.length > 0 },
    { title: "Shape the journey", sub: "Approximate is perfectly fine.", valid: !!month && !!budget },
    { title: "Your comforts", sub: "So every detail is ready before you arrive.", valid: !!fitness },
    { title: "Where shall we send your proposal?", sub: "A senior travel designer will prepare it personally.", valid: true },
  ];

  async function submit() {
    setError("");
    const p = contactSchema.safeParse(contact);
    if (!p.success) return setError(p.error.issues[0]?.message ?? "Please check the form");
    setSending(true);
    const { error } = await supabase.from("bespoke_trip_requests").insert({
      travel_styles: styles, duration_min: duration[0] ?? null, duration_max: duration[1] ?? null, travel_month: month, party_size: party,
      budget_tier: budget, dietary: diet.filter((d) => d !== "None"), heli_upgrade: !!heli, specialist_guide: !!guide, fitness_level: fitness,
      name: p.data.name, email: p.data.email, whatsapp: p.data.whatsapp || null, notes: p.data.notes || null,
    });
    setSending(false);
    if (error) return setError("Something went wrong. Please try again or message us on WhatsApp.");
    setDone(true);
  }

  const next = () => {
    if (!steps[step]!.valid) return setError("Please complete this step to continue.");
    setError("");
    if (step === 3) submit(); else setStep(step + 1);
  };

  return (
    <main className="flex min-h-[100svh] flex-col bg-charcoal text-ivory">
      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <Link to="/" className="font-serif text-2xl tracking-[0.18em]">HIMAVAT</Link>
        <Link to="/" className="text-[11px] uppercase tracking-[0.25em] text-ivory/60 hover:text-brass">Close</Link>
      </header>

      {done ? (
        <section role="status" className="flex flex-1 flex-col items-center justify-center px-6 pb-20 text-center">
          <div className="h-px w-16 bg-brass" />
          <p className="mt-8 text-[11px] uppercase tracking-[0.35em] text-brass">Thank you, {contact.name.split(" ")[0]}</p>
          <h1 ref={headingRef} tabIndex={-1} className="mt-6 max-w-3xl outline-none text-4xl leading-tight md:text-6xl">Your senior travel designer will send a tailored proposal within 12 hours.</h1>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="bg-brass px-8 py-4 text-[11px] uppercase tracking-[0.25em] text-ivory">Schedule a Video Call</a>
            <a href={waLink("Hello, I've just submitted a bespoke journey request.")} className="inline-flex items-center justify-center gap-2 border border-brass px-8 py-4 text-[11px] uppercase tracking-[0.25em] text-brass">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </section>
      ) : (
        <>
          <div className="mx-auto w-full max-w-3xl px-6">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-ivory/50">
              <span>Step {step + 1} of 4</span>
              <span className="text-brass">{["Style", "Details", "Comfort", "Contact"][step]}</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2" role="progressbar" aria-label="Journey builder progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of 4`}>
              {steps.map((_, i) => <div key={i} className={`h-px transition-colors duration-500 ${i <= step ? "bg-brass" : "bg-ivory/15"}`} />)}
            </div>
          </div>

          <section key={step} className="mx-auto w-full max-w-3xl flex-1 animate-in fade-in slide-in-from-bottom-4 px-6 py-14 duration-700">
            <h1 ref={headingRef} tabIndex={-1} className="text-4xl leading-tight outline-none md:text-6xl">
              <span className="sr-only">Step {step + 1} of 4: </span>{steps[step]!.title}
            </h1>
            <p className="mt-3 text-ivory/55">{steps[step]!.sub}</p>

            <div className="mt-12 space-y-10">
              {step === 0 && (
                <div role="group" aria-label="Travel styles, select all that apply" className="grid gap-3 sm:grid-cols-2">
                  {STYLES.map((s) => <Chip big key={s} on={styles.includes(s)} onClick={() => toggle(styles, setStyles, s)}>{s}</Chip>)}
                </div>
              )}

              {step === 1 && (
                <>
                  <Q label={`Duration · ${duration[0]}–${duration[1]} days`}>
                    <Slider thumbLabels={["Minimum days", "Maximum days"]} min={3} max={21} step={1} value={duration} onValueChange={setDuration} className="py-3" />
                  </Q>
                  <Q label="Preferred month">
                    <div className="flex flex-wrap gap-2">{MONTHS.map((m) => <Chip key={m} on={month === m} onClick={() => setMonth(m)}>{m}</Chip>)}</div>
                  </Q>
                  <Q label="Party size">
                    <div className="flex items-center gap-6">
                      <button type="button" aria-label="Fewer" onClick={() => setParty(Math.max(1, party - 1))} className="h-11 w-11 border border-ivory/25 text-xl">−</button>
                      <span className="w-10 text-center font-serif text-4xl" aria-live="polite" aria-label={`${party} guests`}>{party}</span>
                      <button type="button" aria-label="More" onClick={() => setParty(Math.min(30, party + 1))} className="h-11 w-11 border border-ivory/25 text-xl">+</button>
                    </div>
                  </Q>
                  <Q label="Budget tier">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Chip big on={budget === "Premium"} onClick={() => setBudget("Premium")}>Premium</Chip>
                      <Chip big on={budget === "Ultra-Luxury"} onClick={() => setBudget("Ultra-Luxury")}>Ultra-Luxury</Chip>
                    </div>
                  </Q>
                </>
              )}

              {step === 2 && (
                <>
                  <Q label="Dietary requirements">
                    <div className="flex flex-wrap gap-2">{DIETS.map((d) => <Chip key={d} on={diet.includes(d)} onClick={() => toggle(diet, setDiet, d)}>{d}</Chip>)}</div>
                  </Q>
                  <Q label="Interested in helicopter upgrades?">
                    <div className="flex gap-2"><Chip on={heli === true} onClick={() => setHeli(true)}>Yes, please</Chip><Chip on={heli === false} onClick={() => setHeli(false)}>Not necessary</Chip></div>
                  </Q>
                  <Q label="Private historian or naturalist guide?">
                    <div className="flex gap-2"><Chip on={guide === true} onClick={() => setGuide(true)}>Yes, please</Chip><Chip on={guide === false} onClick={() => setGuide(false)}>Not necessary</Chip></div>
                  </Q>
                  <Q label="Fitness level">
                    <div className="flex flex-wrap gap-2">{FITNESS.map((f) => <Chip key={f} on={fitness === f} onClick={() => setFitness(f)}>{f}</Chip>)}</div>
                  </Q>
                </>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <input className={input} aria-label="Full name" autoComplete="name" placeholder="Full name" maxLength={100} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
                  <input className={input} type="email" aria-label="Email" autoComplete="email" placeholder="Email" maxLength={255} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                  <input className={input} aria-label="WhatsApp number" autoComplete="tel" placeholder="WhatsApp number" maxLength={30} value={contact.whatsapp} onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })} />
                  <textarea className={input} rows={3} aria-label="Trip notes (optional)" placeholder="Trip notes (optional)" maxLength={2000} value={contact.notes} onChange={(e) => setContact({ ...contact, notes: e.target.value })} />
                </div>
              )}
            </div>
            {error && <p role="alert" className="mt-8 text-sm text-destructive">{error}</p>}
          </section>

          <footer className="border-t border-ivory/10">
            <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
              <button type="button" onClick={() => { setError(""); setStep(step - 1); }} disabled={step === 0}
                className="text-[11px] uppercase tracking-[0.25em] text-ivory/60 hover:text-brass disabled:invisible">← Back</button>
              <button type="button" onClick={next} disabled={sending} className="bg-brass px-10 py-4 text-[11px] uppercase tracking-[0.25em] text-ivory disabled:opacity-60">
                {step === 3 ? (sending ? "Sending…" : "Submit Request") : "Continue"}
              </button>
            </div>
          </footer>
        </>
      )}
    </main>
  );
}
