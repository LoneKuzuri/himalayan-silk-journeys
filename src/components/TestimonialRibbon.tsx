const reviews = [
  { q: "The helicopter connections were seamless, and when weather closed in at Lukla our guide had a plan before we'd even asked.", n: "Eleanor W.", c: "United Kingdom", t: "Everest Luxury Lodge & Heli Trek", d: "Nov 2025" },
  { q: "Our lodge at Kongde was the most extraordinary room I have slept in. Discreet, deeply knowledgeable people.", n: "Marcus & Ingrid H.", c: "Switzerland", t: "Everest Luxury Lodge & Heli Trek", d: "Oct 2025" },
  { q: "Walking into Lo Manthang with our historian felt like stepping into another century.", n: "David R.", c: "USA", t: "Upper Mustang Heli & 4WD", d: "Sep 2025" },
  { q: "We saw three rhinos and a tiger's fresh tracks on our first morning. The naturalist was superb.", n: "Charlotte & Ben K.", c: "Australia", t: "Royal Chitwan Wildlife Safari", d: "Feb 2026" },
  { q: "Gentle days, beautiful lodges, and Machhapuchhre from our balcony every morning. Perfect for our family.", n: "Sophie L.", c: "France", t: "Annapurna Foothills Circuit", d: "Mar 2026" },
  { q: "Private access to Patan Museum before opening was a highlight of years of travel.", n: "James & Aiko T.", c: "Singapore", t: "Kathmandu Heritage & Wellness", d: "Jan 2026" },
];

/** Infinite right-to-left ribbon; pauses on hover/focus; static under reduced motion. */
export function TestimonialRibbon() {
  const set = [...reviews, ...reviews];
  return (
    <div className="ribbon group relative overflow-hidden" aria-label="Guest testimonials">
      <ul className="ribbon-track flex w-max gap-5 py-2">
        {set.map((r, i) => (
          <li key={i} aria-hidden={i >= reviews.length} className="w-[340px] shrink-0 rounded-[2rem] bg-ivory p-7 shadow-sm">
            <p aria-label="5 out of 5 stars" className="text-sun">★★★★★</p>
            <p className="mt-3 font-serif text-lg leading-snug">“{r.q}”</p>
            <p className="mt-5 text-sm font-bold">{r.n} <span className="font-normal text-muted-foreground">· {r.c}</span></p>
            <p className="text-xs text-muted-foreground">{r.t} · {r.d}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
