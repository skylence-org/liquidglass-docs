// Fails when a sample that the pages show behind the framework tabs has no file for one of the frameworks:
// the page would show an empty code block. Run by `npm run check:ports`.

import { existsSync } from 'node:fs'

import { PAGES } from '../src/docs/content.ts'
import { FRAMEWORKS } from '../src/docs/frameworks.ts'

const ports = PAGES.flatMap((page) => page.blocks).flatMap((block) => {
  if (block.type === 'demo') return block.react === true || block.code === false ? [] : [block.demo]
  return block.type === 'code' && block.port !== undefined ? [block.port] : []
})

const missing = ['hero', ...ports].flatMap((port) =>
  FRAMEWORKS.filter(({ id }) => id !== 'react')
    .map(({ id, ext }) => `src/docs/ports/${id}/${port}.${ext}`)
    .filter((path) => !existsSync(new URL(`../${path}`, import.meta.url))),
)

if (missing.length > 0) {
  console.error(`Missing samples:\n${missing.join('\n')}`)
  process.exitCode = 1
}
