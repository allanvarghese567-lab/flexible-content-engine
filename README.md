# Flexible Content Engine

A **content-type driven** system for AI-assisted content creation.

Supports multiple content types (YouTube, KDP Books, Courses, etc.) using a single flexible architecture.
Users can also create their own content types and tools.

## Features

- Content-Type driven (YouTube + KDP Book out of the box)
- 10 YouTube prompts + 10 KDP prompts
- Dynamic forms with placeholder validation
- Content plans (table view)
- Checklists per content type
- Tools panel with **Add Tool** support (persisted in localStorage)
- **React Router** with fallback 404 page
- Feature tests with Vitest + React Testing Library

## Routes

| Path | Page |
|------|------|
| `/` | Prompts (default) |
| `/plans` | Plans |
| `/checklists` | Checklists |
| `/tools` | Tools |
| `/home` | Redirects to `/` |
| `*` (any other) | **404 Fallback** → Not Found page |

## Getting Started

```bash
git clone https://github.com/allanvarghese567-lab/flexible-content-engine.git
cd flexible-content-engine
npm install
npm run dev
```

Open http://localhost:5173

## Testing

```bash
# Run all tests once
npm run test:run

# Watch mode
npm test

# Coverage report
npm run test:coverage
```

## Project Structure

```
src/
├── components/          # UI components
├── pages/               # Route pages (Prompts, Plans, Checklists, Tools, 404)
├── config/contentTypes/ # YouTube + KDP configs
├── data/
│   ├── prompts/
│   ├── tools/
│   └── sample-plans/
├── services/
├── types/
├── utils/
└── test/
```

## License

MIT
