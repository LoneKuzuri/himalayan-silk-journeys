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
  altitude: string;
  grade: string;
  from: string;
  heli: boolean;
  image: string;
  line: string;
};

export const journeys: Journey[] = [
  { slug: "everest-luxury-lodge-heli-trek", title: "Everest Luxury Lodge & Heli Trek", region: "Khumbu", days: "7–10 days", altitude: "3,880 m", grade: "Comfort Grade I", from: "$8,950", heli: true, image: everest, line: "Wake to sunrise over Ama Dablam from your heated suite." },
  { slug: "annapurna-foothills-luxury-circuit", title: "Annapurna Foothills Luxury Circuit", region: "Gandaki", days: "6–8 days", altitude: "2,100 m", grade: "Comfort Grade I", from: "$5,450", heli: false, image: annapurna, line: "Gentle ridgeline walks between boutique terraced lodges." },
  { slug: "upper-mustang-heli-4wd-expedition", title: "Upper Mustang Private Heli & 4WD Expedition", region: "Mustang", days: "8–10 days", altitude: "3,840 m", grade: "Comfort Grade II", from: "$11,800", heli: true, image: mustang, line: "The forbidden kingdom, reached by air and private vehicle." },
  { slug: "royal-chitwan-wildlife-safari", title: "Royal Chitwan Luxury Wildlife Safari", region: "Terai", days: "4–5 days", altitude: "150 m", grade: "Comfort Grade I", from: "$3,900", heli: false, image: chitwan, line: "Dawn tracking with naturalists, evenings in a riverside villa." },
  { slug: "kathmandu-heritage-wellness-retreat", title: "Kathmandu Valley Heritage & Wellness Retreat", region: "Kathmandu", days: "4–6 days", altitude: "1,400 m", grade: "Comfort Grade I", from: "$3,200", heli: false, image: kathmandu, line: "Private temple access, Newari cuisine and restorative spa rituals." },
];
