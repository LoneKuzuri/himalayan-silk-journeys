import room1 from "@/assets/room1.jpg";
import room2 from "@/assets/room2.jpg";
import room3 from "@/assets/room3.jpg";
import suite from "@/assets/suite.jpg";
import dining from "@/assets/dining.jpg";
import wellness from "@/assets/wellness.jpg";
import everestHero from "@/assets/everest-hero.jpg";
import annapurna from "@/assets/annapurna.jpg";
import mustang from "@/assets/mustang.jpg";
import chitwan from "@/assets/chitwan.jpg";
import kathmandu from "@/assets/kathmandu.jpg";
import { everestDays, included as evIn, excluded as evEx, type Day } from "@/lib/tour-everest";

export type { Day };

export type TourDetail = {
  slug: string;
  eyebrow: string;
  hero: string;
  heroAlt: string;
  summary: string;
  duration: string;
  maxAltitude: string;
  difficulty: string;
  comfort: string;
  /** Show the elevation chart only where altitude matters. */
  showChart: boolean;
  chartNote: string;
  days: Day[];
  included: string[];
  excluded: string[];
  safety: [string, string][];
  highlights?: { title: string; description: string; image: string }[];
  accommodationNote?: string;
};

const A = [room1, room2, room3];
const B = [suite, room3, dining];
const W = [wellness, suite, dining];

const commonEx = [
  "International flights and Nepal visa fee",
  "Comprehensive travel insurance with medical evacuation cover (required)",
  "Alcoholic beverages and premium wines",
  "Gratuities for guides, drivers and lodge staff",
  "Personal expenses, laundry and spa treatments beyond those listed",
];

const baseSafety: [string, string][] = [
  ["WFR-certified lead guides", "Government-licensed senior guides holding Wilderness First Responder certification."],
  ["24/7 operations desk", "Our Kathmandu team tracks every departure and can rearrange transport at short notice."],
];

const dk = (n: number, title: string, elevation: number, highlights: string[], lodge: string, photos: string[], extra: Partial<Day> = {}): Day => ({
  day: n, title, elevation, gain: 0, loss: 0, hours: "—", highlights, lodge, photos, ...extra,
});

export const tours: Record<string, TourDetail> = {
  "mardi-himal-luxury-ridge-trek": {
    slug: "mardi-himal-luxury-ridge-trek", eyebrow: "Annapurna · Private Ridge Journey",
    hero: annapurna, heroAlt: "Annapurna range above the green foothills of Nepal",
    summary: "An eight-day private journey through rhododendron forest to the Mardi Himal ridge, with boutique city stays and carefully selected mountain teahouses.",
    duration: "8 days", maxAltitude: "4,500 m", difficulty: "Moderate to challenging", comfort: "Boutique city stays · mountain teahouses",
    showChart: true, chartNote: "The line shows overnight elevation. Day 5 includes an afternoon acclimatization walk; day 6's separate marker shows the optional 4,500 m high point, not the sleeping altitude. Heights and walking times are approximate.",
    accommodationNote: "Mountain rooms are simple teahouse accommodation, not five-star suites. Heating, hot water and private bathrooms cannot be guaranteed. Named city hotels are proposed, subject to availability; room images illustrate the style rather than confirmed properties.",
    highlights: [
      { title: "The Fishtail ridge", description: "A high trail facing Machhapuchhre, with the Annapurna range beyond.", image: annapurna },
      { title: "Forest to open sky", description: "Mossy woodland and spring rhododendrons give way to alpine ridges.", image: annapurna },
      { title: "Sunrise above High Camp", description: "An early viewpoint walk, with the higher route dependent on weather and your guide's assessment.", image: annapurna },
      { title: "Pokhara, at ease", description: "A lakeside return, a boutique stay and a quiet celebratory dinner.", image: dining },
    ],
    days: [
      dk(1, "Arrive in Kathmandu", 1400, ["Private airport welcome and hotel transfer", "Meet your guide for a route and altitude briefing", "Equipment fitting and welcome dinner"], "Dwarika's Hotel, Kathmandu (proposed)", B),
      dk(2, "Fly to Pokhara, walk to Australian Camp", 1900, ["Morning flight, subject to weather", "Private transfer to Kande", "Walk through terraced villages to the ridge"], "Selected Australian Camp teahouse", A, { gain: 250, hours: "2–3 hrs" }),
      dk(3, "Australian Camp to Forest Camp", 2550, ["Trail through Deurali", "Oak and rhododendron woodland", "A quiet afternoon at Kokar / Forest Camp"], "Selected Forest Camp teahouse", A, { gain: 800, loss: 150, hours: "4–5 hrs" }),
      dk(4, "Forest Camp to Low Camp", 2970, ["A steady climb through moss-covered forest", "Machhapuchhre views when clouds lift", "Rest and an evening wellbeing check"], "Selected Low Camp teahouse", A, { gain: 420, hours: "3–4 hrs" }),
      dk(5, "Low Camp to High Camp", 3580, ["Cross Badal Danda's open grassy ridge", "A short optional acclimatization walk", "An unhurried afternoon before the early start"], "Selected High Camp teahouse", A, { gain: 610, hours: "3–4 hrs", acclimatization: true }),
      dk(6, "Sunrise viewpoint, descend to Badal Danda", 3250, ["Pre-dawn ascent to the upper viewpoint", "Optional continuation towards Mardi Base Camp, only if conditions and fitness allow", "Return via High Camp and descend to sleep lower"], "Selected Badal Danda teahouse", A, { gain: 920, loss: 1250, hours: "7–9 hrs", peakElevation: 4500 }),
      dk(7, "Descend via Siding, return to Pokhara", 820, ["Forest descent to Siding, around 1,750 m", "Private 4WD transfer to Pokhara", "Lakeside rest and a celebratory dinner"], "Tiger Mountain Pokhara Lodge (proposed)", B, { loss: 1500, hours: "4–5 hrs" }),
      dk(8, "Pokhara to Kathmandu", 1400, ["Return flight, subject to weather", "Private transfer and day-room arrangements", "Onward departure only with sufficient connection time"], "Kathmandu day room / onward departure", B),
    ],
    included: ["Kathmandu–Pokhara return domestic flights", "Private airport, trailhead and Siding transfers", "Annapurna conservation permit and applicable trekking documentation", "Private guide and porter support, including staff insurance", "Boutique city accommodation and selected mountain teahouses as proposed", "All meals on trek; city breakfast and listed dinners", "Loan down jacket, trekking poles and expedition duffel", "Guide medical kit, pulse oximeter and supplemental oxygen provision"],
    excluded: [...commonEx, "Extra Kathmandu buffer nights and costs from weather delays", "Helicopter upgrades or evacuation costs (insurance required)"],
    safety: [
      ["Twice-daily wellbeing checks", "Your guide monitors symptoms and oxygen saturation; symptoms take priority over a device reading."],
      ["Flexible high point", "The 4,500 m route is optional. Turnaround or descent takes priority when symptoms, snow or ridge conditions make continuation unsafe."],
      ["Medical and evacuation planning", "Supplemental oxygen and a medical kit support the guide's response; priority helicopter evacuation is at the earliest flyable window, subject to availability."],
      ["Allow a Kathmandu buffer", "This compact eight-day outline has no full weather-buffer day. Add at least one extra Kathmandu night before an international departure."],
      ...baseSafety,
    ],
  },
  "everest-luxury-lodge-heli-trek": {
    slug: "everest-luxury-lodge-heli-trek",
    eyebrow: "Khumbu · Signature Journey",
    hero: everestHero,
    heroAlt: "Everest, Lhotse and Nuptse at golden hour",
    summary: "A private 10-day Everest journey with boutique lodges, helicopter transfers and WFR-certified senior guides.",
    duration: "10 days", maxAltitude: "5,545 m", difficulty: "Moderate", comfort: "5-star lodges",
    showChart: true,
    chartNote: "A gradual ascent with two dedicated acclimatization days (ringed markers) before the high point, reached by helicopter.",
    days: everestDays, included: evIn, excluded: evEx,
    safety: [
      ["Twice-daily pulse oximetry", "Oxygen saturation and heart rate logged each morning and evening by your lead guide."],
      ["Supplemental medical oxygen", "Carried on every departure above 3,000 m, alongside a comprehensive medical kit."],
      ["Satellite dispatch", "Constant contact with our Kathmandu operations team, with priority helicopter evacuation at the earliest flyable window."],
      ["WFR-certified lead guides", "Government-licensed senior guides holding Wilderness First Responder certification."],
      ["Kathmandu buffer days", "Built into the itinerary so mountain weather never compresses your journey home."],
    ],
  },

  "annapurna-foothills-luxury-circuit": {
    slug: "annapurna-foothills-luxury-circuit",
    eyebrow: "Annapurna · Signature Journey",
    hero: annapurna, heroAlt: "Annapurna South and Machhapuchhre above terraced foothills",
    summary: "Eight unhurried days walking between boutique ridge lodges in the Annapurna foothills, with Pokhara lakeside stays at either end.",
    duration: "8 days", maxAltitude: "2,100 m", difficulty: "Gentle", comfort: "Boutique mountain lodges",
    showChart: true,
    chartNote: "Low-altitude ridge walking — no acclimatization days are needed, but your guide still checks oxygen saturation every evening.",
    days: [
      dk(1, "Arrival in Kathmandu", 1400, ["Private airport meet & greet", "Welcome briefing with your lead guide", "Newari tasting dinner"], "Dwarika's Hotel, Kathmandu", B),
      dk(2, "Fly to Pokhara, lakeside afternoon", 820, ["Mountain flight along the Annapurna range", "Private boat on Phewa Lake to the Tal Barahi temple", "Sunset from the lodge terrace"], "Tiger Mountain Pokhara Lodge", A),
      dk(3, "Drive to Phedi, walk to Dhampus", 1650, ["Short morning transfer to the trailhead", "Stone stairways through rhododendron forest", "First full view of Annapurna South"], "Dhampus ridge lodge (private wing)", A, { gain: 520, loss: 0, hours: "3 hrs" }),
      dk(4, "Dhampus to Landruk", 1565, ["Australian Camp viewpoint at sunrise", "Gurung terraced villages", "Picnic lunch by a forest stream"], "Landruk boutique lodge", A, { gain: 380, loss: 465, hours: "4–5 hrs" }),
      dk(5, "Across the Modi Khola to Ghandruk", 1940, ["Suspension bridge over the Modi Khola", "Gurung Museum, private visit", "Machhapuchhre from your balcony"], "Ghandruk heritage lodge", A, { gain: 780, loss: 405, hours: "5 hrs" }),
      dk(6, "Ghandruk ridge & Kimrong viewpoint", 2100, ["Climb to the Kimrong ridge for the high point of the circuit", "Lunch with a Gurung family", "Hot-stone massage on return"], "Ghandruk heritage lodge", A, { gain: 400, loss: 400, hours: "3–4 hrs" }),
      dk(7, "Descend to Birethanti, return to Pokhara", 820, ["Gentle descent through Kimche and Syauli Bazaar", "Private vehicle back to Pokhara", "Spa afternoon"], "Tiger Mountain Pokhara Lodge", A, { gain: 50, loss: 1150, hours: "4 hrs" }),
      dk(8, "Fly to Kathmandu & departure", 1400, ["Optional dawn paraglide or Sarangkot sunrise", "Return flight to Kathmandu", "Transfer to your international flight"], "Departure", B),
    ],
    included: [
      "Domestic flights Kathmandu–Pokhara return",
      "ACAP (Annapurna Conservation Area) permit and TIMS card",
      "Private senior guide, assistant guide and porters — wages and insurance",
      "Private vehicle transfers throughout",
      "All meals on trek, filtered water and hot drinks",
      "Boutique lodge rooms throughout, en-suite where available",
      "Gear loan: down jacket, trekking poles, duffel bag",
      "Private Phewa Lake boat and Gurung Museum visit",
    ],
    excluded: commonEx,
    safety: [
      ["Evening pulse oximetry", "A simple daily check, even at modest altitude, logged by your lead guide."],
      ["Road access within hours", "Every overnight on this circuit is within a short drive of Pokhara's hospitals."],
      ...baseSafety,
      ["Pokhara buffer", "If a flight is cancelled, we switch to a private road transfer to Kathmandu."],
    ],
  },

  "upper-mustang-heli-4wd-expedition": {
    slug: "upper-mustang-heli-4wd-expedition",
    eyebrow: "Mustang · Signature Journey",
    hero: mustang, heroAlt: "Ochre cliffs and the walled city of Lo Manthang",
    summary: "Ten days in the former Kingdom of Lo — by helicopter, private 4WD and short walks — with cave monasteries and a heritage stay inside Lo Manthang.",
    duration: "10 days", maxAltitude: "3,840 m", difficulty: "Moderate", comfort: "Heritage boutique lodges",
    showChart: true,
    chartNote: "We gain height gradually via Jomsom and Kagbeni, with a rest day in Kagbeni (ringed) before the high plateau.",
    days: [
      dk(1, "Arrival in Kathmandu", 1400, ["Private meet & greet", "Restricted Area permit handled for you", "Welcome dinner"], "Dwarika's Hotel, Kathmandu", B),
      dk(2, "Fly to Pokhara", 820, ["Afternoon at leisure by Phewa Lake", "Gear check and expedition briefing"], "Tiger Mountain Pokhara Lodge", A),
      dk(3, "Mountain flight to Jomsom, drive to Kagbeni", 2810, ["Dawn flight through the Kali Gandaki gorge", "Short 4WD drive to Kagbeni", "Red House monastery visit"], "Kagbeni heritage lodge", A, { gain: 100, loss: 0, hours: "1 hr" }),
      dk(4, "Acclimatization in Kagbeni", 2810, ["Climb-high walk above the village", "Tea with the local lama", "Pulse oximetry morning and evening"], "Kagbeni heritage lodge", A, { gain: 300, loss: 300, hours: "2–3 hrs", acclimatization: true }),
      dk(5, "Private 4WD to Chele and Ghami", 3520, ["Enter the Restricted Area of Upper Mustang", "Ochre and slate cliffs of the Kali Gandaki", "Longest mani wall in Nepal"], "Ghami boutique lodge", A, { gain: 710, loss: 0, hours: "Drive + 1 hr walk" }),
      dk(6, "Ghami to Charang", 3560, ["Drakmar's red cliffs", "Lo Gekar, among Nepal's oldest monasteries", "Charang fortress and monastery"], "Charang heritage lodge", A, { gain: 250, loss: 210, hours: "Drive + 2 hrs walk" }),
      dk(7, "Into the walled city of Lo Manthang", 3840, ["Arrive through the city's single gate", "Private access to Thubchen and Jampa monasteries", "Sunset from the city walls"], "Lo Manthang heritage boutique retreat", B, { gain: 280, loss: 0, hours: "2 hrs walk" }),
      dk(8, "Chhoser sky caves & Garphu", 3840, ["Jhong cave complex with your historian", "Nyphu cave monastery", "Tibetan-style dinner with a Loba family"], "Lo Manthang heritage boutique retreat", B, { gain: 200, loss: 200, hours: "3 hrs" }),
      dk(9, "Helicopter to Pokhara", 820, ["Private helicopter over the Annapurna and Dhaulagiri ranges", "Afternoon spa"], "Tiger Mountain Pokhara Lodge", A),
      dk(10, "Kathmandu buffer day & departure", 1400, ["Reserved for weather in the mountains", "If unused: Patan heritage tour", "Transfer to your international flight"], "Departure", B),
    ],
    included: [
      "Upper Mustang Restricted Area permit (US$500 per person value) and ACAP permit",
      "Flights Kathmandu–Pokhara–Jomsom",
      "Private helicopter Lo Manthang–Pokhara",
      "Private 4WD with experienced mountain driver",
      "Private senior guide and specialist cultural historian",
      "All meals in Mustang, filtered water and hot drinks",
      "Heritage boutique lodges throughout",
      "Gear loan: down jacket, -20°C sleeping bag, duffel bag",
      "Supplemental medical oxygen and pulse oximeters",
    ],
    excluded: [...commonEx, "Additional nights caused by flight cancellations beyond the buffer day"],
    safety: [
      ["Twice-daily pulse oximetry", "Logged each morning and evening by your lead guide."],
      ["Supplemental medical oxygen", "Carried in the support vehicle throughout the plateau."],
      ["Satellite dispatch", "Priority helicopter evacuation at the earliest flyable window."],
      ...baseSafety,
    ],
  },

  "royal-chitwan-wildlife-safari": {
    slug: "royal-chitwan-wildlife-safari",
    eyebrow: "Chitwan · Signature Journey",
    hero: chitwan, heroAlt: "Mist over the Rapti River in Chitwan National Park",
    summary: "Five days on the edge of Chitwan National Park — jeep and walking safaris with senior naturalists, river safaris and a Tharu village evening.",
    duration: "5 days", maxAltitude: "150 m", difficulty: "Easy", comfort: "Luxury safari lodge",
    showChart: false, chartNote: "",
    days: [
      dk(1, "Arrival in Kathmandu", 1400, ["Private meet & greet", "Welcome dinner at your hotel"], "Dwarika's Hotel, Kathmandu", B),
      dk(2, "Fly to Bharatpur, Rapti riverside afternoon", 150, ["Short flight to the Terai lowlands", "Sundowner by the Rapti River", "Naturalist's briefing on the park"], "Meghauli Serai, A Taj Safari", A),
      dk(3, "Dawn jeep safari & dugout canoe", 150, ["Private jeep into the park core at first light", "Tracking one-horned rhino and Bengal tiger", "Dugout canoe for gharial and kingfishers"], "Meghauli Serai, A Taj Safari", A, { hours: "Full day" }),
      dk(4, "Walking safari & Tharu village", 150, ["Guided walk in the community forest", "Elephant breeding centre (no riding)", "Tharu stick dance and dinner in the village"], "Meghauli Serai, A Taj Safari", A, { hours: "3 hrs walk" }),
      dk(5, "Morning birding & return to Kathmandu", 1400, ["Optional sunrise birding: over 500 species recorded", "Flight back to Kathmandu", "Transfer to your international flight"], "Departure", B),
    ],
    included: [
      "Domestic flights Kathmandu–Bharatpur return",
      "Chitwan National Park entry fees and conservation levies",
      "Private jeep safaris, canoe safari and guided walks",
      "Senior naturalist throughout your stay",
      "Full board at the safari lodge",
      "Tharu cultural evening",
      "Private transfers throughout",
    ],
    excluded: commonEx,
    safety: [
      ["Senior naturalists", "Every walk is led by a naturalist with at least ten years in the park."],
      ["Ethical wildlife policy", "No elephant riding, no baiting, and respectful distances from wildlife."],
      ...baseSafety,
      ["Hospital access", "Bharatpur's hospitals are within an hour of the lodge."],
    ],
  },

  "kathmandu-heritage-wellness-retreat": {
    slug: "kathmandu-heritage-wellness-retreat",
    eyebrow: "Kathmandu Valley · Signature Journey",
    hero: kathmandu, heroAlt: "Pagoda temples of Bhaktapur Durbar Square",
    summary: "Six days of private heritage access in Kathmandu, Patan and Bhaktapur, followed by a restorative stay in the Shivapuri foothills.",
    duration: "6 days", maxAltitude: "1,400 m", difficulty: "Easy", comfort: "Heritage hotel & wellness retreat",
    showChart: false, chartNote: "",
    days: [
      dk(1, "Arrival in Kathmandu", 1400, ["Private meet & greet", "Evening at Dwarika's heritage courtyards", "Welcome Newari tasting menu"], "Dwarika's Hotel, Kathmandu", B),
      dk(2, "Pashupatinath & Boudhanath", 1400, ["Pashupatinath with your private historian", "Butter-lamp lighting at Boudhanath stupa", "Thangka studio visit"], "Dwarika's Hotel, Kathmandu", B, { hours: "Half day" }),
      dk(3, "Patan Durbar Square", 1400, ["Patan Museum before public hours", "Golden Temple and metalwork artisans", "Lunch in a restored courtyard house"], "Dwarika's Hotel, Kathmandu", B, { hours: "Half day" }),
      dk(4, "Bhaktapur & transfer to Shivapuri", 1600, ["Bhaktapur Durbar Square and potters' square", "Drive into the Shivapuri foothills", "Arrival massage"], "Shivapuri foothills wellness retreat", W, { hours: "Half day" }),
      dk(5, "Wellness day", 1600, ["Sunrise yoga facing the Langtang range", "Sound healing with Tibetan singing bowls", "Ayurvedic consultation and treatment"], "Shivapuri foothills wellness retreat", W),
      dk(6, "Forest walk & departure", 1400, ["Gentle forest walk in Shivapuri National Park", "Return to Kathmandu", "Transfer to your international flight"], "Departure", B, { hours: "2 hrs walk" }),
    ],
    included: [
      "Private historian guide for all heritage visits",
      "All monument and heritage site entry fees",
      "Heritage suite at Dwarika's and retreat accommodation",
      "Daily breakfast, three dinners and all retreat meals",
      "Daily yoga, sound healing session and one Ayurvedic treatment",
      "Private vehicle transfers throughout",
    ],
    excluded: commonEx,
    safety: [
      ["Private, vetted drivers", "Every transfer is in a private vehicle with an experienced driver."],
      ...baseSafety,
      ["Medical care in Kathmandu", "Leading private hospitals are within a short drive throughout."],
    ],
  },
};

export const getTour = (slug: string) => tours[slug];
