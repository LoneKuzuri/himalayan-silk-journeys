import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { TourDetail, Day } from "@/lib/tours";
import { FULL_MONTHS, seasonForMonth, selectItineraryDay } from "@/lib/tour-experience";

function DayDetails({ day: d }: { day: Day }) {
  return <div className="grid gap-8 py-6 md:grid-cols-2">
    <div className="min-w-0">
      <dl className="grid grid-cols-3 gap-3 border-y border-border py-4 text-center">
        <div><dt className="text-xs text-muted-foreground">Gain</dt><dd className="font-serif text-lg">+{d.gain} m</dd></div>
        <div><dt className="text-xs text-muted-foreground">Loss</dt><dd className="font-serif text-lg">−{d.loss} m</dd></div>
        <div><dt className="text-xs text-muted-foreground">Walking</dt><dd className="font-serif text-lg">{d.hours}</dd></div>
      </dl>
      <ul className="mt-5 space-y-3 text-sm text-muted-foreground">{d.highlights.map((h) => <li key={h} className="flex gap-3"><span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-brass" />{h}</li>)}</ul>
      <p className="mt-6 text-xs font-semibold text-brass">Overnight · {d.elevation.toLocaleString()} m</p>
      <p className="mt-1 font-serif text-xl">{d.lodge}</p>
      {d.peakElevation && <p className="mt-3 text-sm text-muted-foreground">Optional high point · {d.peakElevation.toLocaleString()} m</p>}
    </div>
    <div className="min-w-0 self-center px-10">
      <Carousel aria-label={`Day ${d.day} accommodation images`}>
        <CarouselContent>{d.photos.map((p, i) => <CarouselItem key={`${d.day}-${i}`}><img src={p} alt={`Illustrative lodge interior, image ${i + 1}`} width={800} height={600} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" /></CarouselItem>)}</CarouselContent>
        <CarouselPrevious /><CarouselNext />
      </Carousel>
      <p className="mt-3 text-xs text-muted-foreground">Illustrative accommodation imagery</p>
    </div>
  </div>;
}

export function TourHighlights({ tour }: { tour: TourDetail }) {
  const highlights = tour.highlights ?? tour.days.filter((d) => d.highlights.length > 0 && !d.title.toLowerCase().includes("arrival")).slice(0, 4).map((d) => ({ title: d.title, description: d.highlights[0] ?? "", image: tour.hero }));
  return <section aria-labelledby="tour-highlights">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">The moments that stay</p>
    <h2 id="tour-highlights" className="mt-4 text-4xl md:text-5xl">What you came for</h2>
    <p className="mt-5 leading-relaxed text-muted-foreground">{tour.summary}</p>
    <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2">{highlights.map((h) => <article key={h.title} className="group min-w-0">
      <div className="aspect-[3/2] overflow-hidden rounded-lg"><img src={h.image} alt={h.title} width={900} height={600} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" /></div>
      <h3 className="mt-4 text-2xl">{h.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.description}</p>
    </article>)}</div>
  </section>;
}

export function TourItinerary({ tour, selectedDay, onDayChange, allDays, onAllDaysChange }: { tour: TourDetail; selectedDay: number; onDayChange: (day: number) => void; allDays: boolean; onAllDaysChange: (all: boolean) => void }) {
  const day = selectItineraryDay(tour.days, selectedDay) ?? tour.days[0];
  return <section id="itinerary" className="scroll-mt-24" aria-labelledby="itinerary-title">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">Day by day</p>
    <h2 id="itinerary-title" className="mt-4 text-4xl md:text-5xl">Walk it before you book it</h2>
    {tour.accommodationNote && <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{tour.accommodationNote}</p>}
    <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Itinerary days">
      {tour.days.map((d) => <Button key={d.day} variant={!allDays && selectedDay === d.day ? "default" : "outline"} aria-label={`Day ${d.day}`} aria-pressed={!allDays && selectedDay === d.day} onClick={() => { onDayChange(d.day); onAllDaysChange(false); }} className="h-11 w-11 rounded-full p-0">{d.day}</Button>)}
      <Button variant={allDays ? "default" : "outline"} aria-pressed={allDays} onClick={() => onAllDaysChange(!allDays)} className="h-11 rounded-full">All Days</Button>
    </div>
    {allDays ? <Accordion type="multiple" defaultValue={tour.days.map((d) => `d${d.day}`)} className="mt-8 border-t border-border">
      {tour.days.map((d) => <AccordionItem key={d.day} value={`d${d.day}`}><AccordionTrigger className="text-left font-serif text-xl">Day {d.day} · {d.title}{d.acclimatization ? " · Acclimatization" : ""}</AccordionTrigger><AccordionContent><DayDetails day={d} /></AccordionContent></AccordionItem>)}
    </Accordion> : day && <div key={day.day} className="tour-day-enter mt-8 border-t border-border pt-6" aria-live="polite">
      <div className="flex flex-wrap items-center gap-3"><p className="text-xs font-bold text-brass">DAY {day.day}</p>{day.acclimatization && <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">Acclimatization</span>}</div>
      <h3 className="mt-3 text-3xl">{day.title}</h3><DayDetails day={day} />
      <div className="flex justify-between gap-4 border-t border-border pt-5">
        <Button variant="outline" disabled={selectedDay <= 1} onClick={() => onDayChange(selectedDay - 1)} className="h-11 rounded-full">← Previous day</Button>
        <Button variant="outline" disabled={selectedDay >= tour.days.length} onClick={() => onDayChange(selectedDay + 1)} className="h-11 rounded-full">Next day →</Button>
      </div>
    </div>}
  </section>;
}

export function TourSeason({ region, bestMonths, month, onMonthChange }: { region: string; bestMonths: string[]; month: string; onMonthChange: (month: string) => void }) {
  const season = seasonForMonth(month, region);
  return <section aria-labelledby="tour-season" className="border-y border-border py-10">
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brass">Season & timing</p>
    <h2 id="tour-season" className="mt-4 text-4xl md:text-5xl">When will you walk?</h2>
    <p className="mt-5 text-sm text-muted-foreground">Suggested months · {bestMonths.join(" · ")}</p>
    <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Choose a season">
      <Button variant={["March", "April", "May"].includes(month) ? "default" : "outline"} onClick={() => onMonthChange("April")} className="h-11 rounded-full">Spring · blossoms</Button>
      <Button variant={["September", "October", "November"].includes(month) ? "default" : "outline"} onClick={() => onMonthChange("October")} className="h-11 rounded-full">Autumn · clear skies</Button>
    </div>
    <label className="mt-6 block max-w-sm text-sm font-semibold">Preferred travel month<select aria-label="Preferred travel month" value={month} onChange={(e) => onMonthChange(e.target.value)} className="mt-2 block h-12 w-full rounded-lg border border-input bg-background px-3 text-foreground"><option value="">Flexible / not decided</option>{FULL_MONTHS.map((m) => <option key={m}>{m}</option>)}</select></label>
    <div className="mt-6" aria-live="polite"><h3 className="text-2xl">{season.name}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{season.note}</p></div>
  </section>;
}