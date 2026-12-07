import { describe, it, expect } from "vitest";
import { youtubePrompts } from "./youtube.prompts";
import { kdpPrompts } from "./kdp.prompts";

describe("YouTube Prompts", () => {
  it("should have 10 prompts", () => {
    expect(youtubePrompts).toHaveLength(10);
  });

  it("all prompts should belong to youtube content type", () => {
    youtubePrompts.forEach((p) => {
      expect(p.contentTypeId).toBe("youtube");
    });
  });

  it("all prompts should have at least one placeholder", () => {
    youtubePrompts.forEach((p) => {
      expect(p.placeholders.length).toBeGreaterThan(0);
    });
  });

  it("all prompts should contain placeholder markers in the prompt text", () => {
    youtubePrompts.forEach((p) => {
      p.placeholders.forEach((ph) => {
        expect(p.prompt).toContain(`[${ph.key}]`);
      });
    });
  });

  it("should have unique prompt ids", () => {
    const ids = youtubePrompts.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("KDP Prompts", () => {
  it("should have 10 prompts", () => {
    expect(kdpPrompts).toHaveLength(10);
  });

  it("all prompts should belong to kdp_book content type", () => {
    kdpPrompts.forEach((p) => {
      expect(p.contentTypeId).toBe("kdp_book");
    });
  });

  it("all prompts should have required fields", () => {
    kdpPrompts.forEach((p) => {
      expect(p.id).toBeTruthy();
      expect(p.title).toBeTruthy();
      expect(p.description).toBeTruthy();
      expect(p.prompt).toBeTruthy();
      expect(p.placeholders.length).toBeGreaterThan(0);
    });
  });
});
