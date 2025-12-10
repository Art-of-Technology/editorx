import type { Editor } from '@editorx/core'

/**
 * Configuration options for the AI extension
 */
export interface AIExtensionOptions {
  /**
   * Backend API endpoint for AI requests
   * @default '/api/ai'
   */
  apiEndpoint: string

  /**
   * Optional API key for backend authentication
   */
  apiKey?: string

  /**
   * Enable autocomplete feature (Tab to accept)
   * @default true
   */
  enableAutocomplete: boolean

  /**
   * Debounce delay for autocomplete requests in milliseconds
   * @default 500
   */
  autocompleteDelay: number

  /**
   * Minimum characters before triggering autocomplete
   * @default 10
   */
  autocompleteMinChars: number

  /**
   * Enable selection analysis features
   * @default true
   */
  enableSelectionAnalysis: boolean

  /**
   * Enable content generation features
   * @default true
   */
  enableGeneration: boolean

  /**
   * Custom headers to send with API requests
   */
  headers?: Record<string, string>

  /**
   * Callback when AI suggestion is received
   */
  onSuggestion?: (suggestion: string) => void

  /**
   * Callback when AI request starts
   */
  onLoadingStart?: () => void

  /**
   * Callback when AI request ends
   */
  onLoadingEnd?: () => void

  /**
   * Callback when AI request fails
   */
  onError?: (error: Error) => void
}

/**
 * Storage for the AI extension
 */
export interface AIExtensionStorage {
  /** Current autocomplete suggestion */
  suggestion: string | null

  /** Position where the suggestion should be inserted */
  suggestionPos: number | null

  /** Loading state */
  isLoading: boolean

  /** Last error message */
  error: string | null

  /** Abort controller for cancelling requests */
  abortController: AbortController | null
}

/**
 * API request types
 */
export interface AutocompleteRequest {
  context: string
  options?: {
    maxTokens?: number
    temperature?: number
  }
}

export interface AutocompleteResponse {
  suggestion: string
  confidence?: number
}

export interface AnalyzeRequest {
  text: string
  action: 'summarize' | 'rewrite' | 'expand' | 'simplify' | 'analyze'
  options?: {
    tone?: 'formal' | 'casual' | 'professional'
    length?: 'shorter' | 'same' | 'longer'
  }
}

export interface AnalyzeResponse {
  result: string
  metadata?: {
    originalLength: number
    newLength: number
  }
}

export interface GenerateRequest {
  prompt: string
  context?: string
  options?: {
    maxTokens?: number
    format?: 'paragraph' | 'list' | 'code'
  }
}

export interface GenerateResponse {
  content: string
  format?: string
}

/**
 * Props passed to bubble menu render function
 */
export interface AIBubbleMenuProps {
  editor: Editor
  isLoading: boolean
  onAction: (action: AnalyzeRequest['action']) => Promise<void>
}
