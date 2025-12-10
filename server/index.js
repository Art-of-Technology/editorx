/**
 * EditorX AI Backend Server
 *
 * A sample Express server that proxies AI requests to OpenAI.
 * Replace with your preferred AI provider as needed.
 *
 * Usage:
 *   1. Create a .env file with OPENAI_API_KEY=your-key
 *   2. npm install
 *   3. npm start
 *
 * The server runs on port 3001 by default (to avoid conflict with demos on 3000)
 */

import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import OpenAI from 'openai'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Middleware
app.use(cors())
app.use(express.json())

/**
 * POST /api/ai/autocomplete
 *
 * Generates autocomplete suggestions based on the text context.
 *
 * Request body:
 *   - context: string (text before cursor, up to ~500 chars)
 *   - options?: { maxTokens?: number, temperature?: number }
 *
 * Response:
 *   - suggestion: string
 *   - confidence?: number
 */
app.post('/api/ai/autocomplete', async (req, res) => {
  try {
    const { context, options = {} } = req.body

    if (!context || context.trim().length < 5) {
      return res.json({ suggestion: '' })
    }

    const completion = await openai.chat.completions.create({
      model: options.model || 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an intelligent writing assistant. Complete the following text naturally and concisely.
Rules:
- Output ONLY the completion text, not the original text
- Keep completions short (1-2 sentences max)
- Match the tone and style of the existing text
- Do not add quotes or formatting
- If the context ends mid-sentence, complete that sentence
- If the context ends with a complete sentence, suggest a logical next sentence`,
        },
        {
          role: 'user',
          content: context,
        },
      ],
      max_tokens: options.maxTokens || 50,
      temperature: options.temperature || 0.7,
      stop: ['\n\n'], // Stop at paragraph breaks
    })

    const suggestion = completion.choices[0]?.message?.content?.trim() || ''

    res.json({
      suggestion,
      confidence: 0.8,
    })
  } catch (error) {
    console.error('Autocomplete error:', error)
    res.status(500).json({ error: error.message })
  }
})

/**
 * POST /api/ai/analyze
 *
 * Analyzes or transforms selected text based on the action.
 *
 * Request body:
 *   - text: string (selected text)
 *   - action: 'summarize' | 'rewrite' | 'expand' | 'simplify' | 'analyze'
 *   - options?: { tone?: string, length?: string }
 *
 * Response:
 *   - result: string
 *   - metadata?: { originalLength: number, newLength: number }
 */
app.post('/api/ai/analyze', async (req, res) => {
  try {
    const { text, action, options = {} } = req.body

    if (!text || !action) {
      return res.status(400).json({ error: 'Missing text or action' })
    }

    const prompts = {
      summarize: `Summarize the following text concisely while preserving key information:\n\n${text}`,
      rewrite: `Rewrite the following text to improve clarity and flow while keeping the same meaning:\n\n${text}`,
      expand: `Expand on the following text by adding more detail, examples, or explanation:\n\n${text}`,
      simplify: `Simplify the following text to make it easier to understand. Use shorter sentences and simpler words:\n\n${text}`,
      analyze: `Analyze the following text and provide insights about its content, tone, and structure:\n\n${text}`,
    }

    const systemPrompt = prompts[action]
    if (!systemPrompt) {
      return res.status(400).json({ error: `Unknown action: ${action}` })
    }

    // Add tone modifier if specified
    let toneInstruction = ''
    if (options.tone) {
      toneInstruction = `\n\nUse a ${options.tone} tone.`
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are a professional editor. ${toneInstruction}`,
        },
        {
          role: 'user',
          content: systemPrompt,
        },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    })

    const result = completion.choices[0]?.message?.content?.trim() || ''

    res.json({
      result,
      metadata: {
        originalLength: text.length,
        newLength: result.length,
      },
    })
  } catch (error) {
    console.error('Analyze error:', error)
    res.status(500).json({ error: error.message })
  }
})

/**
 * POST /api/ai/generate
 *
 * Generates new content based on a prompt and optional context.
 *
 * Request body:
 *   - prompt: string (what to generate)
 *   - context?: string (surrounding document text for context)
 *   - options?: { maxTokens?: number, format?: string }
 *
 * Response:
 *   - content: string
 *   - format?: string
 */
app.post('/api/ai/generate', async (req, res) => {
  try {
    const { prompt, context, options = {} } = req.body

    if (!prompt) {
      return res.status(400).json({ error: 'Missing prompt' })
    }

    let systemPrompt = 'You are a helpful writing assistant. Generate content based on the user\'s request.'

    if (options.format) {
      const formatInstructions = {
        paragraph: 'Write in paragraph form with proper sentences.',
        list: 'Format the response as a bulleted or numbered list.',
        code: 'If code is requested, format it properly with syntax highlighting markers.',
      }
      systemPrompt += ` ${formatInstructions[options.format] || ''}`
    }

    let userPrompt = prompt
    if (context) {
      userPrompt = `Context from the document:\n${context}\n\nRequest: ${prompt}`
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: userPrompt,
        },
      ],
      max_tokens: options.maxTokens || 500,
      temperature: 0.7,
    })

    const content = completion.choices[0]?.message?.content?.trim() || ''

    res.json({
      content,
      format: options.format || 'paragraph',
    })
  } catch (error) {
    console.error('Generate error:', error)
    res.status(500).json({ error: error.message })
  }
})

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasApiKey: !!process.env.OPENAI_API_KEY,
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`EditorX AI Server running on http://localhost:${PORT}`)
  console.log(`API endpoints:`)
  console.log(`  POST /api/ai/autocomplete`)
  console.log(`  POST /api/ai/analyze`)
  console.log(`  POST /api/ai/generate`)
  console.log(`  GET  /api/health`)

  if (!process.env.OPENAI_API_KEY) {
    console.warn('\n⚠️  Warning: OPENAI_API_KEY not set in environment')
    console.warn('   Create a .env file with OPENAI_API_KEY=your-key')
  }
})
