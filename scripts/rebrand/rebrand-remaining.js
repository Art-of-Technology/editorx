/**
 * Clean up remaining tiptap references in source code
 * - Data attributes: data-tiptap-* → data-editorx-*
 * - Warning/error prefixes: [tiptap warn/error] → [editorx warn/error]
 * - CSS classes: .tiptap-* → .editorx-*
 * - Doc links: tiptap.dev → (comment out or update)
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { glob } from 'tinyglobby'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '../..')

const replacements = [
  // Data attributes
  { from: /data-tiptap-/g, to: 'data-editorx-' },

  // Warning/error prefixes
  { from: /\[tiptap warn\]/g, to: '[editorx warn]' },
  { from: /\[tiptap error\]/g, to: '[editorx error]' },
  { from: /'\[tiptap warn\]:/g, to: "'[editorx warn]:" },
  { from: /'\[tiptap error\]:/g, to: "'[editorx error]:" },

  // CSS classes (but not .editorx which is already correct)
  { from: /\.tiptap-invisible-character/g, to: '.editorx-invisible-character' },
  { from: /tiptap-invisible-character/g, to: 'editorx-invisible-character' },

  // Type names
  { from: /TiptapStaticRendererOptions/g, to: 'EditorXStaticRendererOptions' },
  { from: /TiptapCloudProvider/g, to: 'EditorXCloudProvider' },

  // Test selectors - waitUntilElementExists('.tiptap'
  { from: /waitUntilElementExists\('\.tiptap'/g, to: "waitUntilElementExists('.editorx'" },

  // Variable names with tiptap prefix
  { from: /tiptapStyleTag/g, to: 'editorxStyleTag' },
]

// Doc link replacements - convert to editorx.dev or comment format
const docLinkReplacements = [
  // Keep the @see but update domain
  { from: /@see https:\/\/tiptap\.dev/g, to: '@see https://editorx.dev' },
  { from: /@see https:\/\/www\.tiptap\.dev/g, to: '@see https://editorx.dev' },

  // General tiptap.dev links in comments
  { from: /https:\/\/tiptap\.dev/g, to: 'https://editorx.dev' },
  { from: /https:\/\/www\.tiptap\.dev/g, to: 'https://editorx.dev' },
]

async function updateSourceFiles() {
  console.log('Updating source files...\n')

  const sourceFiles = await glob([
    'packages/**/src/**/*.{ts,tsx,js,jsx}',
    'packages-deprecated/**/src/**/*.{ts,tsx,js,jsx}',
    'demos/src/**/*.{ts,tsx,js,jsx,vue}',
    'demos/setup/**/*.{ts,tsx,js,jsx}',
  ], {
    cwd: ROOT_DIR,
    absolute: true,
    ignore: ['**/node_modules/**', '**/dist/**'],
  })

  let updatedCount = 0

  for (const filePath of sourceFiles) {
    let content = fs.readFileSync(filePath, 'utf-8')
    let originalContent = content

    // Apply all replacements
    for (const { from, to } of replacements) {
      content = content.replace(from, to)
    }

    // Apply doc link replacements
    for (const { from, to } of docLinkReplacements) {
      content = content.replace(from, to)
    }

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content)
      console.log(`Updated: ${path.relative(ROOT_DIR, filePath)}`)
      updatedCount++
    }
  }

  console.log(`\nUpdated ${updatedCount} source files.`)
  return updatedCount
}

async function updateTestFiles() {
  console.log('\nUpdating test files...\n')

  const testFiles = await glob([
    'packages/**/*.spec.{ts,js}',
    'packages/**/__tests__/**/*.{ts,js}',
    'demos/**/*.spec.{ts,js}',
  ], {
    cwd: ROOT_DIR,
    absolute: true,
    ignore: ['**/node_modules/**', '**/dist/**'],
  })

  let updatedCount = 0

  for (const filePath of testFiles) {
    let content = fs.readFileSync(filePath, 'utf-8')
    let originalContent = content

    // Update test selectors
    content = content.replace(/cy\.get\('\.tiptap/g, "cy.get('.editorx")
    content = content.replace(/\.tiptap'\)/g, ".editorx')")
    content = content.replace(/querySelector\('\.tiptap/g, "querySelector('.editorx")
    content = content.replace(/querySelectorAll\('\.tiptap/g, "querySelectorAll('.editorx")

    // Apply standard replacements too
    for (const { from, to } of replacements) {
      content = content.replace(from, to)
    }

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content)
      console.log(`Updated: ${path.relative(ROOT_DIR, filePath)}`)
      updatedCount++
    }
  }

  console.log(`\nUpdated ${updatedCount} test files.`)
  return updatedCount
}

async function updateConfigFiles() {
  console.log('\nUpdating config files...\n')

  const configFiles = [
    'vitest.config.ts',
  ]

  let updatedCount = 0

  for (const configFile of configFiles) {
    const filePath = path.join(ROOT_DIR, configFile)
    if (!fs.existsSync(filePath)) continue

    let content = fs.readFileSync(filePath, 'utf-8')
    let originalContent = content

    // Update path aliases
    content = content.replace(/@tiptap\//g, '@editorx/')

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content)
      console.log(`Updated: ${configFile}`)
      updatedCount++
    }
  }

  console.log(`\nUpdated ${updatedCount} config files.`)
  return updatedCount
}

async function main() {
  console.log('=== EditorX Rebrand: Remaining References ===\n')

  const sourceCount = await updateSourceFiles()
  const testCount = await updateTestFiles()
  const configCount = await updateConfigFiles()

  console.log('\n=== Summary ===')
  console.log(`Source files: ${sourceCount}`)
  console.log(`Test files: ${testCount}`)
  console.log(`Config files: ${configCount}`)
  console.log(`Total: ${sourceCount + testCount + configCount}`)
}

main().catch(console.error)
