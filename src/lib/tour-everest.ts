import room1 from "@/assets/room1.jpg";
import room2 from "@/assets/room2.jpg";
import room3 from "@/assets/room3.jpg";
import suite from "@/assets/suite.jpg";
import dining from "@/assets/dining.jpg";

export type Day = {
  day: number;
  title: string;
  elevation: number;
  gain: number;
  loss: number;
  hours: string;
  highlights: string[];
  lodge: string;
  photos: string[];
  acclimatization?: boolean;
  peakElevation?: number;
};

const A = [room1, room2, room3];
const B = [suite, room3, dining];

export const everestDays: Day[] = [
  { day: 1, title: "Arrival in Kathmandu", elevation: 1400, gain: 0, loss: 0, hours: "—", highlights: ["Private airport meet & greet", "Gear fitting and safety briefing with your lead guide", "Welcome dinner in a restored Newari courtyard"], lodge: "Dwarika's Hotel, Kathmandu", photos: B },
  { day: 2, title: "Heli to Lukla, walk to Phakding", elevation: 2610, gain: 250, loss: 450, hours: "3 hrs", highlights: ["Morning helicopter over the Mahabharat range", "Gentle riverside trail along the Dudh Koshi", "Afternoon tea in the lodge garden"], lodge: "Yeti Mountain Home, Phakding", photos: A },
  { day: 3, title: "Ascent to Namche Bazaar", elevation: 3440, gain: 900, loss: 70, hours: "5–6 hrs", highlights: ["Suspension bridges over the Hillary gorge", "First glimpse of Everest from the forest ridge", "Pulse oximetry check on arrival"], lodge: "Yeti Mountain Home, Namche", photos: A },
  { day: 4, title: "Acclimatization in Namche", elevation: 3440, gain: 400, loss: 400, hours: "3 hrs", highlights: ["Climb-high, sleep-low walk to the Everest View terrace", "Sherpa Culture Museum, private visit", "Afternoon massage and rest"], lodge: "Yeti Mountain Home, Namche", photos: A, acclimatization: true },
  { day: 5, title: "Namche to Kongde by helicopter", elevation: 3800, gain: 360, loss: 0, hours: "1 hr walk", highlights: ["Short scenic flight to a private ridge lodge", "Unobstructed views of Thamserku and Kangtega", "Tasting menu at 3,800 m"], lodge: "Yeti Mountain Home, Kongde", photos: B },
  { day: 6, title: "Acclimatization at Kongde", elevation: 3800, gain: 300, loss: 300, hours: "2–3 hrs", highlights: ["Optional ridge hike at sunrise", "Hot-stone spa treatment", "Stargazing session with your guide"], lodge: "Yeti Mountain Home, Kongde", photos: B, acclimatization: true },
  { day: 7, title: "Tengboche Monastery", elevation: 3880, gain: 500, loss: 420, hours: "5 hrs", highlights: ["Private audience with a Tengboche monk", "Afternoon puja ceremony", "Sunset on Ama Dablam"], lodge: "Tengboche Guest Lodge (premium suite)", photos: A },
  { day: 8, title: "Heli flight to Everest Base Camp & Kala Patthar", elevation: 5545, gain: 0, loss: 0, hours: "30 min on ground", highlights: ["Weather-permitting landing at Kala Patthar", "Champagne breakfast facing the Khumbu Icefall", "Return to Lukla the same morning"], lodge: "Yeti Mountain Home, Lukla", photos: A },
  { day: 9, title: "Return to Kathmandu", elevation: 1400, gain: 0, loss: 0, hours: "—", highlights: ["Morning flight back to Kathmandu", "Afternoon spa at leisure", "Farewell dinner with your guide team"], lodge: "Dwarika's Hotel, Kathmandu", photos: B },
  { day: 10, title: "Kathmandu buffer day & departure", elevation: 1400, gain: 0, loss: 0, hours: "—", highlights: ["Reserved for weather delays in the Khumbu", "If unused: private heritage tour of Patan", "Transfer to your international flight"], lodge: "Dwarika's Hotel, Kathmandu", photos: B },
];

export const included = [
  "Domestic flights Kathmandu–Lukla return (or helicopter where noted)",
  "Private helicopter transfers as shown in the itinerary",
  "Sagarmatha National Park & Khumbu Pasang Lhamu permits",
  "TIMS card and all government trekking fees",
  "Senior lead guide, assistant guide and porter fees, wages and insurance",
  "All meals on trek, plus filtered water and hot drinks",
  "Boutique lodge suites throughout, en-suite where available",
  "Gear loan: down jacket, -20°C sleeping bag, trekking poles, duffel bag",
  "Supplemental medical oxygen and pulse oximeters",
];

export const excluded = [
  "International flights and Nepal visa fee",
  "Comprehensive travel insurance with helicopter evacuation cover (required)",
  "Alcoholic beverages and premium wines",
  "Gratuities for guides, porters and lodge staff",
  "Additional nights caused by flight cancellations beyond the buffer day",
  "Personal expenses, laundry and Wi-Fi top-ups",
];
