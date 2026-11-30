import { Tool } from "../../types";

export const defaultTools: Tool[] = [
  {
    id: "tool_github",
    name: "GitHub",
    description: "Portfolio and sample projects",
    pricing: "Free",
    isSystem: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "tool_linkedin",
    name: "LinkedIn",
    description: "Profile, content, outreach",
    pricing: "Free (Premium optional)",
    isSystem: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "tool_upwork",
    name: "Upwork or similar",
    description: "Marketplace for first clients",
    pricing: "Free to join; service fees apply",
    isSystem: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "tool_calendy",
    name: "Calendly or similar",
    description: "Discovery call booking",
    pricing: "Free tier",
    isSystem: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "tool_notion",
    name: "Notion / Google Docs",
    description: "Proposals, case studies, tracking",
    pricing: "Free tier",
    isSystem: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "tool_loom",
    name: "Loom or similar",
    description: "Short demo videos",
    pricing: "Free tier",
    isSystem: true,
    createdAt: new Date().toISOString(),
  },
];
