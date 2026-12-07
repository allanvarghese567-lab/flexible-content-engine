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
- Feature tests with Vitest + React Testing Library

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

### What is tested

| Area | Tests |
|------|-------|
| Content Types | Loading YouTube & KDP configs |
| Prompts | Count, uniqueness, placeholder markers |
| Placeholder utils | Replacement + required field checks |
| ContentTypeSelector | Rendering + click behavior |
| PromptList | Rendering + selection |
| DynamicPromptForm | Validation + generate flow |
| Tools | Default tools integrity |

## Project Structure

```
src/
├── components/          # UI components
├── config/contentTypes/ # YouTube + KDP configs
├── data/
│   ├── prompts/         # Prompt definitions
│   ├── tools/           # Default tools
│   └── sample-plans/
├── services/
├── types/
├── utils/               # Shared helpers (replacePlaceholders, etc.)
└── test/                # Test setup
```

## License

MIT
