# EditorX AI Extension Setup Guide

This guide explains how to set up and test the AI features in EditorX.

## Overview

The AI extension provides:
- **Autocomplete** - Ghost text suggestions while typing (Tab to accept, Escape to dismiss)
- **Selection Analysis** - Transform selected text (summarize, rewrite, expand, simplify)
- **Content Generation** - Generate content from prompts at cursor position

## Architecture

```
┌─────────────────┐     HTTP      ┌─────────────────┐     API      ┌─────────────┐
│  EditorX        │ ──────────▶  │  Backend Server │ ──────────▶  │   OpenAI    │
│  (Browser)      │              │  (Express)      │              │   API       │
└─────────────────┘              └─────────────────┘              └─────────────┘
```

## 1. Backend Server Setup

The backend server proxies requests to OpenAI, keeping your API key secure.

### Location
```
server/
├── package.json      # Dependencies (express, openai, cors, dotenv)
├── index.js          # Server implementation
└── .env.example      # Environment template
```

### Installation

```bash
cd server
npm install
```

### Configuration

Create a `.env` file with your OpenAI API key:

```bash
cp .env.example .env
# Edit .env and add your API key
```

```env
OPENAI_API_KEY=sk-your-api-key-here
PORT=3001
```

### Start the Server

```bash
npm start
# or for development with auto-reload:
npm run dev
```

Server runs on `http://localhost:3001`

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/ai/autocomplete` | POST | Generate text completions |
| `/api/ai/analyze` | POST | Analyze/transform selected text |
| `/api/ai/generate` | POST | Generate content from prompt |
| `/api/health` | GET | Health check |

#### Autocomplete Request
```json
{
  "context": "The text before the cursor...",
  "options": {
    "maxTokens": 50,
    "temperature": 0.7,
    "model": "gpt-4o-mini"
  }
}
```

#### Analyze Request
```json
{
  "text": "Selected text to analyze",
  "action": "summarize | rewrite | expand | simplify | analyze",
  "options": {
    "tone": "professional"
  }
}
```

#### Generate Request
```json
{
  "prompt": "Write a paragraph about...",
  "context": "Optional surrounding document text",
  "options": {
    "maxTokens": 500,
    "format": "paragraph | list | code"
  }
}
```

## 2. AI Extension Package

### Location
```
packages/extension-ai/
├── src/
│   ├── index.ts              # Public exports
│   ├── ai-extension.ts       # Main extension
│   ├── types.ts              # TypeScript types
│   ├── api/
│   │   └── client.ts         # HTTP client for backend
│   └── plugins/
│       └── autocomplete-plugin.ts  # Ghost text plugin
├── package.json
└── tsup.config.ts
```

### Usage in Your Editor

```typescript
import { AIExtension } from '@editorx/extension-ai'

const editor = new Editor({
  extensions: [
    // ... other extensions
    AIExtension.configure({
      apiEndpoint: 'http://localhost:3001/api/ai',
      enableAutocomplete: true,
      autocompleteDelay: 500,        // ms to wait before requesting
      autocompleteMinChars: 10,      // min chars before triggering
      enableSelectionAnalysis: true,
      enableGeneration: true,
      onSuggestion: (text) => console.log('Suggestion:', text),
      onLoadingStart: () => console.log('Loading...'),
      onLoadingEnd: () => console.log('Done'),
      onError: (err) => console.error('Error:', err),
    }),
  ],
})
```

### Commands

```typescript
// Accept the current ghost text suggestion
editor.commands.acceptAISuggestion()

// Dismiss the current suggestion
editor.commands.dismissAISuggestion()

// Analyze selected text
editor.commands.analyzeSelection('summarize')  // or 'rewrite', 'expand', 'simplify'

// Generate content at cursor
editor.commands.generateContent('Write a conclusion paragraph')
```

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Accept autocomplete suggestion |
| `Escape` | Dismiss autocomplete suggestion |

## 3. Demo Application

### Location
```
demos/src/Extensions/AI/React/
├── index.html        # Vite entry
├── index.tsx         # React demo component
└── styles.scss       # Styling including ghost text
```

### Running the Demo

**Terminal 1 - Start Backend:**
```bash
cd server
npm install
npm start
```

**Terminal 2 - Start Demo Server:**
```bash
pnpm run dev
```

**Open in Browser:**
```
http://localhost:3000/src/Extensions/AI/React/
```

### Demo Features

1. **Autocomplete**
   - Type at least 10 characters
   - Wait 500ms for ghost text to appear
   - Press Tab to accept or Escape to dismiss

2. **Selection Analysis**
   - Select text in the editor
   - Click one of: Summarize, Rewrite, Expand, Simplify
   - Selected text is replaced with AI result

3. **Content Generation**
   - Place cursor where you want content
   - Click "Generate Content"
   - Enter a prompt in the dialog
   - Content is inserted at cursor position

## 4. CSS Styling

The ghost text suggestion uses this class:

```scss
.editorx-ai-suggestion {
  opacity: 0.4;
  color: #6366f1;
  pointer-events: none;
  font-style: italic;
}
```

Add this to your application's styles for proper ghost text rendering.

## 5. Troubleshooting

### "OPENAI_API_KEY not set" warning
Create a `.env` file in the `server/` directory with your API key.

### Autocomplete not appearing
- Ensure backend server is running on port 3001
- Check browser console for CORS or network errors
- Verify you've typed at least 10 characters
- Wait 500ms after stopping typing

### "Failed to fetch" errors
- Verify backend server is running: `curl http://localhost:3001/api/health`
- Check that CORS is properly configured (should work by default)

### Selection analysis not working
- Ensure text is selected before clicking action buttons
- Check that `enableSelectionAnalysis: true` is set

## 6. Production Considerations

1. **API Key Security**: Never expose your OpenAI API key in frontend code. Always use a backend proxy.

2. **Rate Limiting**: Consider adding rate limiting to your backend to prevent abuse.

3. **Caching**: For production, consider caching common completions.

4. **Error Handling**: The extension includes basic error handling. Customize `onError` callback for your needs.

5. **Cost Management**: Monitor OpenAI API usage. Consider setting `maxTokens` limits.
