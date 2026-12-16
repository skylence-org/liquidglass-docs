import type { ReactNode } from 'react'

import type { Block, DemoId, PropRow } from '../docs/content.ts'
import { ButtonCornersDemo } from '../docs/demos/button-corners.tsx'
import { ButtonDemo } from '../docs/demos/button-demo.tsx'
import { ButtonLinkDemo } from '../docs/demos/button-link.tsx'
import { ButtonPropsDemo } from '../docs/demos/button-props.tsx'
import { ButtonScrimDemo } from '../docs/demos/button-scrim.tsx'
import { Inline } from './chrome.tsx'
import { CodeBlock } from './code.tsx'

/** Each live example, by the file it is in. */
const DEMOS: Record<DemoId, () => ReactNode> = {
  'button-demo': ButtonDemo,
  'button-props': ButtonPropsDemo,
  'button-link': ButtonLinkDemo,
  'button-scrim': ButtonScrimDemo,
  'button-corners': ButtonCornersDemo,
}

/** The text of every demo file, shown as its code. */
const SOURCES = import.meta.glob<string>('../docs/demos/*.tsx', { query: '?raw', import: 'default', eager: true })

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
      return <DemoView block={block} />
    }
    case 'props':
      return <PropsTable rows={block.rows} />
  }
}

/** A live example, under its title, and its file shown as its code unless `code` is false. */
function DemoView({ block }: { block: Extract<Block, { type: 'demo' }> }): ReactNode {
  const View = DEMOS[block.demo]
  const source = SOURCES[`../docs/demos/${block.demo}.tsx`] ?? ''
  return (
    <figure className="mt-6 flex flex-col gap-3">
      {block.title === undefined ? null : (
        <figcaption className="text-body-sm font-medium text-foreground">{block.title}</figcaption>
      )}
      <View />
      {block.code === false ? null : <CodeBlock code={source} title={`${block.demo}.tsx`} />}
    </figure>
  )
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
