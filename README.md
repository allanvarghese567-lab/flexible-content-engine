# Flexible Content Engine

A **content-type driven** system for AI-assisted content creation.

Supports multiple content types (YouTube, KDP Books, Courses, etc.) using a single flexible architecture.
Users can also create their own content types.

## Core Idea

Instead of hardcoding separate systems for YouTube / KDP / Courses, everything is driven by a `ContentType` configuration.

- Prompts
- Plan Types
- Checklists
- Stages
- Templates

All adapt automatically based on the selected content type.

## Supported Content Types (Default)

| Content Type | Description |
|--------------|-------------|
| `youtube` | Faceless YouTube channel system |
| `kdp_book` | Amazon KDP book publishing |
| `custom` | User-defined content types |

## Architecture

```
src/
├── types/
├── config/
│   ├── contentTypes/
│   │   ├── youtube.ts
│   │   └── kdp_book.ts
│   └── index.ts
├── data/
│   └── prompts/
├── services/
├── repositories/
└── di/
```

## Key Features

- Content-Type driven (no hardcoded flows)
- Dynamic prompts & placeholders
- Content plans with PlanType
- Versioning support
- Checklist per content type
- Easy to add new content types

## Getting Started

```bash
npm install
npm run dev
```

## License

MIT
