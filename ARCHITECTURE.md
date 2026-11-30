# Architecture Overview

## Goal

Build **one flexible system** that can handle different content types (YouTube, KDP Books, Courses, Newsletters, etc.) without creating separate code paths for each.

## Core Concept: ContentType Config

Every content type is defined by a configuration object:

```ts
interface ContentTypeConfig {
  id: string;
  name: string;
  description: string;
  stages: string[];
  planTypes: PlanType[];
  checklist: ChecklistItem[];
  isSystem: boolean;
}
```

## How it works

1. User selects a Content Type (YouTube / KDP / Custom)
2. System loads:
   - Stages
   - Available Prompts (filtered by contentTypeId)
   - Allowed PlanTypes
   - Checklist
3. UI and services adapt automatically

## Adding a new Content Type

1. Create a new file in `src/config/contentTypes/`
2. Define stages, planTypes, and checklist
3. Add related prompts with `contentTypeId`
4. Register it in `src/config/contentTypes/index.ts`

No changes needed in the core services or UI logic.

## Future Extensions

- User-created content types
- Prompt versioning
- Content plans with status tracking
- Supabase / local storage persistence
- React frontend with dynamic forms
