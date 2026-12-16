import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite-plus'

import { PAGES, pathOf } from './src/docs/content.ts'

const ignored = [
  '**/node_modules/**',
  '**/.output/**',
  '**/.tanstack/**',
  '**/.nitro/**',
  '**/routeTree.gen.ts',
  '**/package-lock.json',
  // Samples for Vue, Svelte, Solid and Angular, shown as text: their frameworks are not installed here.
  '**/src/docs/ports/**',
]

/**
 * Every page of the site, read from the docs content, and the 404 page (static hosts serve
 * /404.html for unknown addresses). The prerenderer writes each one as static HTML.
 */
const pages = ['/', ...PAGES.map((page) => pathOf(page)), '/404']

// The library is read from its source (the @liquidglass/source export condition), so it needs no
// build first.
const conditions = ['@liquidglass/source', 'module', 'browser', 'development|production']

export default defineConfig({
  fmt: {
    ignorePatterns: ignored,
    singleQuote: true,
    semi: false,
    printWidth: 120,
  },
  lint: {
    ignorePatterns: ignored,
    plugins: ['typescript', 'unicorn', 'oxc', 'import'],
    // Everything in these groups fails the check. `style` stays off (Oxfmt owns style) and
    // `restriction` and `nursery` are opt-in per rule.
    categories: {
      correctness: 'error',
      suspicious: 'error',
      pedantic: 'error',
      perf: 'error',
    },
    rules: {
      // DOM types (Document, MediaQueryList) are not readonly, so every function that takes one
      // would need a wrapper type.
      'typescript/prefer-readonly-parameter-types': 'off',
      // A stylesheet is imported for its effect; the demos show that import as users write it.
      'import/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    overrides: [
      {
        files: ['**/*.test.ts', '**/*.test.tsx', '**/e2e/**/*.ts'],
        plugins: ['vitest'],
        rules: {
          // A test double stands in for a browser object, which takes a cast.
          'typescript/no-unsafe-type-assertion': 'off',
          // A describe block holds its tests: its length is the number of tests, not complexity.
          'eslint/max-lines-per-function': 'off',
          // Recorded fixtures make a test file long without making it complex.
          'eslint/max-lines': 'off',
        },
      },
      {
        // Copied unchanged from Liquid Glass UI so the glass looks the same: its length is theirs.
        files: ['packages/core/src/glass-shader.ts'],
        rules: { 'eslint/max-lines': 'off' },
      },
    ],
  },
  // The library is linked from its own checkout, which has its own node_modules. Its imports of
  // itself and of React resolve from here, so the page has one copy of each.
  resolve: { conditions, dedupe: ['react', 'react-dom', '@skylence-ai/liquidglass', '@skylence-ai/liquidglass-react'] },
  ssr: { resolve: { conditions: ['@liquidglass/source', 'module', 'node', 'development|production'] } },
  plugins: [
    tailwindcss(),
    nitro(),
    tanstackStart({
      pages: pages.map((path) => ({ path })),
      // `pages` is the whole site: no crawling, and no routes discovered on top of it (the docs
      // index would come back a second time as /docs/).
      prerender: {
        enabled: true,
        crawlLinks: false,
        autoStaticPathsDiscovery: false,
        autoSubfolderIndex: false,
        failOnError: true,
      },
    }),
    react(),
  ],
})
