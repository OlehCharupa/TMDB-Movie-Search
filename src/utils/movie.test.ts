import { describe, it, expect } from "vitest";
import { getYear } from "./movie";

describe("getYear", () => {
  it("returns correct year", () => {
    expect(getYear("2020-05-01")).toBe(2020);
  });

  it("returns empty string if no date", () => {
    expect(getYear(undefined)).toBe("");
  });
});