import { describe, it, expect } from "vitest";
import { defaultTools } from "./default.tools";

describe("Default Tools", () => {
  it("should have at least 5 default tools", () => {
    expect(defaultTools.length).toBeGreaterThanOrEqual(5);
  });

  it("all default tools should be marked as system tools", () => {
    defaultTools.forEach((tool) => {
      expect(tool.isSystem).toBe(true);
    });
  });

  it("all tools should have required fields", () => {
    defaultTools.forEach((tool) => {
      expect(tool.id).toBeTruthy();
      expect(tool.name).toBeTruthy();
      expect(tool.description).toBeTruthy();
      expect(tool.pricing).toBeTruthy();
      expect(tool.createdAt).toBeTruthy();
    });
  });

  it("should have unique tool ids", () => {
    const ids = defaultTools.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
