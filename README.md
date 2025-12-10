# EditorX

A headless, framework-agnostic rich text editor with AI-powered features. Built on [ProseMirror](https://github.com/ProseMirror/prosemirror).

## Features

- **Headless Architecture:** Full design freedom with no predefined UI
- **Framework Agnostic:** Works with React, Vue, Svelte, or vanilla JavaScript
- **100+ Extensions:** Rich ecosystem of extensions for any editing need
- **AI-Powered:** Built-in AI extension for autocomplete, content analysis, and generation
- **Collaborative Editing:** Real-time collaboration support with Yjs

## Installation

```bash
npm install @editorx/core @editorx/starter-kit
```

### With React

```bash
npm install @editorx/react
```

### With Vue

```bash
npm install @editorx/vue-3
```

## Quick Start

```typescript
import { Editor } from '@editorx/core'
import StarterKit from '@editorx/starter-kit'

const editor = new Editor({
  element: document.querySelector('.editor'),
  extensions: [StarterKit],
  content: '<p>Hello World!</p>',
})
```

## AI Extension

EditorX includes a powerful AI extension for intelligent writing assistance:

```typescript
import { AIExtension } from '@editorx/extension-ai'

const editor = new Editor({
  extensions: [
    StarterKit,
    AIExtension.configure({
      apiEndpoint: '/api/ai',
      enableAutocomplete: true,
      enableSelectionAnalysis: true,
      enableGeneration: true,
    }),
  ],
})
```

### AI Features

- **Autocomplete:** Ghost text suggestions while typing (Tab to accept)
- **Selection Analysis:** Transform selected text (summarize, rewrite, expand, simplify)
- **Content Generation:** Generate content from prompts

See [docs/AI-SETUP.md](docs/AI-SETUP.md) for detailed setup instructions.

## Documentation

- [AI Setup Guide](docs/AI-SETUP.md)
- [CLAUDE.md](CLAUDE.md) - Development guidelines

## Development

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm run build

# Run demos
pnpm run dev

# Run tests
pnpm run test:unit
```

## Project Structure

```
packages/
  core/           # Core editor functionality
  react/          # React bindings
  vue-3/          # Vue 3 bindings
  starter-kit/    # Common extensions bundle
  extension-ai/   # AI-powered features
  extension-*/    # Individual extensions
demos/            # Demo applications
server/           # Sample AI backend server
```

## License

MIT License - see [LICENSE.md](LICENSE.md)

---

*EditorX is a fork of [Tiptap](https://github.com/ueberdosis/tiptap) with additional AI capabilities.*
