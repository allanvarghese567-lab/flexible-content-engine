import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ContentTypeSelector } from "./ContentTypeSelector";
import { ContentTypeConfig } from "../types";

const mockTypes: ContentTypeConfig[] = [
  {
    id: "youtube",
    name: "YouTube Channel",
    description: "YouTube system",
    stages: [],
    planTypes: ["launch"],
    checklist: [],
    isSystem: true,
  },
  {
    id: "kdp_book",
    name: "KDP Book",
    description: "KDP system",
    stages: [],
    planTypes: ["single_book"],
    checklist: [],
    isSystem: true,
  },
];

describe("ContentTypeSelector", () => {
  it("renders all content type buttons", () => {
    render(
      <ContentTypeSelector
        contentTypes={mockTypes}
        selectedId="youtube"
        onChange={() => {}}
      />
    );

    expect(screen.getByText("YouTube Channel")).toBeInTheDocument();
    expect(screen.getByText("KDP Book")).toBeInTheDocument();
  });

  it("calls onChange when a different type is clicked", () => {
    const handleChange = vi.fn();

    render(
      <ContentTypeSelector
        contentTypes={mockTypes}
        selectedId="youtube"
        onChange={handleChange}
      />
    );

    fireEvent.click(screen.getByText("KDP Book"));
    expect(handleChange).toHaveBeenCalledWith("kdp_book");
  });

  it("highlights the selected content type", () => {
    render(
      <ContentTypeSelector
        contentTypes={mockTypes}
        selectedId="kdp_book"
        onChange={() => {}}
      />
    );

    const kdpButton = screen.getByText("KDP Book");
    expect(kdpButton.className).toMatch(/accent/);
  });
});
