#!/usr/bin/env node

/**
 * Rebrand script: Updates all package.json files
 * - @editorx/* -> @editorx/*
 * - tiptap.dev -> editorx.dev
 * - github.com/ueberdosis/tiptap -> github.com/your-org/editorx
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '../..')

const OLD_SCOPE = '@tiptap'
const NEW_SCOPE = '@editorx'
const OLD_NAME = 'editorx'
const NEW_NAME = 'editorx'

function findPackageJsonFiles(dir, files = []) {
  const items = readdirSync(dir)

  for (const item of items) {
    const fullPath = join(dir, item)

    // Skip node_modules and dist
    if (item === 'node_modules' || item === 'dist' || item === '.git') {
      continue
    }

    const stat = statSync(fullPath)

    if (stat.isDirectory()) {
      findPackageJsonFiles(fullPath, files)
    } else if (item === 'package.json') {
      files.push(fullPath)
    }
  }

  return files
}

function transformPackageJson(content, filePath) {
  const pkg = JSON.parse(content)
  let modified = false

  // Update name
  if (pkg.name) {
    const newName = pkg.name
      .replace(new RegExp(`^${OLD_SCOPE}/`), `${NEW_SCOPE}/`)
      .replace(new RegExp(`^${OLD_NAME}$`), NEW_NAME)

    if (newName !== pkg.name) {
      console.log(`  name: ${pkg.name} -> ${newName}`)
      pkg.name = newName
      modified = true
    }
  }

  // Update dependencies
  for (const depType of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
    if (pkg[depType]) {
      const newDeps = {}
      for (const [dep, version] of Object.entries(pkg[depType])) {
        const newDep = dep.replace(new RegExp(`^${OLD_SCOPE}/`), `${NEW_SCOPE}/`)
        newDeps[newDep] = version
        if (newDep !== dep) {
          console.log(`  ${depType}: ${dep} -> ${newDep}`)
          modified = true
        }
      }
      pkg[depType] = newDeps
    }
  }

  // Update homepage
  if (pkg.homepage && pkg.homepage.includes('editorx.dev')) {
    pkg.homepage = pkg.homepage.replace('editorx.dev', 'editorx.dev')
    console.log(`  homepage updated`)
    modified = true
  }

  // Update repository
  if (pkg.repository) {
    if (typeof pkg.repository === 'string' && pkg.repository.includes('ueberdosis/editorx')) {
      pkg.repository = pkg.repository.replace('ueberdosis/editorx', 'your-org/editorx')
      modified = true
    } else if (pkg.repository.url && pkg.repository.url.includes('ueberdosis/editorx')) {
      pkg.repository.url = pkg.repository.url.replace('ueberdosis/editorx', 'your-org/editorx')
      console.log(`  repository.url updated`)
      modified = true
    }
  }

  // Update funding
  if (pkg.funding && pkg.funding.url && pkg.funding.url.includes('ueberdosis')) {
    pkg.funding.url = pkg.funding.url.replace('sponsors/ueberdosis', 'sponsors/your-org')
    console.log(`  funding.url updated`)
    modified = true
  }

  // Update keywords
  if (pkg.keywords && Array.isArray(pkg.keywords)) {
    pkg.keywords = pkg.keywords.map(kw =>
      kw.replace(/editorx/gi, NEW_NAME)
    )
    modified = true
  }

  // Update bugs url
  if (pkg.bugs && pkg.bugs.url && pkg.bugs.url.includes('ueberdosis/editorx')) {
    pkg.bugs.url = pkg.bugs.url.replace('ueberdosis/editorx', 'your-org/editorx')
    modified = true
  }

  return { content: JSON.stringify(pkg, null, 2) + '\n', modified }
}

function main() {
  console.log('Finding package.json files...\n')

  const files = findPackageJsonFiles(ROOT)
  console.log(`Found ${files.length} package.json files\n`)

  let modifiedCount = 0

  for (const file of files) {
    const relativePath = file.replace(ROOT, '').replace(/\\/g, '/')
    const content = readFileSync(file, 'utf-8')

    console.log(`Processing: ${relativePath}`)
    const { content: newContent, modified } = transformPackageJson(content, file)

    if (modified) {
      writeFileSync(file, newContent)
      modifiedCount++
    }
    console.log('')
  }

  console.log(`\nDone! Modified ${modifiedCount} files.`)
}

main()
