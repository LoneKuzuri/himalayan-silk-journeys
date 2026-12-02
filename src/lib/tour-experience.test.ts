import { describe, expect, it } from "vitest";
import { journeys } from "./journeys";
import { getTour } from "./tours";
import { seasonForMonth, selectItineraryDay } from "./tour-experience";

describe("Mardi Himal circuit", () => {
  it("provides its own eight-day itinerary", () => {
    const tour = getTour("mardi-himal-luxury-ridge-trek");
    expect(tour?.days.map((d) => d.day)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(tour?.days[2]?.title).toBe("Australian Camp to Forest Camp");
  });
  it("distinguishes the 4500m excursion from overnight altitude", () => {
    const tour = getTour("mardi-himal-luxury-ridge-trek");
    expect(tour?.maxAltitude).toBe("4,500 m");
    expect(tour?.days[5]?.peakElevation).toBe(4500);
    expect(tour?.days[5]?.elevation).toBe(3250);
  });
  it("includes day five acclimatization", () => {
    expect(getTour("mardi-himal-luxury-ridge-trek")?.days[4]?.acclimatization).toBe(true);
  });
  it("is available through the Annapurna circuit registry", () => {
    const circuit = journeys.find((j) => j.slug === "mardi-himal-luxury-ridge-trek");
    expect(circuit?.region).toBe("Annapurna");
    expect(circuit?.minDays).toBe(8);
    expect(circuit?.maxDays).toBe(8);
  });
  it("uses the confirmed starting price of 5450 USD", () => {
    expect(journeys.find((j) => j.slug === "mardi-himal-luxury-ridge-trek")?.fromUsd).toBe(5450);
  });
});

describe("tour selections", () => {
  it("selects the requested day rather than the first day", () => {
    const days = getTour("mardi-himal-luxury-ridge-trek")?.days ?? [];
    expect(selectItineraryDay(days, 6)?.peakElevation).toBe(4500);
    expect(selectItineraryDay(days, 99)).toBeUndefined();
  });
  it("maps the selected month to the correct travel season", () => {
    expect(seasonForMonth("April", "Annapurna").name).toBe("Spring");
    expect(seasonForMonth("October", "Annapurna").name).toBe("Autumn");
    expect(seasonForMonth("July", "Annapurna").name).toBe("Monsoon");
  });
});