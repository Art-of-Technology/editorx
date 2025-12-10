import type { Editor } from '@editorx/core'
import { Plugin, PluginKey } from '@editorx/pm/state'
import { Decoration, DecorationSet } from '@editorx/pm/view'

import type { AIClient } from '../api/client.js'
import type { AIExtensionStorage } from '../types.js'

export const AutocompletePluginKey = new PluginKey('ai-autocomplete')

export interface AutocompletePluginOptions {
  editor: Editor
  storage: AIExtensionStorage
  client: AIClient
  delay: number
  minChars: number
  onSuggestion?: (suggestion: string) => void
  onLoadingStart?: () => void
  onLoadingEnd?: () => void
  onError?: (error: Error) => void
}

interface PluginState {
  suggestion: string | null
  position: number | null
}

/**
 * Get text before cursor position for context
 */
function getTextBeforeCursor(editor: Editor, maxChars: number): string {
  const { state } = editor
  const { from } = state.selection
  const start = Math.max(0, from - maxChars)
  return state.doc.textBetween(start, from, ' ')
}

/**
 * Creates a ProseMirror plugin for AI autocomplete
 */
export function createAutocompletePlugin(options: AutocompletePluginOptions): Plugin {
  const { editor, storage, client, delay, minChars } = options

  let debounceTimer: ReturnType<typeof setTimeout> | null = null

  return new Plugin({
    key: AutocompletePluginKey,

    state: {
      init(): PluginState {
        return { suggestion: null, position: null }
      },

      apply(tr, prev): PluginState {
        // Clear suggestion on document change
        if (tr.docChanged) {
          storage.suggestion = null
          storage.suggestionPos = null
          return { suggestion: null, position: null }
        }

        // Check for meta to update state
        const meta = tr.getMeta(AutocompletePluginKey)
        if (meta) {
          return meta
        }

        // Map position if document changed
        if (prev.position !== null && tr.docChanged) {
          return {
            ...prev,
            position: tr.mapping.map(prev.position),
          }
        }

        return prev
      },
    },

    view() {
      return {
        update(view, prevState) {
          // Only trigger on document changes
          if (!view.state.doc.eq(prevState.doc)) {
            // Clear previous timer
            if (debounceTimer) {
              clearTimeout(debounceTimer)
            }

            // Cancel any pending request
            if (storage.abortController) {
              storage.abortController.abort()
              storage.abortController = null
            }

            // Clear current suggestion
            storage.suggestion = null
            storage.suggestionPos = null

            // Set up debounced request
            debounceTimer = setTimeout(async () => {
              const { selection } = view.state

              // Only trigger at cursor (not selection)
              if (!selection.empty) return

              // Get context text
              const textBefore = getTextBeforeCursor(editor, 500)

              // Check minimum characters
              if (textBefore.trim().length < minChars) return

              // Create abort controller
              storage.abortController = new AbortController()
              storage.isLoading = true
              options.onLoadingStart?.()

              try {
                const response = await client.autocomplete(
                  { context: textBefore },
                  storage.abortController.signal,
                )

                if (response.suggestion && response.suggestion.trim()) {
                  storage.suggestion = response.suggestion
                  storage.suggestionPos = selection.from

                  options.onSuggestion?.(response.suggestion)

                  // Dispatch transaction to update decorations
                  const tr = view.state.tr.setMeta(AutocompletePluginKey, {
                    suggestion: response.suggestion,
                    position: selection.from,
                  })
                  view.dispatch(tr)
                }
              } catch (error) {
                if ((error as Error).name !== 'AbortError') {
                  storage.error = (error as Error).message
                  options.onError?.(error as Error)
                }
              } finally {
                storage.isLoading = false
                storage.abortController = null
                options.onLoadingEnd?.()
              }
            }, delay)
          }
        },

        destroy() {
          if (debounceTimer) {
            clearTimeout(debounceTimer)
          }
          if (storage.abortController) {
            storage.abortController.abort()
          }
        },
      }
    },

    props: {
      decorations(state) {
        const pluginState = AutocompletePluginKey.getState(state) as PluginState
        if (!pluginState?.suggestion || pluginState.position === null) {
          return null
        }

        // Create ghost text decoration
        const widget = Decoration.widget(
          pluginState.position,
          () => {
            const span = document.createElement('span')
            span.className = 'editorx-ai-suggestion'
            span.textContent = pluginState.suggestion
            span.style.cssText = `
              opacity: 0.5;
              color: #888;
              pointer-events: none;
              user-select: none;
            `
            return span
          },
          { side: 1 },
        )

        return DecorationSet.create(state.doc, [widget])
      },
    },
  })
}
