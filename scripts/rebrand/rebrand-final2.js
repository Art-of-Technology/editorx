/**
 * Final cleanup pass 2 - remaining references
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { glob } from 'tinyglobby'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '../..')

const replacements = [
  // CSS classes for math extension
  { from: /\.tiptap-mathematics-render/g, to: '.editorx-mathematics-render' },
  { from: /tiptap-mathematics-render/g, to: 'editorx-mathematics-render' },

  // Type aliases (preserve import alias but rename usage)
  { from: /as TiptapNode/g, to: 'as EditorXNode' },
  { from: /TiptapNode/g, to: 'EditorXNode' },

  // Function/class names
  { from: /TiptapStaticRenderer/g, to: 'EditorXStaticRenderer' },

  // Variable names
  { from: /tiptapEditor/g, to: 'editorxEditor' },

  // Internal placeholders
  { from: /__TIPTAP_MARKDOWN_PLACEHOLDER__/g, to: '__EDITORX_MARKDOWN_PLACEHOLDER__' },

  // Error messages
  { from: /Tiptap Error:/g, to: 'EditorX Error:' },
  { from: /'\[Tiptap /g, to: "'[EditorX " },

  // Comments (but NOT GitHub links or @tiptap/y-tiptap imports)
  { from: /Mathematics extension for Tiptap/g, to: 'Mathematics extension for EditorX' },
  { from: /InlineMath is a Tiptap extension/g, to: 'InlineMath is an EditorX extension' },
  { from: /BlockMath is a Tiptap extension/g, to: 'BlockMath is an EditorX extension' },
  { from: /building your own table in Tiptap/g, to: 'building your own table in EditorX' },
  { from: /based on Tiptap's cursor/g, to: "based on EditorX's cursor" },
  { from: /into Tiptap JSONContent/g, to: 'into EditorX JSONContent' },
  { from: /into Tiptap JSON/g, to: 'into EditorX JSON' },
  { from: /Tiptap JSON content/g, to: 'EditorX JSON content' },
  { from: /Render Tiptap JSON/g, to: 'Render EditorX JSON' },
  { from: /Register a Tiptap extension/g, to: 'Register an EditorX extension' },
  { from: /to a position in the Tiptap document/g, to: 'to a position in the EditorX document' },
  { from: /position in the Tiptap document/g, to: 'position in the EditorX document' },
  { from: /rendered to Tiptap/g, to: 'rendered to EditorX' },
  { from: /updated Tiptap JSON/g, to: 'updated EditorX JSON' },

  // Test fixture URLs (change to editorx.dev)
  { from: /href: 'https:\/\/tiptap\.dev'/g, to: "href: 'https://editorx.dev'" },
  { from: /href: 'https:\/\/tiptap\.dev\/invalid'/g, to: "href: 'https://editorx.dev/invalid'" },
]

async function updateFiles() {
  console.log('Final cleanup pass 2...\n')

  const sourceFiles = await glob([
    'packages/**/src/**/*.{ts,tsx}',
    'packages/**/__tests__/**/*.{ts,tsx}',
    'packages-deprecated/**/src/**/*.{ts,tsx}',
  ], {
    cwd: ROOT_DIR,
    absolute: true,
    ignore: ['**/node_modules/**', '**/dist/**'],
  })

  let updatedCount = 0

  for (const filePath of sourceFiles) {
    let content = fs.readFileSync(filePath, 'utf-8')
    let originalContent = content

    // Skip files that import from @tiptap/y-tiptap (external package)
    // We still want to update other things in these files

    for (const { from, to } of replacements) {
      content = content.replace(from, to)
    }

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content)
      console.log(`Updated: ${path.relative(ROOT_DIR, filePath)}`)
      updatedCount++
    }
  }

  console.log(`\nUpdated ${updatedCount} files.`)
}

updateFiles().catch(console.error)
