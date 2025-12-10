#!/usr/bin/env node

/**
 * Rebrand script: Updates tsconfig.json path aliases
 * - @editorx/* -> @editorx/*
 */

import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '../..')

function transformTsConfig(content) {
  // Parse as JSON (with possible comments stripped)
  // tsconfig.json doesn't have comments in this repo, so direct parse works
  const config = JSON.parse(content)
  let modified = false

  if (config.compilerOptions && config.compilerOptions.paths) {
    const newPaths = {}

    for (const [key, value] of Object.entries(config.compilerOptions.paths)) {
      const newKey = key.replace(/@tiptap\//g, '@editorx/')

      // Also update values if they reference tiptap
      const newValue = value.map(v => v.replace(/@tiptap\//g, '@editorx/'))

      newPaths[newKey] = newValue

      if (newKey !== key) {
        console.log(`  Path alias: ${key} -> ${newKey}`)
        modified = true
      }
    }

    config.compilerOptions.paths = newPaths
  }

  return { content: JSON.stringify(config, null, 2) + '\n', modified }
}

function main() {
  console.log('Updating tsconfig.json...\n')

  const tsconfigPath = join(ROOT, 'tsconfig.json')
  const content = readFileSync(tsconfigPath, 'utf-8')

  const { content: newContent, modified } = transformTsConfig(content)

  if (modified) {
    writeFileSync(tsconfigPath, newContent)
    console.log('\ntsconfig.json updated successfully!')
  } else {
    console.log('\nNo changes needed in tsconfig.json')
  }

  // Also check for tsconfig.build.json if it exists
  const tsconfigBuildPath = join(ROOT, 'tsconfig.build.json')
  try {
    const buildContent = readFileSync(tsconfigBuildPath, 'utf-8')
    const { content: newBuildContent, modified: buildModified } = transformTsConfig(buildContent)

    if (buildModified) {
      writeFileSync(tsconfigBuildPath, newBuildContent)
      console.log('tsconfig.build.json updated successfully!')
    }
  } catch (e) {
    // tsconfig.build.json doesn't exist or is not readable
  }

  console.log('\nDone!')
}

main()
