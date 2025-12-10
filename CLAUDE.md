# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands

```bash
# Install dependencies (uses pnpm)
pnpm install

# Build all packages (uses Turborepo)
pnpm run build

# Start demos dev server (http://localhost:3000)
pnpm run start   # or: pnpm run dev

# Linting
pnpm run lint           # Check all packages
pnpm run lint:fix       # Auto-fix lint issues

# Testing
pnpm run test:unit      # Run unit tests with Vitest
pnpm run test:unit:dev  # Run unit tests in watch mode
pnpm run test:e2e       # Run Cypress E2E tests
pnpm run test:e2e:open  # Open Cypress interactive mode
pnpm run test           # Full test suite (build + e2e + unit)

# Run a single unit test file
pnpm exec vitest run packages/core/__tests__/isActive.spec.ts

# Type check after completing a feature
pnpm exec tsc --noEmit
```

## Repository Architecture

This is a **pnpm monorepo** using **Turborepo** for builds. Packages are in `packages/` and deprecated packages in `packages-deprecated/`.

### Core Package Structure

- **`@editorx/core`** - The foundation. Contains the `Editor` class, `Extension`/`Node`/`Mark` base classes, commands, helpers, and utilities. All packages import from here.

- **`@editorx/pm/*`** - Re-exports of ProseMirror packages (`@editorx/pm/model`, `@editorx/pm/state`, `@editorx/pm/view`, etc.). Always import ProseMirror through these.

- **`@editorx/react`**, **`@editorx/vue-3`**, **`@editorx/vue-2`** - Framework bindings providing hooks (`useEditor`), components (`EditorContent`), and NodeView renderers.

- **`@editorx/starter-kit`** - Pre-configured bundle of common extensions for quick setup.

- **`@editorx/extension-*`** - Individual extensions (bold, link, table, image, ai, etc.)

- **`@editorx/extension-ai`** - AI-powered features: autocomplete, selection analysis, content generation.

### Extension Architecture

EditorX uses a three-tier extension system built on ProseMirror:

1. **Extension** - Behavior-only (no schema). Use for adding commands, keyboard shortcuts, plugins.
2. **Node** - Adds a block or inline element to the schema (paragraph, image, codeBlock).
3. **Mark** - Adds inline formatting to the schema (bold, italic, link).

Create extensions using static factory methods:
```typescript
import { Extension, Node, Mark } from '@editorx/core'

Extension.create({ name: 'myExtension', ... })
Node.create({ name: 'myNode', ... })
Mark.create({ name: 'myMark', ... })
```

### AI Extension

The AI extension provides intelligent editing features:

```typescript
import { AIExtension } from '@editorx/extension-ai'

const editor = new Editor({
  extensions: [
    AIExtension.configure({
      apiEndpoint: '/api/ai',  // Your backend proxy
      enableAutocomplete: true,
      autocompleteDelay: 500,
      enableSelectionAnalysis: true,
      enableGeneration: true,
    }),
  ],
})

// Commands
editor.commands.acceptAISuggestion()   // Accept Tab completion
editor.commands.dismissAISuggestion()  // Dismiss with Escape
editor.commands.analyzeSelection('summarize')  // 'rewrite', 'expand', 'simplify'
editor.commands.generateContent('Write about...')
```

**Backend API Contract:**
- `POST /api/ai/autocomplete` - `{ context: string }` → `{ suggestion: string }`
- `POST /api/ai/analyze` - `{ text: string, action: string }` → `{ result: string }`
- `POST /api/ai/generate` - `{ prompt: string, context?: string }` → `{ content: string }`

### Key Source Locations

- Commands: `packages/core/src/commands/`
- Helpers (DOM, content, selection): `packages/core/src/helpers/`
- Input/Paste rules: `packages/core/src/inputRules/`, `packages/core/src/pasteRules/`
- Core extensions: `packages/core/src/extensions/`
- AI extension: `packages/extension-ai/src/`
- Unit tests: `packages/<name>/__tests__/*.spec.ts`
- E2E tests: `demos/src/**/*.spec.js`
- Demo app: `demos/src/`

### CSS Class Names

The editor uses `.editorx` as its root CSS class (not `.tiptap`).

## Testing

Unit tests use **Vitest** with happy-dom. E2E tests use **Cypress** against the demos app at localhost:3000.

Test files live in `packages/<name>/__tests__/` and E2E specs in `demos/src/<Category>/<Demo>/React/index.spec.js`.

## Contributing Notes

- Include a **changeset** for any package changes: `pnpm changeset`
- Run tests and linter before committing
- Create demos with: `pnpm run make:demo` (prompts for name/category)
- Use `Dev` category for local-only demos (gitignored)
