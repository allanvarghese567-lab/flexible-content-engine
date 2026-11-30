import { ContentTypeConfig } from "../../types";

export const youtubeContentType: ContentTypeConfig = {
  id: "youtube",
  name: "YouTube Channel",
  description: "Faceless YouTube channel creation and growth system",
  isSystem: true,
  stages: [
    "Niche Validation",
    "Competitor Research",
    "Channel Identity",
    "Content Planning",
    "Video Production",
    "Growth",
  ],
  planTypes: ["launch", "foundation", "series", "growth_sprint", "evergreen"],
  checklist: [
    { id: "yt_1", label: "Run Niche Score", stage: "Niche Validation" },
    { id: "yt_2", label: "Analyze 2-3 competitors", stage: "Competitor Research" },
    { id: "yt_3", label: "Define Channel Identity", stage: "Channel Identity" },
    { id: "yt_4", label: "Generate Keyword Research", stage: "Content Planning" },
    { id: "yt_5", label: "Create 30-Day Upload Plan", stage: "Content Planning" },
    { id: "yt_6", label: "Write first 4 foundation videos", stage: "Video Production" },
    { id: "yt_7", label: "Set growth milestones", stage: "Growth" },
  ],
};
