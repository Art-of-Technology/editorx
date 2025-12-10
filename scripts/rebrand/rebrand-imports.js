#!/usr/bin/env node

/**
 * Rebrand script: Updates all @editorx/* imports to @editorx/*
 * Handles .ts, .tsx, .js, .jsx, .vue, .mjs, .mts files
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs'
import { join, dirname, extname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '../..')

const OLD_SCOPE = '@tiptap'
const NEW_SCOPE = '@editorx'

const EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.vue', '.mjs', '.mts', '.cts', '.cjs']

function findSourceFiles(dir, files = []) {
  const items = readdirSync(dir)

  for (const item of items) {
    const fullPath = join(dir, item)

    // Skip node_modules, dist, and .git
    if (item === 'node_modules' || item === 'dist' || item === '.git' || item === '.cache') {
      continue
    }

    const stat = statSync(fullPath)

    if (stat.isDirectory()) {
      findSourceFiles(fullPath, files)
    } else if (EXTENSIONS.includes(extname(item))) {
      files.push(fullPath)
    }
  }

  return files
}

function transformImports(content, filePath) {
  let modified = false

  // Match various import/export patterns with @tiptap
  const patterns = [
    // import ... from '@editorx/...'
    /from\s+['"]@tiptap\//g,
    // import('@editorx/...')
    /import\s*\(\s*['"]@tiptap\//g,
    // require('@editorx/...')
    /require\s*\(\s*['"]@tiptap\//g,
    // export ... from '@editorx/...'
    /from\s+['"]@tiptap\//g,
    // Type imports: import type ... from '@editorx/...'
    /import\s+type\s+.*from\s+['"]@tiptap\//g,
    // export type ... from '@editorx/...'
    /export\s+type\s+.*from\s+['"]@tiptap\//g,
  ]

  // Simple global replace for @editorx/ -> @editorx/
  const newContent = content.replace(/@tiptap\//g, (match) => {
    modified = true
    return '@editorx/'
  })

  return { content: newContent, modified }
}

function main() {
  console.log('Finding source files...\n')

  const files = findSourceFiles(ROOT)
  console.log(`Found ${files.length} source files\n`)

  let modifiedCount = 0
  let totalReplacements = 0

  for (const file of files) {
    const relativePath = file.replace(ROOT, '').replace(/\\/g, '/')
    const content = readFileSync(file, 'utf-8')

    // Count occurrences before
    const occurrences = (content.match(/@editorx\//g) || []).length

    if (occurrences > 0) {
      const { content: newContent, modified } = transformImports(content, file)

      if (modified) {
        writeFileSync(file, newContent)
        modifiedCount++
        totalReplacements += occurrences
        console.log(`${relativePath}: ${occurrences} replacements`)
      }
    }
  }

  console.log(`\nDone! Modified ${modifiedCount} files with ${totalReplacements} total replacements.`)
}

main()
