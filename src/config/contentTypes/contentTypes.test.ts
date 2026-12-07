import { describe, it, expect } from "vitest";
import { getAllContentTypes, getContentTypeConfig } from "./index";

describe("Content Types", () => {
  it("should return all system content types", () => {
    const types = getAllContentTypes();
    expect(types.length).toBeGreaterThanOrEqual(2);
    expect(types.map((t) => t.id)).toContain("youtube");
    expect(types.map((t) => t.id)).toContain("kdp_book");
  });

  it("should get YouTube content type config", () => {
    const config = getContentTypeConfig("youtube");
    expect(config).toBeDefined();
    expect(config?.name).toBe("YouTube Channel");
    expect(config?.stages.length).toBeGreaterThan(0);
    expect(config?.checklist.length).toBeGreaterThan(0);
    expect(config?.planTypes).toContain("launch");
  });

  it("should get KDP content type config", () => {
    const config = getContentTypeConfig("kdp_book");
    expect(config).toBeDefined();
    expect(config?.name).toBe("KDP Book");
    expect(config?.stages).toContain("Idea Validation");
    expect(config?.stages).toContain("Launch");
  });

  it("should return undefined for unknown content type", () => {
    const config = getContentTypeConfig("nonexistent");
    expect(config).toBeUndefined();
  });
});
