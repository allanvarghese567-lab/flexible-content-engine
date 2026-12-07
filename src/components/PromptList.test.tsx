import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PromptList } from "./PromptList";
import { Prompt } from "../types";

const mockPrompts: Prompt[] = [
  {
    id: "niche_score",
    contentTypeId: "youtube",
    title: "PROMPT 1 / NICHE SCORE",
    description: "Scores a niche idea",
    placeholders: [],
    prompt: "Test prompt [NICHE]",
  },
  {
    id: "competitor_dna",
    contentTypeId: "youtube",
    title: "PROMPT 2 / COMPETITOR DNA",
    description: "Reverse engineers a channel",
    placeholders: [],
    prompt: "Analyze [CHANNEL]",
  },
];

describe("PromptList", () => {
  it("renders all prompts", () => {
    render(
      <PromptList prompts={mockPrompts} selectedId={undefined} onSelect={() => {}} />
    );

    expect(screen.getByText(/NICHE SCORE/)).toBeInTheDocument();
    expect(screen.getByText(/COMPETITOR DNA/)).toBeInTheDocument();
  });

  it("calls onSelect when a prompt is clicked", () => {
    const handleSelect = vi.fn();

    render(
      <PromptList
        prompts={mockPrompts}
        selectedId={undefined}
        onSelect={handleSelect}
      />
    );

    fireEvent.click(screen.getByText(/NICHE SCORE/));
    expect(handleSelect).toHaveBeenCalledWith(mockPrompts[0]);
  });

  it("highlights the selected prompt", () => {
    render(
      <PromptList
        prompts={mockPrompts}
        selectedId="competitor_dna"
        onSelect={() => {}}
      />
    );

    const selected = screen.getByText(/COMPETITOR DNA/).closest("button");
    expect(selected?.className).toMatch(/bg-white\/10/);
  });
});
