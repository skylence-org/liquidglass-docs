// Fails when a sample that the pages show behind the framework tabs has no file for one of the frameworks:
// the page would show an empty code block. Run by `npm run check:ports`.

import { existsSync } from 'node:fs'

import { PAGES } from '../src/docs/content.ts'
import { FRAMEWORKS, type FrameworkId } from '../src/docs/frameworks.ts'

type Sample = { port: string; only?: FrameworkId[] | undefined }

const samples = PAGES.flatMap((page) => page.blocks).flatMap((block): Sample[] => {
  if (block.type === 'demo') return block.code === false ? [] : [{ port: block.demo, only: block.only }]
  return block.type === 'code' && block.port !== undefined ? [{ port: block.port }] : []
})

samples.push({ port: 'hero' })

const missing = samples.flatMap(({ port, only }) =>
  FRAMEWORKS.filter(({ id }) => id !== 'react' && (only === undefined || only.includes(id)))
    .map(({ id, ext }) => `src/docs/ports/${id}/${port}.${ext}`)
    .filter((path) => !existsSync(new URL(`../${path}`, import.meta.url))),
)

if (missing.length > 0) {
  console.error(`Missing samples:\n${missing.join('\n')}`)
  process.exitCode = 1
}
