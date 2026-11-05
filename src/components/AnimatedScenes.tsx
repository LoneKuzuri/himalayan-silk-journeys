import { useRef, useState } from "react";

/** Drifting mountains, clouds and a slow sun behind the "One journey" section. */
export function MountainBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="anim-sun absolute left-1/2 top-10 h-40 w-40 -translate-x-1/2 rounded-full bg-sun/40 blur-2xl" />
      <svg className="anim-drift-slow absolute bottom-0 left-0 h-[70%] w-[200%] text-charcoal/10" viewBox="0 0 2400 400" preserveAspectRatio="none" fill="currentColor">
        <path d="M0 400 L0 260 L120 180 L220 240 L360 90 L480 220 L600 150 L760 260 L900 120 L1040 230 L1200 260 L1320 180 L1420 240 L1560 90 L1680 220 L1800 150 L1960 260 L2100 120 L2240 230 L2400 260 L2400 400Z" />
      </svg>
      <svg className="anim-drift absolute bottom-0 left-0 h-[45%] w-[200%] text-charcoal/15" viewBox="0 0 2400 300" preserveAspectRatio="none" fill="currentColor">
        <path d="M0 300 L0 200 Q150 120 300 190 T600 170 T900 200 T1200 200 Q1350 120 1500 190 T1800 170 T2100 200 T2400 200 L2400 300Z" />
      </svg>
      {[0, 1, 2].map((i) => (
        <span key={i} className="anim-cloud absolute h-10 w-40 rounded-full bg-ivory/80 blur-md" style={{ top: `${18 + i * 18}%`, animationDelay: `${i * -14}s`, animationDuration: `${38 + i * 10}s` }} />
      ))}
    </div>
  );
}

/** Founder portrait: black & white, with a colour spotlight following the cursor (or full colour on touch). */
export function ColorRevealImage({ src, alt, width, height, className = "" }: { src: string; alt: string; width: number; height: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [touched, setTouched] = useState(false);
  const mask = pos ? `radial-gradient(circle 120px at ${pos.x}px ${pos.y}px, #000 60%, transparent 100%)` : undefined;
  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerLeave={() => setPos(null)}
      onTouchStart={() => setTouched((t) => !t)}
    >
      <img src={src} alt={alt} loading="lazy" width={width} height={height} className={`aspect-[4/5] w-full object-cover grayscale transition duration-700 ${touched ? "grayscale-0" : ""}`} />
      <img
        src={src}
        alt=""
        aria-hidden
        loading="lazy"
        width={width}
        height={height}
        className="pointer-events-none absolute inset-0 aspect-[4/5] w-full object-cover transition-opacity duration-300"
        style={{ opacity: pos ? 1 : 0, WebkitMaskImage: mask, maskImage: mask }}
      />
    </div>
  );
}

/* ---------- Footer panorama ---------- */
const S = "currentColor";
const Elephant = () => (<svg viewBox="0 0 120 80" fill={S}><path d="M20 70V45c0-20 15-30 35-30s35 8 38 22c8 0 14 6 14 16 0 6-4 10-8 10 3-5 2-12-4-13v25h-10V58H40v12H30V58c-4 0-8 4-10 12z" /></svg>);
const Rhino = () => (<svg viewBox="0 0 120 70" fill={S}><path d="M8 60V38C8 22 24 14 50 14s44 6 50 18l10-14-2 20c4 2 6 6 6 10-6 2-12 0-16-2v16H88V52H34v10H22V50c-6 2-10 6-14 10z" /></svg>);
const Deer = () => (<svg viewBox="0 0 80 80" fill={S}><path d="M12 76V48c0-10 8-16 22-16h16l10-14-4-12 6 6 2-6 2 8 6-4-4 8-6 4 2 10-8 4v10l-2 30h-6V52H24v24z" /></svg>);
const Biker = () => (<svg viewBox="0 0 90 60" fill="none" stroke={S} strokeWidth="4"><circle cx="18" cy="44" r="12" /><circle cx="72" cy="44" r="12" /><path d="M18 44 38 24h22l12 20M38 24l10 20M50 14h8" /><circle cx="46" cy="8" r="5" fill={S} /></svg>);
const Moto = () => (<svg viewBox="0 0 100 64" fill={S}><circle cx="18" cy="46" r="13" fill="none" stroke={S} strokeWidth="6" /><circle cx="82" cy="46" r="13" fill="none" stroke={S} strokeWidth="6" /><path d="M18 46 40 28h26l16 18-10 0-12-12H44zM50 22l12-10 8 4-6 10zM58 6a6 6 0 1 1 0.1 0z" /></svg>);
const Trekker = () => (<svg viewBox="0 0 40 80" fill={S}><circle cx="20" cy="8" r="6" /><path d="M14 16h12l4 26-6 2-4 34h-6l2-34-6-6zM30 20l8 58h-2L28 24z" /><rect x="22" y="16" width="12" height="18" rx="3" /></svg>);
const Glider = () => (<svg viewBox="0 0 100 80" fill={S}><path d="M4 20Q50-8 96 20l-6 6Q50 4 10 26z" /><path d="M14 24 48 62M86 24 52 62" stroke={S} strokeWidth="1" /><circle cx="50" cy="64" r="5" /><path d="M46 68h8l-2 10h-4z" /></svg>);
const Eagle = () => (<svg viewBox="0 0 100 40" fill={S}><path d="M0 18Q25 2 46 18L50 14l4 4Q75 2 100 18 76 12 56 24l-6 8-6-8Q24 12 0 18z" /></svg>);

export function FooterPanorama() {
  return (
    <div aria-hidden className="relative h-56 overflow-hidden bg-ivory sm:h-72">
      <div className="anim-sun absolute right-[15%] top-6 h-20 w-20 rounded-full bg-sun/70" />
      <svg className="absolute bottom-16 left-0 h-40 w-full text-charcoal/20" viewBox="0 0 1200 200" preserveAspectRatio="none" fill="currentColor"><path d="M0 200V120L120 50l80 60 120-90 110 100 90-50 140 80 120-100 130 90 100-40 120 70 70-30v140z" /><path d="M300 30l20 18 20-10zM640 10l20 22 22-8z" className="text-ivory" fill="currentColor" /></svg>
      <svg className="absolute bottom-0 left-0 h-28 w-full text-brass/30" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="currentColor"><path d="M0 120V60Q300 0 600 50T1200 40v80z" /></svg>
      <svg className="absolute bottom-0 left-0 h-16 w-full text-charcoal" viewBox="0 0 1200 60" preserveAspectRatio="none" fill="currentColor"><path d="M0 60V30Q300 0 600 24T1200 20v40z" /></svg>

      <div className="anim-fly absolute top-6 w-14 text-charcoal"><Eagle /></div>
      <div className="anim-glide absolute top-4 w-16 text-brass"><Glider /></div>
      <div className="anim-walk-l absolute bottom-10 w-20 text-charcoal sm:w-28"><Elephant /></div>
      <div className="anim-walk-r absolute bottom-10 w-20 text-charcoal sm:w-24" style={{ animationDelay: "-12s" }}><Rhino /></div>
      <div className="anim-graze absolute bottom-11 right-[22%] w-12 text-charcoal sm:w-16"><Deer /></div>
      <div className="anim-ride absolute bottom-14 w-12 text-charcoal sm:w-14"><Biker /></div>
      <div className="anim-ride-fast absolute bottom-12 w-14 text-charcoal sm:w-16"><Moto /></div>
      <div className="anim-walk-r absolute bottom-24 flex gap-1 text-charcoal/80" style={{ animationDuration: "60s", animationDelay: "-30s" }}><span className="w-4"><Trekker /></span><span className="w-4"><Trekker /></span></div>
    </div>
  );
}
