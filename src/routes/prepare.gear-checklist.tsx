import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PrepareGuide } from "@/components/PrepareGuide";
import { pageMeta } from "@/components/Landing";

export const Route = createFileRoute("/prepare/gear-checklist")({
  head: () => pageMeta("Himalaya Gear Checklist — What We Provide & What to Pack", "Interactive Nepal trekking packing list: the expedition gear we provide, and a categorised checklist of what to bring.", "/prepare/gear-checklist"),
  component: Gear,
});

const PROVIDE = [
  "Custom four-season down jacket",
  "Down sleeping bag rated to −20°C",
  "Expedition duffel bag",
  "Adjustable trekking poles",
  "Comprehensive first-aid kit",
  "Twice-daily pulse oximetry monitoring",
  "Supplemental oxygen on high routes",
  "Porter support — up to 15 kg per guest",
];

const PACK: [string, string[]][] = [
  ["Footwear", ["Broken-in waterproof hiking boots", "Lodge shoes or sandals", "3–4 pairs merino hiking socks", "Liner socks"]],
  ["Layered clothing", ["Moisture-wicking base layers (top & bottom)", "Fleece or light insulated mid-layer", "Waterproof, breathable shell jacket", "Waterproof over-trousers", "2 pairs trekking trousers", "Warm hat and sun hat", "Lightweight and insulated gloves", "Buff or neck gaiter"]],
  ["Health & personal", ["Personal prescription medication", "Sunscreen SPF 50 and lip balm", "Blister plasters", "Hand sanitiser", "Travel insurance documents (covering heli evacuation to 6,000 m)"]],
  ["Eyes & electronics", ["Glacier-grade sunglasses (category 3–4)", "Headlamp with spare batteries", "Power bank (10,000 mAh+)", "Universal adaptor (Type C/D/M)", "Phone and camera"]],
  ["Daypack & documents", ["20–30 L daypack with rain cover", "2 × 1 L water bottles", "Passport (6+ months validity)", "Two passport photos", "Copy of insurance and flight details"]],
];

const KEY = "himavat-gear-checklist";

function Gear() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try { setChecked(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { /* ignore */ }
  }, []);
  const toggle = (id: string) => setChecked((c) => {
    const n = { ...c, [id]: !c[id] };
    localStorage.setItem(KEY, JSON.stringify(n));
    return n;
  });
  const all = PACK.flatMap(([, items]) => items);
  const done = all.filter((i) => checked[i]).length;

  return (
    <PrepareGuide title="Gear checklist" intro="The expedition essentials are waiting for you in Kathmandu. Here is everything else — tick items off as you pack; your progress is saved on this device.">
      <div className="grid gap-8 md:grid-cols-2">
        <section aria-labelledby="provide" className="rounded-[2rem] bg-sand p-8">
          <h2 id="provide" className="text-3xl">We provide</h2>
          <ul className="mt-6 space-y-3">
            {PROVIDE.map((p) => <li key={p} className="flex gap-3"><span aria-hidden className="text-brass">✓</span>{p}</li>)}
          </ul>
        </section>
        <section aria-labelledby="pack" className="rounded-[2rem] border border-border p-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="pack" className="text-3xl">You pack</h2>
            <p className="text-sm font-bold" aria-live="polite">{done} / {all.length} packed</p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand"><div className="h-full bg-brass transition-all" style={{ width: `${(done / all.length) * 100}%` }} /></div>
          {PACK.map(([cat, items]) => (
            <fieldset key={cat} className="mt-6">
              <legend className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{cat}</legend>
              <ul className="mt-3 space-y-2">
                {items.map((i) => (
                  <li key={i}>
                    <label className="flex cursor-pointer items-start gap-3">
                      <input type="checkbox" checked={!!checked[i]} onChange={() => toggle(i)} className="mt-1 h-4 w-4 accent-[var(--brass)]" />
                      <span className={checked[i] ? "text-muted-foreground line-through" : ""}>{i}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          ))}
          {done > 0 && <button onClick={() => { setChecked({}); localStorage.removeItem(KEY); }} className="mt-6 text-sm font-bold underline">Reset checklist</button>}
        </section>
      </div>
    </PrepareGuide>
  );
}
