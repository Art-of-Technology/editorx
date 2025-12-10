import { Extension } from '@editorx/core'

import { AIClient } from './api/client.js'
import { AutocompletePluginKey, createAutocompletePlugin } from './plugins/autocomplete-plugin.js'
import type { AIExtensionOptions, AIExtensionStorage, AnalyzeRequest } from './types.js'

declare module '@editorx/core' {
  interface Commands<ReturnType> {
    ai: {
      /**
       * Accept the current AI suggestion
       */
      acceptAISuggestion: () => ReturnType

      /**
       * Dismiss the current AI suggestion
       */
      dismissAISuggestion: () => ReturnType

      /**
       * Analyze selected text with the given action
       */
      analyzeSelection: (action: AnalyzeRequest['action']) => ReturnType

      /**
       * Generate content from a prompt
       */
      generateContent: (prompt: string) => ReturnType
    }
  }
}

/**
 * AI Extension for EditorX
 *
 * Provides AI-powered features including:
 * - Autocomplete suggestions (Tab to accept)
 * - Selection analysis (summarize, rewrite, expand, simplify)
 * - Content generation from prompts
 *
 * @example
 * ```ts
 * import { AIExtension } from '@editorx/extension-ai'
 *
 * const editor = new Editor({
 *   extensions: [
 *     AIExtension.configure({
 *       apiEndpoint: '/api/ai',
 *       enableAutocomplete: true,
 *       autocompleteDelay: 500,
 *     }),
 *   ],
 * })
 * ```
 */
export const AIExtension = Extension.create<AIExtensionOptions, AIExtensionStorage>({
  name: 'ai',

  addOptions() {
    return {
      apiEndpoint: '/api/ai',
      enableAutocomplete: true,
      autocompleteDelay: 500,
      autocompleteMinChars: 10,
      enableSelectionAnalysis: true,
      enableGeneration: true,
    }
  },

  addStorage() {
    return {
      suggestion: null,
      suggestionPos: null,
      isLoading: false,
      error: null,
      abortController: null,
    }
  },

  addCommands() {
    return {
      acceptAISuggestion:
        () =>
        ({ tr, state, dispatch }) => {
          const suggestion = this.storage.suggestion
          const pos = this.storage.suggestionPos

          if (!suggestion || pos === null) {
            return false
          }

          if (dispatch) {
            // Insert the suggestion at the stored position
            tr.insertText(suggestion, pos)

            // Clear the suggestion
            this.storage.suggestion = null
            this.storage.suggestionPos = null

            // Clear the plugin state
            tr.setMeta(AutocompletePluginKey, {
              suggestion: null,
              position: null,
            })
          }

          return true
        },

      dismissAISuggestion:
        () =>
        ({ tr, dispatch }) => {
          if (!this.storage.suggestion) {
            return false
          }

          if (dispatch) {
            this.storage.suggestion = null
            this.storage.suggestionPos = null

            tr.setMeta(AutocompletePluginKey, {
              suggestion: null,
              position: null,
            })
          }

          return true
        },

      analyzeSelection:
        (action: AnalyzeRequest['action']) =>
        async ({ state, dispatch, tr }) => {
          const { from, to } = state.selection
          const selectedText = state.doc.textBetween(from, to)

          if (!selectedText.trim()) {
            return false
          }

          const client = new AIClient({
            endpoint: this.options.apiEndpoint,
            apiKey: this.options.apiKey,
            headers: this.options.headers,
          })

          this.storage.isLoading = true
          this.storage.error = null
          this.options.onLoadingStart?.()

          try {
            const response = await client.analyze({ text: selectedText, action })

            if (dispatch && response.result) {
              // Replace selection with the result
              tr.replaceWith(from, to, state.schema.text(response.result))
            }

            return true
          } catch (error) {
            this.storage.error = (error as Error).message
            this.options.onError?.(error as Error)
            return false
          } finally {
            this.storage.isLoading = false
            this.options.onLoadingEnd?.()
          }
        },

      generateContent:
        (prompt: string) =>
        async ({ state, dispatch, tr }) => {
          const client = new AIClient({
            endpoint: this.options.apiEndpoint,
            apiKey: this.options.apiKey,
            headers: this.options.headers,
          })

          // Get some context around cursor
          const { from } = state.selection
          const start = Math.max(0, from - 500)
          const context = state.doc.textBetween(start, from, ' ')

          this.storage.isLoading = true
          this.storage.error = null
          this.options.onLoadingStart?.()

          try {
            const response = await client.generate({ prompt, context })

            if (dispatch && response.content) {
              tr.insertText(response.content, from)
            }

            return true
          } catch (error) {
            this.storage.error = (error as Error).message
            this.options.onError?.(error as Error)
            return false
          } finally {
            this.storage.isLoading = false
            this.options.onLoadingEnd?.()
          }
        },
    }
  },

  addKeyboardShortcuts() {
    return {
      Tab: () => {
        if (this.storage.suggestion) {
          return this.editor.commands.acceptAISuggestion()
        }
        return false
      },

      Escape: () => {
        if (this.storage.suggestion) {
          return this.editor.commands.dismissAISuggestion()
        }
        return false
      },
    }
  },

  addProseMirrorPlugins() {
    const plugins = []

    if (this.options.enableAutocomplete) {
      const client = new AIClient({
        endpoint: this.options.apiEndpoint,
        apiKey: this.options.apiKey,
        headers: this.options.headers,
      })

      plugins.push(
        createAutocompletePlugin({
          editor: this.editor,
          storage: this.storage,
          client,
          delay: this.options.autocompleteDelay,
          minChars: this.options.autocompleteMinChars,
          onSuggestion: this.options.onSuggestion,
          onLoadingStart: this.options.onLoadingStart,
          onLoadingEnd: this.options.onLoadingEnd,
          onError: this.options.onError,
        }),
      )
    }

    return plugins
  },
})
