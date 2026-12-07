import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DynamicPromptForm } from "./DynamicPromptForm";
import { Prompt } from "../types";

const samplePrompt: Prompt = {
  id: "test_prompt",
  contentTypeId: "youtube",
  title: "PROMPT 1 / NICHE SCORE",
  description: "Scores a niche idea",
  placeholders: [
    {
      key: "NICHE",
      label: "Niche",
      required: true,
      type: "string",
      example: "faceless personal finance",
      minLength: 3,
      description: "The niche you want to evaluate",
    },
  ],
  prompt: "I want to start a faceless YouTube channel in the niche: [NICHE].",
};

describe("DynamicPromptForm", () => {
  it("renders the prompt title and description", () => {
    render(<DynamicPromptForm prompt={samplePrompt} onGenerate={() => {}} />);

    expect(screen.getByText(/NICHE SCORE/)).toBeInTheDocument();
    expect(screen.getByText(/Scores a niche idea/)).toBeInTheDocument();
  });

  it("renders input fields for placeholders", () => {
    render(<DynamicPromptForm prompt={samplePrompt} onGenerate={() => {}} />);

    expect(screen.getByLabelText(/Niche/)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/faceless personal finance/)).toBeInTheDocument();
  });

  it("shows validation error when required field is empty on submit", async () => {
    const user = userEvent.setup();
    render(<DynamicPromptForm prompt={samplePrompt} onGenerate={() => {}} />);

    await user.click(screen.getByRole("button", { name: /Generate Prompt/i }));

    await waitFor(() => {
      expect(screen.getByText(/required/i)).toBeInTheDocument();
    });
  });

  it("calls onGenerate with replaced prompt when form is valid", async () => {
    const user = userEvent.setup();
    const handleGenerate = vi.fn();

    render(
      <DynamicPromptForm prompt={samplePrompt} onGenerate={handleGenerate} />
    );

    const input = screen.getByPlaceholderText(/faceless personal finance/);
    await user.type(input, "AI Side Hustles");
    await user.click(screen.getByRole("button", { name: /Generate Prompt/i }));

    await waitFor(() => {
      expect(handleGenerate).toHaveBeenCalled();
      const generated = handleGenerate.mock.calls[0][0];
      expect(generated).toContain("AI Side Hustles");
      expect(generated).not.toContain("[NICHE]");
    });
  });
});
