import { describe, expect, it } from "vitest";
import { collectionRoadmap } from "@/lib/collection-roadmap";

describe("Collection timeline", () => {
  it("records the collection launch in 2023", () => {
    expect(collectionRoadmap.launchYear).toBe(2023);
  });
  it("marks the current chapter as Q4", () => {
    expect(collectionRoadmap.currentQuarter).toBe(4);
    expect(collectionRoadmap.currentYear).toBe(2026);
  });
});