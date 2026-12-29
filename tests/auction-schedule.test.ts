import { describe, expect, it } from "vitest";
import { validateAuctionSchedule } from "../src/lib/auction/schedule";

describe("validateAuctionSchedule", () => {
  const now = new Date("2027-01-01T10:00:00Z");
  const start = new Date("2027-01-01T11:00:00Z");
  const end = new Date("2027-01-01T12:00:00Z");

  it("accepts a future schedule lasting exactly one hour", () => {
    expect(validateAuctionSchedule(start, end, now)).toEqual({ valid: true });
  });

  it("accepts a schedule starting now and lasting more than one hour", () => {
    expect(validateAuctionSchedule(now, end, now)).toEqual({ valid: true });
  });

  it("rejects a start one millisecond in the past", () => {
    const past = new Date(now.getTime() - 1);
    expect(validateAuctionSchedule(past, end, now)).toEqual({
      valid: false,
      reason: "Auction start cannot be in the past.",
    });
  });

  it("rejects equal or reversed start and end times", () => {
    for (const invalidEnd of [start, now]) {
      expect(validateAuctionSchedule(start, invalidEnd, now)).toEqual({
        valid: false,
        reason: "Auction end must be after its start.",
      });
    }
  });

  it("rejects a duration one millisecond below the minimum", () => {
    const shortEnd = new Date(end.getTime() - 1);
    expect(validateAuctionSchedule(start, shortEnd, now)).toEqual({
      valid: false,
      reason: "Auction must last at least one hour.",
    });
  });

  it("rejects invalid dates in any argument", () => {
    const invalid = new Date(Number.NaN);
    for (const args of [
      [invalid, end, now],
      [start, invalid, now],
      [start, end, invalid],
    ] as const) {
      expect(validateAuctionSchedule(...args)).toEqual({
        valid: false,
        reason: "Invalid auction date.",
      });
    }
  });
});
