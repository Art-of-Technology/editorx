/**
 * Final cleanup of remaining tiptap references
 * - Type/interface names: Tiptap* → EditorX*
 * - Variable names: tiptap* → editorx*
 * - Comments mentioning Tiptap → EditorX
 * - Plugin keys: tiptap* → editorx*
 * - GitHub issue links: keep as historical reference
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { glob } from 'tinyglobby'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '../..')

const replacements = [
  // Type/interface names
  { from: /TiptapEditorHTMLElement/g, to: 'EditorXHTMLElement' },
  { from: /TiptapJSON/g, to: 'EditorXJSON' },

  // Variable names
  { from: /tiptapDragFromOtherEditor/g, to: 'editorxDragFromOtherEditor' },

  // Plugin keys
  { from: /key: new PluginKey\('tiptapDrop'\)/g, to: "key: new PluginKey('editorxDrop')" },
  { from: /key: new PluginKey\('tiptapPaste'\)/g, to: "key: new PluginKey('editorxPaste')" },

  // Internal node names (keep as is - they're internal)
  { from: /__tiptap__private__unknown__catch__all__node/g, to: '__editorx__private__unknown__catch__all__node' },

  // Comments - Tiptap → EditorX (but preserve GitHub links)
  { from: /\/\/ In Tiptap,/g, to: '// In EditorX,' },
  { from: /\/\/ tiptap-specific/g, to: '// editorx-specific' },
  { from: /JSX types for Tiptap's/g, to: "JSX types for EditorX's" },
  { from: /An array of Tiptap extensions/g, to: 'An array of EditorX extensions' },
  { from: /A flattened array of Tiptap extensions/g, to: 'A flattened array of EditorX extensions' },
  { from: /A sorted array of Tiptap extensions/g, to: 'A sorted array of EditorX extensions' },
  { from: /An flattened and sorted array of Tiptap extensions/g, to: 'A flattened and sorted array of EditorX extensions' },
  { from: /The Tiptap extension/g, to: 'The EditorX extension' },
  { from: /The Tiptap editor instance/g, to: 'The EditorX editor instance' },
  { from: /The Tiptap node name/g, to: 'The EditorX node name' },
  { from: /for Tiptap\/ProseMirror/g, to: 'for EditorX/ProseMirror' },
  { from: /in a Tiptap extension/g, to: 'in an EditorX extension' },
  { from: /for Tiptap core/g, to: 'for EditorX core' },
  { from: /by other Tiptap/g, to: 'by other EditorX' },
  { from: /By default Tiptap uses/g, to: 'By default EditorX uses' },
  { from: /A Tiptap JSON/g, to: 'An EditorX JSON' },
  { from: /Tiptap JSON is/g, to: 'EditorX JSON is' },
  { from: /storing and manipulating Tiptap content/g, to: 'storing and manipulating EditorX content' },
  { from: /Tiptap JSON documents/g, to: 'EditorX JSON documents' },
  { from: /parsing markdown tokens into Tiptap JSON/g, to: 'parsing markdown tokens into EditorX JSON' },

  // Vue component names
  { from: /TiptapComponent\.vue/g, to: 'EditorXComponent.vue' },
]

async function updateFiles() {
  console.log('Final cleanup of remaining tiptap references...\n')

  const sourceFiles = await glob([
    'packages/**/src/**/*.{ts,tsx,js,jsx}',
    'packages-deprecated/**/src/**/*.{ts,tsx,js,jsx}',
    'demos/src/**/*.{ts,tsx,js,jsx,vue}',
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

    if (content !== originalContent) {
      fs.writeFileSync(filePath, content)
      console.log(`Updated: ${path.relative(ROOT_DIR, filePath)}`)
      updatedCount++
    }
  }

  console.log(`\nUpdated ${updatedCount} files.`)
  return updatedCount
}

// Rename TiptapComponent.vue file if it exists
async function renameFiles() {
  console.log('\nChecking for files to rename...\n')

  const oldPath = path.join(ROOT_DIR, 'demos/src/Experiments/OnUpdateRerender/Vue/TiptapComponent.vue')
  const newPath = path.join(ROOT_DIR, 'demos/src/Experiments/OnUpdateRerender/Vue/EditorXComponent.vue')

  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath)
    console.log(`Renamed: TiptapComponent.vue → EditorXComponent.vue`)

    // Update the import in the parent file
    const parentFile = path.join(ROOT_DIR, 'demos/src/Experiments/OnUpdateRerender/Vue/index.vue')
    if (fs.existsSync(parentFile)) {
      let content = fs.readFileSync(parentFile, 'utf-8')
      content = content.replace(/TiptapComponent\.vue/g, 'EditorXComponent.vue')
      content = content.replace(/TiptapComponent/g, 'EditorXComponent')
      fs.writeFileSync(parentFile, content)
      console.log(`Updated import in index.vue`)
    }
  }
}

async function main() {
  await updateFiles()
  await renameFiles()
}

main().catch(console.error)
