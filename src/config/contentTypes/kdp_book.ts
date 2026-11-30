import { ContentTypeConfig } from "../../types";

export const kdpBookContentType: ContentTypeConfig = {
  id: "kdp_book",
  name: "KDP Book",
  description: "AI-assisted Amazon KDP book publishing system",
  isSystem: true,
  stages: [
    "Idea Validation",
    "Outline",
    "Writing",
    "Packaging",
    "Launch",
  ],
  planTypes: ["single_book", "series", "rapid_release", "launch_sprint", "evergreen"],
  checklist: [
    { id: "kdp_1", label: "Validate book idea / niche", stage: "Idea Validation" },
    { id: "kdp_2", label: "Analyze top competing books", stage: "Idea Validation" },
    { id: "kdp_3", label: "Create detailed outline", stage: "Outline" },
    { id: "kdp_4", label: "Write all chapters", stage: "Writing" },
    { id: "kdp_5", label: "Generate Title + Subtitle", stage: "Packaging" },
    { id: "kdp_6", label: "Write Book Description", stage: "Packaging" },
    { id: "kdp_7", label: "Create Cover Brief", stage: "Packaging" },
    { id: "kdp_8", label: "Research keywords & categories", stage: "Packaging" },
    { id: "kdp_9", label: "Create 14-day launch plan", stage: "Launch" },
  ],
};
