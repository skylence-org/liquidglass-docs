import type { ReactNode } from 'react'

import type { Block, DemoId } from '../docs/content.ts'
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
  }
}
