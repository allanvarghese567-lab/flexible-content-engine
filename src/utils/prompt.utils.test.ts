import { describe, it, expect } from "vitest";
import { replacePlaceholders, areRequiredPlaceholdersFilled } from "./prompt.utils";
import { Prompt } from "../types";

const samplePrompt: Prompt = {
  id: "test_prompt",
  contentTypeId: "youtube",
  title: "Test Prompt",
  description: "A test prompt",
  placeholders: [
    {
      key: "NICHE",
      label: "Niche",
      required: true,
      type: "string",
      example: "faceless finance",
      minLength: 3,
    },
    {
      key: "OPTIONAL",
      label: "Optional Field",
      required: false,
      type: "string",
      example: "optional",
    },
  ],
  prompt: "I want to start a channel in [NICHE]. Optional note: [OPTIONAL].",
};

describe("replacePlaceholders", () => {
  it("should replace all placeholders with provided values", () => {
    const result = replacePlaceholders(samplePrompt, {
      NICHE: "AI Side Hustles",
      OPTIONAL: "extra info",
    });

    expect(result).toBe(
      "I want to start a channel in AI Side Hustles. Optional note: extra info."
    );
  });

  it("should trim whitespace from values", () => {
    const result = replacePlaceholders(samplePrompt, {
      NICHE: "  AI Tools  ",
      OPTIONAL: "",
    });

    expect(result).toContain("AI Tools");
    expect(result).not.toContain("  AI Tools  ");
  });

  it("should leave unreplaced placeholders if not provided", () => {
    const result = replacePlaceholders(samplePrompt, {
      NICHE: "Finance",
    });

    expect(result).toContain("Finance");
    expect(result).toContain("[OPTIONAL]");
  });
});

describe("areRequiredPlaceholdersFilled", () => {
  it("should return true when all required fields are filled", () => {
    const result = areRequiredPlaceholdersFilled(samplePrompt, {
      NICHE: "Something",
    });
    expect(result).toBe(true);
  });

  it("should return false when a required field is empty", () => {
    const result = areRequiredPlaceholdersFilled(samplePrompt, {
      NICHE: "   ",
    });
    expect(result).toBe(false);
  });

  it("should return false when a required field is missing", () => {
    const result = areRequiredPlaceholdersFilled(samplePrompt, {});
    expect(result).toBe(false);
  });

  it("should ignore optional fields", () => {
    const result = areRequiredPlaceholdersFilled(samplePrompt, {
      NICHE: "Valid",
      // OPTIONAL is not provided — should still pass
    });
    expect(result).toBe(true);
  });
});
