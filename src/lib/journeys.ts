import everest from "@/assets/everest.jpg";
import annapurna from "@/assets/annapurna.jpg";
import mustang from "@/assets/mustang.jpg";
import chitwan from "@/assets/chitwan.jpg";
import kathmandu from "@/assets/kathmandu.jpg";

export type Journey = {
  slug: string;
  title: string;
  region: string;
  days: string;
  minDays: number;
  maxDays: number;
  altitude: string;
  grade: string;
  fromUsd: number;
  heli: boolean;
  image: string;
  line: string;
  styles: string[];
  months: string[];
};

export const STYLES = ["Luxury Trekking", "Heli Expeditions", "Culture & Heritage", "Wildlife Safari", "Wellness Retreat"];
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Legacy default slug; circuit links must always use their own Journey.slug. */
export const DETAIL_SLUG = "everest-luxury-lodge-heli-trek";

export const journeys: Journey[] = [
  { slug: "everest-luxury-lodge-heli-trek", title: "Everest Luxury Lodge & Heli Trek", region: "Everest", days: "7–10 days", minDays: 7, maxDays: 10, altitude: "3,880 m", grade: "Comfort Grade I", fromUsd: 8950, heli: true, image: everest, line: "Wake to sunrise over Ama Dablam from your heated suite.", styles: ["Luxury Trekking", "Heli Expeditions"], months: ["Mar", "Apr", "May", "Oct", "Nov", "Dec"] },
  { slug: "annapurna-foothills-luxury-circuit", title: "Annapurna Foothills Luxury Circuit", region: "Annapurna", days: "6–8 days", minDays: 6, maxDays: 8, altitude: "2,100 m", grade: "Comfort Grade I", fromUsd: 5450, heli: false, image: annapurna, line: "Gentle ridgeline walks between boutique terraced lodges.", styles: ["Luxury Trekking", "Wellness Retreat"], months: ["Feb", "Mar", "Apr", "Oct", "Nov", "Dec"] },
  { slug: "upper-mustang-heli-4wd-expedition", title: "Upper Mustang Private Heli & 4WD Expedition", region: "Mustang", days: "8–10 days", minDays: 8, maxDays: 10, altitude: "3,840 m", grade: "Comfort Grade II", fromUsd: 11800, heli: true, image: mustang, line: "The forbidden kingdom, reached by air and private vehicle.", styles: ["Heli Expeditions", "Culture & Heritage"], months: ["May", "Jun", "Jul", "Aug", "Sep", "Oct"] },
  { slug: "royal-chitwan-wildlife-safari", title: "Royal Chitwan Luxury Wildlife Safari", region: "Chitwan", days: "4–5 days", minDays: 4, maxDays: 5, altitude: "150 m", grade: "Comfort Grade I", fromUsd: 3900, heli: false, image: chitwan, line: "Dawn tracking with naturalists, evenings in a riverside villa.", styles: ["Wildlife Safari"], months: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"] },
  { slug: "kathmandu-heritage-wellness-retreat", title: "Kathmandu Valley Heritage & Wellness Retreat", region: "Kathmandu", days: "4–6 days", minDays: 4, maxDays: 6, altitude: "1,400 m", grade: "Comfort Grade I", fromUsd: 3200, heli: false, image: kathmandu, line: "Private temple access, Newari cuisine and restorative spa rituals.", styles: ["Culture & Heritage", "Wellness Retreat"], months: MONTHS },
  { slug: "mardi-himal-luxury-ridge-trek", title: "Mardi Himal Luxury Ridge Trek", region: "Annapurna", days: "8 days", minDays: 8, maxDays: 8, altitude: "4,500 m", grade: "Private ridge trek", fromUsd: 5450, heli: false, image: annapurna, line: "Rhododendron forest, Fishtail ridges and boutique stays in the valleys; simple teahouses on the mountain.", styles: ["Luxury Trekking"], months: ["Mar", "Apr", "May", "Sep", "Oct", "Nov"] },
];
