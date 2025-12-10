import './styles.scss'

import Document from '@editorx/extension-document'
import Paragraph from '@editorx/extension-paragraph'
import Text from '@editorx/extension-text'
import Heading from '@editorx/extension-heading'
import Bold from '@editorx/extension-bold'
import Italic from '@editorx/extension-italic'
import BulletList from '@editorx/extension-bullet-list'
import ListItem from '@editorx/extension-list-item'
import { AIExtension } from '@editorx/extension-ai'
import { EditorContent, useEditor } from '@editorx/react'
import React, { useState, useCallback } from 'react'

const API_ENDPOINT = 'http://localhost:3001/api/ai'

export default () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [suggestion, setSuggestion] = useState<string | null>(null)

  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Text,
      Heading.configure({ levels: [1, 2, 3] }),
      Bold,
      Italic,
      BulletList,
      ListItem,
      AIExtension.configure({
        apiEndpoint: API_ENDPOINT,
        enableAutocomplete: true,
        autocompleteDelay: 500,
        autocompleteMinChars: 10,
        enableSelectionAnalysis: true,
        enableGeneration: true,
        onSuggestion: (text) => setSuggestion(text),
        onLoadingStart: () => setIsLoading(true),
        onLoadingEnd: () => setIsLoading(false),
        onError: (err) => setError(err.message),
      }),
    ],
    content: `
      <h2>AI-Powered Writing Assistant</h2>
      <p>Start typing to see AI autocomplete suggestions appear as ghost text. Press <strong>Tab</strong> to accept or <strong>Escape</strong> to dismiss.</p>
      <p>Try continuing this sentence: The future of artificial intelligence</p>
      <h3>Selection Analysis</h3>
      <p>Select any text and use the buttons below to transform it with AI. You can summarize, rewrite, expand, or simplify the selected content.</p>
      <h3>Content Generation</h3>
      <p>Use the generate button to create new content from a prompt. The AI will insert the generated text at your cursor position.</p>
    `,
  })

  const handleAnalyze = useCallback(
    (action: 'summarize' | 'rewrite' | 'expand' | 'simplify') => {
      if (!editor) return
      editor.commands.analyzeSelection(action)
    },
    [editor],
  )

  const handleGenerate = useCallback(() => {
    if (!editor) return
    const prompt = window.prompt('Enter a prompt for content generation:')
    if (prompt) {
      editor.commands.generateContent(prompt)
    }
  }, [editor])

  const clearError = useCallback(() => setError(null), [])

  return (
    <div className="ai-demo">
      <div className="ai-demo__toolbar">
        <div className="ai-demo__toolbar-group">
          <span className="ai-demo__label">Selection Actions:</span>
          <button
            onClick={() => handleAnalyze('summarize')}
            disabled={isLoading}
            className="ai-demo__button"
          >
            Summarize
          </button>
          <button
            onClick={() => handleAnalyze('rewrite')}
            disabled={isLoading}
            className="ai-demo__button"
          >
            Rewrite
          </button>
          <button
            onClick={() => handleAnalyze('expand')}
            disabled={isLoading}
            className="ai-demo__button"
          >
            Expand
          </button>
          <button
            onClick={() => handleAnalyze('simplify')}
            disabled={isLoading}
            className="ai-demo__button"
          >
            Simplify
          </button>
        </div>
        <div className="ai-demo__toolbar-group">
          <span className="ai-demo__label">Generate:</span>
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="ai-demo__button ai-demo__button--primary"
          >
            Generate Content
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="ai-demo__status ai-demo__status--loading">
          <span className="ai-demo__spinner"></span>
          AI is thinking...
        </div>
      )}

      {error && (
        <div className="ai-demo__status ai-demo__status--error">
          <span>Error: {error}</span>
          <button onClick={clearError} className="ai-demo__close">
            &times;
          </button>
        </div>
      )}

      {suggestion && !isLoading && (
        <div className="ai-demo__status ai-demo__status--suggestion">
          <span>Suggestion available - Press Tab to accept</span>
        </div>
      )}

      <EditorContent editor={editor} className="ai-demo__editor" />

      <div className="ai-demo__info">
        <h4>How to use:</h4>
        <ul>
          <li><strong>Autocomplete:</strong> Type naturally and wait 500ms. Ghost text will appear. Press Tab to accept, Escape to dismiss.</li>
          <li><strong>Selection Analysis:</strong> Select text, then click Summarize, Rewrite, Expand, or Simplify.</li>
          <li><strong>Content Generation:</strong> Place cursor where you want content, click Generate, and enter a prompt.</li>
        </ul>
        <p className="ai-demo__note">
          <strong>Note:</strong> This demo requires the backend server running on <code>http://localhost:3001</code>.
          <br />
          Run <code>cd server && npm install && npm start</code> to start it.
        </p>
      </div>
    </div>
  )
}
