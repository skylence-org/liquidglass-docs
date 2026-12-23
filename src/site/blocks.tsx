import type { ReactNode } from 'react'

import type { Block, PortId } from '../docs/content.ts'
import { frameworkById, type FrameworkId } from '../docs/frameworks.ts'
import { REACT } from '../docs/samples.ts'
import { Inline } from './chrome.tsx'
import { CodeBlock } from './code.tsx'
import { DemoFrame, useDemoSource } from './demo-frame.tsx'
import { DEMOS } from './demos.ts'
import { FrameworkList, FrameworkTabs } from './framework.tsx'
import { PropsView } from './props-table.tsx'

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
    case 'fields':
    case 'items':
      return <PropsView block={block} />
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
          block.code === false ? undefined : (
            <Sample react={{ code: source, title: `${block.demo}.tsx` }} port={block.demo} only={block.only} />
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
function Sample({
  react,
  port,
  only,
}: {
  react: { code: string; title?: string | undefined }
  port: PortId
  only?: FrameworkId[] | undefined
}): ReactNode {
  return (
    <FrameworkTabs
      only={only}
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
