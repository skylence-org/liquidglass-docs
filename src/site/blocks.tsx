import type { ReactNode } from 'react'

import type { Block, PortId, PropRow } from '../docs/content.ts'
import { FRAMEWORKS, frameworkById, type FrameworkId } from '../docs/frameworks.ts'
import { REACT } from '../docs/samples.ts'
import { Inline } from './chrome.tsx'
import { CodeBlock } from './code.tsx'
import { DemoFrame, useDemoSource } from './demo-frame.tsx'
import { DEMOS } from './demos.ts'
import { FrameworkTabs } from './framework.tsx'
import { UI } from './ui.ts'

/** The text of every demo file, shown as its code. */
const SOURCES = import.meta.glob<string>('../docs/demos/*.tsx', { query: '?raw', import: 'default', eager: true })

/** The same samples in Vue, Svelte, Solid and Angular, by path (src/docs/ports/<framework>/<port>.<ext>). */
const PORTS = import.meta.glob<string>('../docs/ports/*/*', { query: '?raw', import: 'default', eager: true })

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
      return <CodeView block={block} />
    }
    case 'install':
      return <InstallView />
    case 'frameworks':
      return <FrameworkList />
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
  const source = useDemoSource(SOURCES[`../docs/demos/${block.demo}.tsx`] ?? '', block.quick)
  return (
    <figure className="mt-6 flex flex-col gap-3">
      {block.title === undefined ? null : (
        <figcaption className="text-body-sm font-medium text-foreground">{block.title}</figcaption>
      )}
      <DemoFrame
        file={`${block.demo}.tsx`}
        label={block.title}
        quick={block.quick}
        code={
          block.code === false ? undefined : block.react === true ? (
            <CodeBlock code={source} title={`${block.demo}.tsx`} />
          ) : (
            <Sample react={{ code: source, title: `${block.demo}.tsx` }} port={block.demo} />
          )
        }
      >
        <View />
      </DemoFrame>
    </figure>
  )
}

/** The file of a sample in a framework other than React. */
function portOf(id: FrameworkId, port: PortId): { code: string; title: string } {
  const title = `${port}.${frameworkById(id).ext}`
  return { code: PORTS[`../docs/ports/${id}/${title}`] ?? '', title }
}

/** A sample behind the framework tabs: React's is the one given, the others come from src/docs/ports. */
function Sample({ react, port }: { react: { code: string; title?: string | undefined }; port: PortId }): ReactNode {
  return (
    <FrameworkTabs
      panel={(id) =>
        id === 'react' ? <CodeBlock code={react.code} title={react.title} /> : <CodeBlock {...portOf(id, port)} />
      }
    />
  )
}

/** A code block: one file, or the same sample behind the framework tabs when it has `port`. */
function CodeView({ block }: { block: Extract<Block, { type: 'code' }> }): ReactNode {
  return block.port === undefined ? (
    <CodeBlock code={block.code} title={block.title} />
  ) : (
    <Sample react={{ code: block.code, title: block.title }} port={block.port} />
  )
}

/** The Installation page's steps, for the framework picked: package, peer, stylesheet, smallest snippet. */
function InstallView(): ReactNode {
  return (
    <FrameworkTabs
      panel={(id) => {
        const framework = frameworkById(id)
        const hero = id === 'react' ? { code: REACT, title: 'hero.tsx' } : portOf(id, 'hero')
        return (
          <>
            <p className="text-body text-muted-foreground">
              <Inline text={`\`${framework.pkg}\` needs ${framework.requires}.`} />
            </p>
            <CodeBlock code={`npm install ${framework.pkg}`} title="terminal" />
            <p className="text-body text-muted-foreground">
              <Inline text={framework.styles} />
            </p>
            <CodeBlock code={hero.code} title={hero.title} />
          </>
        )
      }}
    />
  )
}

/** The five frameworks and their packages. */
function FrameworkList(): ReactNode {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
      {FRAMEWORKS.map((framework) => (
        <li key={framework.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3">
          <span className="w-20 text-body-sm font-medium text-foreground">{framework.name}</span>
          <code className="min-w-0 flex-1 font-mono text-ui break-all text-muted-foreground">{framework.pkg}</code>
          <span className="text-caption text-faint">{UI.docs.ready}</span>
        </li>
      ))}
    </ul>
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
