import type { ReactNode } from 'react'

import type { Block, DemoId, PropRow } from '../docs/content.ts'
import { ButtonDemo } from '../docs/demos/button-demo.tsx'
// Vite's ?raw import gives the file's text as the default export, which the lint cannot see.
// oxlint-disable-next-line import/default
import buttonSource from '../docs/demos/button-demo.tsx?raw'
import { Inline } from './chrome.tsx'
import { CodeBlock } from './code.tsx'

/** Each live example, and the file it is in, shown as its code. */
const DEMOS: Record<DemoId, { view: () => ReactNode; source: string }> = {
  'button-demo': { view: ButtonDemo, source: buttonSource },
}

/** Heading ids come from the heading text. */
export const anchor = (text: string): string =>
  text
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/gu, '-')
    .replaceAll(/^-|-$/gu, '')

const h2 = 'scroll-mt-24 pt-10 text-title font-semibold tracking-[-0.02em] text-foreground'

export function BlockView({ block }: { block: Block }): ReactNode {
  switch (block.type) {
    case 'p': {
      return (
        <p className="text-body text-muted-foreground">
          <Inline text={block.text} />
        </p>
      )
    }
    case 'h': {
      return (
        <h2 id={anchor(block.text)} className={h2}>
          {block.text}
        </h2>
      )
    }
    case 'list': {
      return (
        <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-border-strong">
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      )
    }
    case 'note': {
      return (
        <p className="mt-4 border-l-2 border-border-strong pl-4 text-ui leading-relaxed text-muted-foreground">
          <Inline text={block.text} />
        </p>
      )
    }
    case 'code': {
      return <CodeBlock code={block.code} title={block.title} />
    }
    case 'demo': {
      const { view: View, source } = DEMOS[block.demo]
      return (
        <div className="mt-6 flex flex-col gap-3">
          <View />
          {block.code === false ? null : <CodeBlock code={source} title={`${block.demo}.tsx`} />}
        </div>
      )
    }
    case 'props':
      return <PropsTable rows={block.rows} />
  }
}

/** A component's API reference: one row per prop. */
function PropsTable({ rows }: { rows: PropRow[] }): ReactNode {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-left text-ui">
        <thead className="text-muted-foreground">
          <tr className="border-b border-border">
            <th className="px-4 py-2.5 font-medium">Prop</th>
            <th className="px-4 py-2.5 font-medium">Type</th>
            <th className="px-4 py-2.5 font-medium">Default</th>
            <th className="px-4 py-2.5 font-medium">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-border align-top last:border-b-0">
              <td className="px-4 py-2.5 font-mono whitespace-nowrap text-foreground">{row.name}</td>
              <td className="px-4 py-2.5 font-mono text-muted-foreground">{row.type}</td>
              <td className="px-4 py-2.5 font-mono whitespace-nowrap text-muted-foreground">{row.default ?? '-'}</td>
              <td className="px-4 py-2.5 text-muted-foreground">
                <Inline text={row.description} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
