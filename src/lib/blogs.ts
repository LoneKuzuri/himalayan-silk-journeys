import everest from "@/assets/everest.jpg";
import heli from "@/assets/heli.jpg";
import mustang from "@/assets/mustang.jpg";
import chitwan from "@/assets/chitwan.jpg";
import suite from "@/assets/suite.jpg";
import nagarkot from "@/assets/nagarkot.jpg";
import ubud from "@/assets/ubud.jpg";
import patagonia from "@/assets/patagonia.jpg";

export type Blog = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readMins: number;
  author: string;
  image: string;
  excerpt: string;
  sections: { heading: string; body: string[] }[];
  related: string[];
  /** Optional "Book with us" package name — links to the trip builder. */
  bookingCta?: string;
};

export const BLOG_CATEGORIES = ["Travel Journal", "Trekking Guides", "Altitude & Health", "Luxury Wildlife", "Himalayan Culture", "Route Preparation"];

export const blogs: Blog[] = [
  {
    slug: "everest-vs-annapurna",
    title: "Everest vs. Annapurna: Choosing Your First Himalayan Journey",
    category: "Trekking Guides", date: "2026-03-12", readMins: 7, author: "Pemba Dorje", image: everest,
    excerpt: "Two great regions, two very different experiences. How to choose between the drama of the Khumbu and the gentle grace of the Annapurna foothills.",
    sections: [
      { heading: "Two regions, two temperaments", body: ["The Everest region is high, austere and spectacular — a journey defined by Sherpa culture, monasteries and the world's highest peaks filling every horizon.", "The Annapurna foothills are greener and gentler: terraced Gurung villages, rhododendron forest and close views of Machhapuchhre and Annapurna South from lodges below 2,200 metres."] },
      { heading: "Altitude and fitness", body: ["Our Everest journey sleeps as high as 3,880 m, with built-in acclimatization days and a helicopter to the high point. You should be comfortable walking five to six hours on some days.", "Annapurna stays low, so altitude is rarely a concern. It suits families, first-time trekkers and anyone who prefers three- to five-hour walking days."] },
      { heading: "Which to choose", body: ["Choose Everest if seeing the world's highest mountain is the dream and you are reasonably fit. Choose Annapurna for comfort, culture and shorter days. Many guests do Annapurna first, and return for Everest."] },
    ],
    related: ["everest-luxury-lodge-heli-trek", "annapurna-foothills-luxury-circuit"],
  },
  {
    slug: "art-of-acclimatization",
    title: "The Art of High-Altitude Acclimatization: Luxury Trekking at 3,800 m+",
    category: "Altitude & Health", date: "2026-02-20", readMins: 6, author: "Dr. Anjali Rai", image: heli,
    excerpt: "Why we build rest days into every high itinerary, what twice-daily oximetry tells your guide, and how to feel your best above 3,000 metres.",
    sections: [
      { heading: "What happens to your body", body: ["Above about 2,500 m the air holds less oxygen with every breath. Your body adapts — but it needs time. Acute Mountain Sickness (AMS) usually begins with a headache, poor sleep or loss of appetite."] },
      { heading: "Climb high, sleep low", body: ["On acclimatization days you walk a few hundred metres higher than you sleep, then return. This gentle stress helps your body adapt faster without overnight risk.", "Our guides measure oxygen saturation and heart rate each morning and evening, so changes are noticed early."] },
      { heading: "Your part", body: ["Drink three to four litres a day, eat well even when appetite dips, walk slowly, and always tell your guide how you feel. If symptoms worsen, the answer is descent — and your guide will make that call with you."] },
    ],
    related: ["everest-luxury-lodge-heli-trek", "upper-mustang-heli-4wd-expedition"],
  },
  {
    slug: "mustang-forbidden-kingdom",
    title: "Mustang: Journey into the Forbidden Kingdom",
    category: "Himalayan Culture", date: "2026-01-28", readMins: 8, author: "Pemba Dorje", image: mustang,
    excerpt: "Closed to outsiders until 1992, the former Kingdom of Lo still guards its walled city, cave monasteries and Tibetan way of life.",
    sections: [
      { heading: "A kingdom apart", body: ["Upper Mustang lies in the rain shadow north of the Annapurna range: ochre cliffs, wind-carved canyons and villages of whitewashed mud brick. Its culture is closer to Tibet than to Kathmandu."] },
      { heading: "Lo Manthang", body: ["The walled capital has a single gate. Inside, the Thubchen and Jampa monasteries hold 15th-century murals of extraordinary detail, restored over recent decades by local artisans."] },
      { heading: "The sky caves", body: ["Thousands of caves are cut into the cliffs of Chhoser and Garphu — some dwellings, some tombs, some monasteries. With a historian beside you, they become a story you can read."] },
    ],
    related: ["upper-mustang-heli-4wd-expedition"],
  },
  {
    slug: "chitwan-wildlife-guide",
    title: "Chitwan Wildlife Guide: Tracking Tigers & Rhinos in the Terai",
    category: "Luxury Wildlife", date: "2025-12-15", readMins: 6, author: "Ramesh Chaudhary", image: chitwan,
    excerpt: "When to go, what you might see, and how an ethical safari in Chitwan National Park actually works.",
    sections: [
      { heading: "When to go", body: ["October to April brings cooler days and good sightings. February to April, after the tall grass is cut, is the best time for tigers and rhinos."] },
      { heading: "What you might see", body: ["Greater one-horned rhinoceros are seen on most safaris. Bengal tigers are elusive — fresh tracks are common, sightings a privilege. Gharial crocodiles, sloth bears and over 500 bird species share the park."] },
      { heading: "Safari, ethically", body: ["We use private jeeps, canoes and guided walks with senior naturalists. We do not offer elephant riding, and we keep respectful distances from all wildlife."] },
    ],
    related: ["royal-chitwan-wildlife-safari"],
  },
  {
    slug: "packing-and-layering",
    title: "Bespoke Packing & Layering: What to Bring and What We Provide",
    category: "Route Preparation", date: "2025-11-30", readMins: 5, author: "Himavat Journeys", image: suite,
    excerpt: "A calm, complete guide to packing for the Himalaya — and the expedition gear already waiting for you in Kathmandu.",
    sections: [
      { heading: "What we provide", body: ["A four-season down jacket, a down sleeping bag rated to −20°C, an expedition duffel, trekking poles and a full medical kit. Your guide also carries pulse oximeters and supplemental oxygen on high routes."] },
      { heading: "The layering system", body: ["A wicking base layer, a warm fleece mid-layer and a waterproof shell let you adjust through the day — cool at dawn, warm by noon, cold again at sunset."] },
      { heading: "What to bring", body: ["Broken-in hiking boots, sun hat and glacier-grade sunglasses, personal medication, a power bank, and a small daypack. Leave room in your duffel — porters carry up to 15 kg for you."] },
    ],
    related: ["everest-luxury-lodge-heli-trek", "annapurna-foothills-luxury-circuit"],
  },
  {
    slug: "nagarkot-sunrise",
    title: "Journal 01 — The Morning the Himalayas Spoke",
    category: "Travel Journal", date: "2026-10-18", readMins: 4, author: "Himavat Journeys", image: nagarkot,
    excerpt: "At 5:14 in the morning, the sky above Nagarkot turned a shade of orange no photograph has ever truly captured — and eight of us stood in complete silence as the range emerged from the dark.",
    sections: [
      { heading: "No alarm needed", body: ["I didn't set an alarm. I didn't need to.", "At 5:14 in the morning, the sky above Nagarkot turned a shade of orange I'd never seen in any photograph — because no photograph has ever truly captured it. I stepped out onto the cold wooden balcony of our guesthouse, wrapped in a blanket that smelled faintly of pine, and watched the Himalayan range slowly emerge from the darkness like a secret the earth had been keeping all night.", "Langtang. Ganesh Himal. And then — Everest, a white triangle so distant it seemed unreal, like something painted onto the sky.", "Nobody spoke. Eight of us stood there in complete silence, coffee growing cold in our hands."] },
      { heading: "A sunrise that happens inside you", body: ["That's the thing about Nagarkot that no itinerary can promise you: the mountain sunrise doesn't just happen to you — it happens inside you.", "We had breakfast later — warm dal bhat, fresh honey, and butter tea — as the mist rolled down the hills like slow silk. By 9 AM, we were hiking through rhododendron forests, mud on our boots, laughter filling the trail.", "If you've never watched the sun rise over the Himalayas, you haven't yet seen a morning."] },
      { heading: "When to go", body: ["Best time to visit: October–December and February–April, when the skies are clearest and the range shows itself at dawn."] },
    ],
    related: ["kathmandu-valley-heritage-wellness-retreat"],
    bookingCta: "Nagarkot Sunrise Escape Package",
  },
  {
    slug: "ubud-slow-days",
    title: "Journal 02 — Slow Days in Bali",
    category: "Travel Journal", date: "2026-09-22", readMins: 4, author: "Himavat Journeys", image: ubud,
    excerpt: "Time moves differently in Ubud. You notice it on the first morning, when you wake to a gamelan ceremony drifting through your villa window and realize you don't feel the need to check your phone.",
    sections: [
      { heading: "A rhythm from another century", body: ["Time moves differently in Ubud.", "You notice it on the first morning, when you wake up to the sound of a gamelan ceremony drifting through your villa window, and realize with mild surprise that you don't feel the need to check your phone. Not yet. Maybe not at all.", "Our days in Ubud had a rhythm that felt borrowed from another century. We rose early to walk the Campuhan Ridge at sunrise — mist over the valleys, bright green rice terraces glowing in the new light, a solitary farmer ahead of us on the path. We ate fruit we couldn't name at roadside stalls. We sat through an afternoon Kecak fire dance and came out the other side feeling like we'd witnessed something ancient and alive."] },
      { heading: "The cooking class", body: ["The cooking class on Day 3 deserves its own journal entry. Our guide, Made, had the energy of someone who deeply loves what they do — and what she does is cook. We ground spices by hand, learned the difference between three kinds of sambal, and sat down at a long wooden table to eat everything we'd made. It was imperfect and incredible."] },
      { heading: "What Ubud gives back", body: ["Ubud asks very little of you. In return, it gives you back yourself — quieter, slower, more present than when you arrived.", "Pack light. Leave room in your bag and in your schedule. Bali fills both beautifully."] },
      { heading: "When to go", body: ["Best time to visit: April–October, the dry season, when the ridges are green and the mornings clear."] },
    ],
    related: [],
    bookingCta: "Bali Soul & Spirit — 10 Days",
  },
  {
    slug: "patagonia-end-of-world",
    title: "Journal 03 — At the End of the World, Everything Begins",
    category: "Travel Journal", date: "2026-08-30", readMins: 5, author: "Himavat Journeys", image: patagonia,
    excerpt: "There is a specific kind of silence at the end of the world. Not empty — full. Torres del Paine is that kind of place: you arrive and immediately understand why people cross oceans to get here.",
    sections: [
      { heading: "The climb to the Towers", body: ["There is a specific kind of silence at the end of the world.", "Not empty — full. Full of wind, of distance, of the sound granite makes when glaciers have finished with it and left it standing raw and impossible against the sky. Torres del Paine is that kind of place. You arrive and immediately understand why people cross oceans to get here.", "Our trek to the base of the Towers began at 4 AM with headlamps and cold air that burned the lungs pleasantly. For four hours we climbed through lenga beech forest, over boulders, past a glacial lake the color of grey silk. Then, at the final push — steep, breathless, thigh-burning — we crested the ridge.", "And there they were.", "Three granite pillars rising over 2,500 meters, turned pink-orange by the sunrise, reflected in the mirror-still lake below. Our guide, who had made this climb over two hundred times, still stopped and looked.", "Some things don't get ordinary no matter how many times you see them."] },
      { heading: "Enormous, untamed, indifferent to schedules", body: ["The rest of Patagonia matched this rhythm — enormous, untamed, indifferent to schedules. We watched condors circle over the Valle del Francés. We kayaked beside a calving glacier in grey morning light, surrounded by ice chunks the size of cars. We ate lamb roasted over open wood fires in estancias while the Patagonian wind shook the walls outside.", "Come prepared for weather that changes every hour. Come unprepared for how it will make you feel."] },
      { heading: "When to go", body: ["Best time to visit: November–March, the Patagonian summer, when the trails are open and the days are long."] },
    ],
    related: [],
    bookingCta: "Patagonia Wild — Torres del Paine & El Calafate — 11 Days",
  },
];

import { sherpaBlog } from "@/lib/blog-sherpa";
blogs.unshift(sherpaBlog);
