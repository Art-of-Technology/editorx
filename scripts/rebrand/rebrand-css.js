#!/usr/bin/env node

/**
 * Rebrand script: Updates CSS class references
 * - .editorx -> .editorx
 * - 'editorx' class strings -> 'editorx'
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs'
import { join, dirname, extname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '../..')

const EXTENSIONS = ['.scss', '.css', '.ts', '.tsx', '.js', '.jsx', '.vue']

function findFiles(dir, files = []) {
  const items = readdirSync(dir)

  for (const item of items) {
    const fullPath = join(dir, item)

    // Skip node_modules, dist, and .git
    if (item === 'node_modules' || item === 'dist' || item === '.git' || item === '.cache') {
      continue
    }

    const stat = statSync(fullPath)

    if (stat.isDirectory()) {
      findFiles(fullPath, files)
    } else if (EXTENSIONS.includes(extname(item))) {
      files.push(fullPath)
    }
  }

  return files
}

function transformCSS(content, filePath) {
  let modified = false
  let newContent = content

  // Replace .editorx CSS selector (but not .tiptap- prefixed ones handled later)
  // Match .editorx followed by space, {, comma, or end of selector
  newContent = newContent.replace(/\.tiptap(?=[\s{,:]|$)/gm, (match) => {
    modified = true
    return '.editorx'
  })

  // Replace 'editorx' and "editorx" as class name strings in JS/TS
  // This handles: className = 'editorx', class="editorx", etc.
  newContent = newContent.replace(/(['"])tiptap\1/g, (match, quote) => {
    modified = true
    return `${quote}editorx${quote}`
  })

  // Replace className containing editorx (like className="editorx custom")
  newContent = newContent.replace(/class(Name)?=["']([^"']*\btiptap\b[^"']*)["']/g, (match, name, classes) => {
    modified = true
    const newClasses = classes.replace(/\btiptap\b/g, 'editorx')
    return `class${name || ''}="${newClasses}"`
  })

  // Handle backtick template strings with editorx class
  newContent = newContent.replace(/`([^`]*\btiptap\b[^`]*)`/g, (match, inner) => {
    if (inner.includes('editorx')) {
      modified = true
      return '`' + inner.replace(/\btiptap\b/g, 'editorx') + '`'
    }
    return match
  })

  return { content: newContent, modified }
}

function main() {
  console.log('Finding CSS/SCSS and source files...\n')

  const files = findFiles(ROOT)
  console.log(`Found ${files.length} files to check\n`)

  let modifiedCount = 0

  for (const file of files) {
    const relativePath = file.replace(ROOT, '').replace(/\\/g, '/')
    const content = readFileSync(file, 'utf-8')

    // Check if file contains editorx references
    if (content.includes('editorx')) {
      const { content: newContent, modified } = transformCSS(content, file)

      if (modified && newContent !== content) {
        writeFileSync(file, newContent)
        modifiedCount++
        console.log(`Modified: ${relativePath}`)
      }
    }
  }

  console.log(`\nDone! Modified ${modifiedCount} files.`)
}

main()
