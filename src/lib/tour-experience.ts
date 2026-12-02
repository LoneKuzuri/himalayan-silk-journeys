import type { Day } from "@/lib/tour-everest";

export const FULL_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function seasonForMonth(month: string, region: string) {
  if (["March", "April", "May"].includes(month)) return { name: "Spring", note: "Rhododendron season on forest trails; warmer days, with cloud possible later in the day." };
  if (["September", "October", "November"].includes(month)) return { name: "Autumn", note: "Generally clearer mountain views and cool nights. September can still bring lingering monsoon rain." };
  if (["June", "July", "August"].includes(month)) return { name: "Monsoon", note: region === "Mustang" ? "Mustang's rain shadow can favour summer travel; access flights remain weather-dependent." : "Rain, cloud and slippery trails can affect mountain travel. Ask your designer about an alternative route." };
  if (month) return { name: "Winter", note: ["Chitwan", "Kathmandu"].includes(region) ? "Cool mornings and generally dry days; a quieter season for valley and lowland journeys." : "Cold nights, possible snow and reduced lodge availability on high trails; route suitability needs review." };
  return { name: "Your season", note: "Choose a month for a seasonal outlook. Weather and access vary; your designer will confirm the route for your dates." };
}

export function selectItineraryDay(days: Day[], day: number): Day | undefined {
  return days.find((d) => d.day === day);
}