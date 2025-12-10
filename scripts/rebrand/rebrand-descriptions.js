/**
 * Update package descriptions from "tiptap" to "EditorX"
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { glob } from 'tinyglobby'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '../..')

async function updateDescriptions() {
  console.log('Updating package descriptions...\n')

  const packageFiles = await glob(['packages/*/package.json', 'packages-deprecated/*/package.json'], {
    cwd: ROOT_DIR,
    absolute: true,
  })

  let updatedCount = 0

  for (const filePath of packageFiles) {
    const content = fs.readFileSync(filePath, 'utf-8')
    const pkg = JSON.parse(content)

    if (pkg.description && /tiptap/i.test(pkg.description)) {
      const oldDesc = pkg.description
      pkg.description = pkg.description
        .replace(/for tiptap/gi, 'for EditorX')
        .replace(/for Tiptap/g, 'for EditorX')
        .replace(/tiptap JSON/gi, 'EditorX JSON')
        .replace(/tiptap/gi, 'EditorX')

      fs.writeFileSync(filePath, JSON.stringify(pkg, null, 2) + '\n')
      console.log(`Updated: ${path.relative(ROOT_DIR, filePath)}`)
      console.log(`  - ${oldDesc}`)
      console.log(`  + ${pkg.description}\n`)
      updatedCount++
    }
  }

  console.log(`\nUpdated ${updatedCount} package descriptions.`)
}

updateDescriptions().catch(console.error)
