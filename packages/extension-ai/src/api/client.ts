import type {
  AnalyzeRequest,
  AnalyzeResponse,
  AutocompleteRequest,
  AutocompleteResponse,
  GenerateRequest,
  GenerateResponse,
} from '../types.js'

export interface AIClientOptions {
  endpoint: string
  apiKey?: string
  headers?: Record<string, string>
}

/**
 * Client for communicating with the AI backend API
 */
export class AIClient {
  private endpoint: string
  private apiKey?: string
  private headers: Record<string, string>

  constructor(options: AIClientOptions) {
    this.endpoint = options.endpoint
    this.apiKey = options.apiKey
    this.headers = options.headers || {}
  }

  private async request<T>(
    path: string,
    body: unknown,
    signal?: AbortSignal,
  ): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...this.headers,
    }

    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`
    }

    const response = await fetch(`${this.endpoint}${path}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal,
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`AI API error: ${response.status} - ${error}`)
    }

    return response.json()
  }

  /**
   * Get autocomplete suggestion for the given context
   */
  async autocomplete(
    request: AutocompleteRequest,
    signal?: AbortSignal,
  ): Promise<AutocompleteResponse> {
    return this.request<AutocompleteResponse>('/autocomplete', request, signal)
  }

  /**
   * Analyze or transform selected text
   */
  async analyze(
    request: AnalyzeRequest,
    signal?: AbortSignal,
  ): Promise<AnalyzeResponse> {
    return this.request<AnalyzeResponse>('/analyze', request, signal)
  }

  /**
   * Generate content from a prompt
   */
  async generate(
    request: GenerateRequest,
    signal?: AbortSignal,
  ): Promise<GenerateResponse> {
    return this.request<GenerateResponse>('/generate', request, signal)
  }
}
