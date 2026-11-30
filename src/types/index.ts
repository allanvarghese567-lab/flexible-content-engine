export type ContentTypeId = "youtube" | "kdp_book" | "online_course" | "newsletter" | "custom" | string;

export interface Placeholder {
  key: string;
  label: string;
  required: boolean;
  type: "string";
  example: string;
  minLength?: number;
  description?: string;
}

export interface Prompt {
  id: string;
  contentTypeId: ContentTypeId;
  title: string;
  description: string;
  stage?: string;
  placeholders: Placeholder[];
  prompt: string;
  isSystem?: boolean;
}

export type PlanType =
  | "launch"
  | "foundation"
  | "series"
  | "growth_sprint"
  | "evergreen"
  | "single_book"
  | "rapid_release"
  | "launch_sprint"
  | "custom";

export interface ContentPlanItem {
  week: number;
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  title: string;
  format: string;
  purpose: string;
  keyword?: string;
  status?: "idea" | "scripted" | "produced" | "uploaded" | "published";
}

export interface ContentPlan {
  id: string;
  contentTypeId: ContentTypeId;
  planType: PlanType;
  title: string;
  niche?: string;
  frequency?: string;
  items: ContentPlanItem[];
  createdAt: string;
  updatedAt: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  stage: string;
  completed?: boolean;
}

export interface ContentTypeConfig {
  id: ContentTypeId;
  name: string;
  description: string;
  stages: string[];
  planTypes: PlanType[];
  checklist: ChecklistItem[];
  isSystem: boolean;
}

export type PromptInputs = Record<string, string>;

// Tools
export interface Tool {
  id: string;
  name: string;
  description: string;
  pricing: string;          // e.g. "Free", "Free tier", "Paid"
  contentTypeId?: string;   // optional link to a content type
  url?: string;
  isSystem?: boolean;
  createdAt: string;
}
