import fg from 'fast-glob'
import { resolve } from 'path'
import { defineConfig } from 'vitest/config'

const getPackageAliases = () => {
  const aliases: Record<string, string> = {}

  function collectPackageInformation(path: string) {
    fg.sync(`${path}/*`, { onlyDirectories: true })
      .map(name => name.replace(`${path}/`, ''))
      .forEach(name => {
        if (name === 'pm') {
          fg.sync(`${path}/${name}/*`, { onlyDirectories: true }).forEach(subName => {
            const subPkgName = subName.replace(`${path}/${name}/`, '')

            if (subPkgName === 'dist' || subPkgName === 'node_modules') {
              return
            }

            aliases[`@editorx/${name}/${subPkgName}`] = resolve(`${path}/${name}/${subPkgName}/index.ts`)
          })
        } else if (name === 'static-renderer') {
          // Handle static-renderer subpaths
          fg.sync(`${path}/${name}/src/*`, { onlyDirectories: true }).forEach(subName => {
            const subPkgName = subName.replace(`${path}/${name}/src/`, '')

            if (subPkgName === 'json' || subPkgName === 'pm') {
              fg.sync(`${path}/${name}/src/${subPkgName}/*`, { onlyDirectories: true }).forEach(subSubName => {
                const subSubPkgName = subSubName.replace(`${path}/${name}/src/${subPkgName}/`, '')
                aliases[`@editorx/${name}/${subPkgName}/${subSubPkgName}`] = resolve(
                  `${path}/${name}/src/${subPkgName}/${subSubPkgName}/index.ts`,
                )
              })
            }
          })
          aliases[`@editorx/${name}`] = resolve(`${path}/${name}/src/index.ts`)
        } else if (
          name === 'extension-text-style' ||
          name === 'extension-table' ||
          name === 'extensions' ||
          name === 'extension-list' ||
          name === 'react' ||
          name === 'vue-2' ||
          name === 'vue-3'
        ) {
          fg.sync(`${path}/${name}/src/*`, { onlyDirectories: true }).forEach(subName => {
            const subPkgName = subName.replace(`${path}/${name}/src/`, '')

            aliases[`@editorx/${name}/${subPkgName}`] = resolve(`${path}/${name}/src/${subPkgName}/index.ts`)
          })
          aliases[`@editorx/${name}`] = resolve(`${path}/${name}/src/index.ts`)
        } else {
          aliases[`@editorx/${name}`] = resolve(`${path}/${name}/src/index.ts`)
        }
      })
  }

  collectPackageInformation('./packages')
  collectPackageInformation('./packages-deprecated')

  return aliases
}

export default defineConfig({
  test: {
    environment: 'happy-dom',
    include: ['packages/**/*.test.ts', 'packages/**/*.spec.ts'],
    exclude: ['demos/**', 'tests/**', '**/node_modules/**'],
    pool: 'forks',
  },
  resolve: {
    alias: [
      {
        find: /^@editorx\/core\/jsx-dev-runtime$/,
        replacement: resolve('./packages/core/src/jsx-runtime.ts'),
      },
      {
        find: /^@editorx\/core\/jsx-runtime$/,
        replacement: resolve('./packages/core/src/jsx-runtime.ts'),
      },
      ...Object.entries(getPackageAliases()).map(([find, replacement]) => ({
        find,
        replacement,
      })),
    ],
  },
  esbuild: {
    jsx: 'automatic',
    jsxImportSource: '@editorx/core',
  },
})
