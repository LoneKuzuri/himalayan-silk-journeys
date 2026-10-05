import everest from "@/assets/everest.jpg";
import annapurna from "@/assets/annapurna.jpg";
import mustang from "@/assets/mustang.jpg";
import chitwan from "@/assets/chitwan.jpg";
import langtang from "@/assets/langtang.jpg";
import bhutan from "@/assets/bhutan.jpg";
import heli from "@/assets/heli.jpg";
import suite from "@/assets/suite.jpg";
import kathmandu from "@/assets/kathmandu.jpg";
import wellness from "@/assets/wellness.jpg";

export type Destination = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  intro: string;
  bestMonths: string[];
  climate: string;
  region?: string; // matches Journey.region
  bespoke?: "langtang" | "multi";
  lodges: { name: string; place: string }[];
  combos?: { title: string; days: string; line: string }[];
  faq: [string, string][];
};

export const destinations: Destination[] = [
  {
    slug: "everest", name: "Everest", tagline: "Beneath the roof of the world", image: everest, region: "Everest",
    intro: "Sherpa villages, monasteries wrapped in juniper smoke, and the great wall of Lhotse and Ama Dablam framed from heated suites. The Khumbu, approached by helicopter and walked in comfort.",
    bestMonths: ["Mar", "Apr", "May", "Oct", "Nov"], climate: "Crisp, clear autumn skies and rhododendron springs. Nights fall well below freezing above 3,500 m; our lodges are heated throughout.",
    lodges: [{ name: "Yeti Mountain Home Phakding", place: "Phakding, 2,610 m" }, { name: "Yeti Mountain Home Namche", place: "Namche Bazaar, 3,440 m" }, { name: "Yeti Mountain Home Kongde", place: "Kongde, 4,250 m" }],
    faq: [["Do I need trekking experience?", "No. Walking days are 3–6 hours at a gentle pace, and helicopter sections remove the hardest climbs. Good general fitness is enough."], ["How do you manage altitude?", "Acclimatization days are built in, guides run pulse-oximetry checks twice daily, and supplemental oxygen travels with every party."], ["What if weather delays Lukla flights?", "We build a Kathmandu buffer day into every itinerary and reroute by helicopter at the earliest flyable window."]],
  },
  {
    slug: "annapurna", name: "Annapurna", tagline: "Terraced ridges, golden light", image: annapurna, region: "Annapurna",
    intro: "Gentle ridgeline walks through Gurung villages and rhododendron forest, with Machapuchare rising at every turn. The most graceful introduction to Himalayan walking.",
    bestMonths: ["Feb", "Mar", "Apr", "Oct", "Nov", "Dec"], climate: "Mild days at low altitude, cool evenings. Spring brings blossom; autumn the clearest mountain views.",
    lodges: [{ name: "Ker & Downey Lodge Dhampus", place: "Dhampus, 1,650 m" }, { name: "Ker & Downey Lodge Landruk", place: "Landruk, 1,565 m" }, { name: "Tiger Mountain Pokhara Lodge", place: "Pokhara, 1,000 m" }],
    faq: [["Is this suitable for families?", "Yes. Altitudes stay below 2,200 m and daily walks are short, making it ideal for multi-generational parties."], ["Can we add a spa day?", "Every itinerary can include a lakeside spa day in Pokhara."], ["How do we reach the trailhead?", "A 25-minute private flight from Kathmandu to Pokhara, then a short private transfer."]],
  },
  {
    slug: "mustang", name: "Upper Mustang", tagline: "The forbidden kingdom", image: mustang, region: "Mustang",
    intro: "Wind-carved canyons, cave monasteries and the walled city of Lo Manthang. A rain-shadow kingdom of ochre and slate, reached privately by air and 4WD.",
    bestMonths: ["May", "Jun", "Jul", "Aug", "Sep", "Oct"], climate: "Dry and sunny even through the monsoon. Strong afternoon winds; cold nights at 3,800 m.",
    lodges: [{ name: "Shinta Mani Mustang", place: "Jomsom, 2,720 m" }, { name: "Royal Mustang Resort", place: "Lo Manthang, 3,840 m" }],
    faq: [["Is a special permit needed?", "Yes, a restricted-area permit. We arrange it entirely on your behalf."], ["Why travel in monsoon?", "Mustang lies in the rain shadow — summer is its finest season, coinciding with the Tiji festival."], ["How much walking is involved?", "As little or as much as you like; 4WD and helicopter carry the long distances."]],
  },
  {
    slug: "chitwan", name: "Chitwan", tagline: "Tigers, rhinos and river mist", image: chitwan, region: "Chitwan",
    intro: "Sal forest and elephant grass along the Rapti river, home to one-horned rhino and Bengal tiger. Dawn tracking with naturalists, evenings in a riverside villa.",
    bestMonths: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"], climate: "Warm, dry winters with misty mornings. Heat builds from April; the park closes for monsoon.",
    lodges: [{ name: "Meghauli Serai, a Taj Safari", place: "Meghauli, Rapti riverbank" }, { name: "Barahi Jungle Lodge", place: "Andrauli, western Chitwan" }],
    faq: [["Will we see a tiger?", "Sightings are never certain, but our naturalists track daily and rhino sightings are very likely."], ["How do we get there?", "A 25-minute flight to Bharatpur or a private helicopter transfer."], ["Can it follow a trek?", "Yes — it is the perfect warm-weather finale to any mountain journey."]],
  },
  {
    slug: "langtang", name: "Langtang", tagline: "The valley of glaciers", image: langtang, bespoke: "langtang",
    intro: "Tamang villages, yak pastures and glaciers just north of Kathmandu. Quiet, close and rarely visited in comfort — we compose Langtang journeys privately, around you.",
    bestMonths: ["Mar", "Apr", "May", "Oct", "Nov"], climate: "Similar to the Khumbu: clear autumns, flowering springs, freezing nights above 3,500 m.",
    lodges: [{ name: "Private heritage homestays, Kyanjin Gompa", place: "Kyanjin, 3,870 m" }, { name: "Selected boutique lodges, Syabrubesi", place: "Syabrubesi, 1,460 m" }],
    faq: [["Is there a fixed itinerary?", "Not yet. Langtang is offered as private bespoke journeys on request, shaped to your dates and pace."], ["How far is it from Kathmandu?", "A scenic drive of around seven hours, or 40 minutes by helicopter."], ["Is the comfort level the same?", "Lodges here are simpler; we select the finest available and add private chef and comfort kit."]],
  },
  {
    slug: "multi-country", name: "Nepal + Bhutan / Tibet", tagline: "One journey, many kingdoms", image: bhutan, bespoke: "multi",
    intro: "Pair the Himalaya's great mountains with Bhutan's dzongs and valleys, or the plateau monasteries of Tibet. Every combination is tailored on request.",
    bestMonths: ["Mar", "Apr", "May", "Sep", "Oct", "Nov"], climate: "Spring and autumn suit all three countries. Tibet is cold and dry; Bhutan mild in its central valleys.",
    lodges: [{ name: "Amankora Paro & Punakha", place: "Bhutan" }, { name: "Six Senses Bhutan lodges", place: "Thimphu, Punakha, Bumthang" }, { name: "St. Regis Lhasa Resort", place: "Lhasa, Tibet" }],
    combos: [
      { title: "Everest trek + Bhutan cultural week", days: "16–18 days", line: "Heli trek in the Khumbu, then Paro, Punakha and the Tiger's Nest." },
      { title: "Kathmandu heritage + Lhasa overland", days: "12–14 days", line: "Newari courtyards, then the Potala Palace and Yamdrok Lake." },
      { title: "Chitwan safari + Bhutan wellness", days: "11–13 days", line: "Dawn tracking in the jungle, then hot-stone baths in Bhutan's valleys." },
    ],
    faq: [["Are these fixed packages?", "No. Every combination is tailored on request to your dates and interests."], ["Do you handle visas?", "Yes — Bhutan's sustainable development fee and visa, and Tibet travel permits, are arranged for you."], ["How do we fly between countries?", "Direct flights connect Kathmandu with Paro and Lhasa; we book and coordinate everything."]],
  },
];

export type TravelStyle = {
  slug: string;
  name: string;
  match: string; // matches Journey.styles
  image: string;
  definition: string;
  points: [string, string][];
};

export const travelStyles: TravelStyle[] = [
  { slug: "heli-treks", name: "Heli Treks", match: "Heli Expeditions", image: heli,
    definition: "Walk the most rewarding sections of a trail, and fly over the rest. Helicopter transfers remove long approaches and steep descents so every day is spent where the mountains are finest.",
    points: [["Experienced mountain pilots", "Flights with operators whose pilots specialise in high-altitude Himalayan flying."], ["Weather-planned flying", "Flights scheduled around morning weather windows, with buffer days built in."], ["Priority evacuation cover", "Satellite dispatch with priority helicopter evacuation at the earliest flyable window."]] },
  { slug: "luxury-lodge-treks", name: "Luxury Lodge Treks", match: "Luxury Trekking", image: suite,
    definition: "Unhurried walking days that end at boutique mountain lodges — heated suites, en-suite bathrooms and chef-prepared dinners in place of shared teahouses.",
    points: [["Lodges we know personally", "Long-standing partnerships with family-run boutique lodges, inspected each season."], ["Private pace", "Your party walks alone with a senior guide; no fixed group schedule."], ["Medical standards", "WFR-certified lead guides, twice-daily pulse oximetry and supplemental oxygen."]] },
  { slug: "cultural-heritage", name: "Cultural & Heritage", match: "Culture & Heritage", image: kathmandu,
    definition: "Temples, monasteries and living craft traditions, opened privately by historians and the families who keep them.",
    points: [["Private historians", "Scholars and local historians lead each site visit."], ["Access by invitation", "Monastery audiences and artisan workshops arranged through relationships, not ticket queues."], ["Respectful travel", "Visits planned around festivals and ritual calendars, never intruding on them."]] },
  { slug: "wildlife-safaris", name: "Wildlife Safaris", match: "Wildlife Safari", image: chitwan,
    definition: "Tracking rhino, tiger and over 500 bird species in the lowland jungles of the Terai, from riverside villas.",
    points: [["Expert naturalists", "Naturalists with years of tracking experience in Chitwan and Bardia."], ["Ethical wildlife practice", "No elephant-back safaris; jeep, canoe and walking safaris only."], ["Small private outings", "Your own vehicle and guide on every game drive."]] },
  { slug: "wellness-retreats", name: "Wellness Retreats", match: "Wellness Retreat", image: wellness,
    definition: "Restorative days of yoga, meditation and Himalayan spa rituals, set in quiet valleys and foothill retreats.",
    points: [["Qualified practitioners", "Yoga and meditation teachers with recognised training."], ["Gentle by design", "Low-altitude settings and flexible daily programmes."], ["Mindful cuisine", "Seasonal, locally sourced menus shaped around your dietary needs."]] },
];
