import { describe, it, expect } from "vitest";
import { depositUsd, luhn, simulateCharge, expiryValid } from "./demo-payment";
describe("demo payment", () => {
  it("deposit is 25% per guest", () => expect(depositUsd(8000, 2)).toBe(4000));
  it("accepts test card 4242", () => expect(luhn("4242 4242 4242 4242")).toBe(true));
  it("rejects bad number", () => expect(luhn("4242 4242 4242 4241")).toBe(false));
  it("decline card fails", () => expect(simulateCharge("4000 0000 0000 0002")).toBe("failed"));
  it("expired card invalid", () => expect(expiryValid("01/20", new Date(2026, 10, 1))).toBe(false));
});
