import { ArrowLeft02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useMemo, type ReactNode } from 'react'

import { Button } from '../components/ui/button.tsx'
import { GROUPS, PAGES, type DocPage } from '../docs/content.ts'
import { BlockView, anchor } from './blocks.tsx'
import { DocLink } from './links.tsx'
import { Toc, type TocItem } from './toc.tsx'
import { UI } from './ui.ts'

type Head = { meta: ({ title: string } | { name: string; content: string })[] }

export function docHead(title: string, description: string): Head {
  return {
    meta: [{ title: `${title} · liquidglass` }, { name: 'description', content: description }],
  }
}

const tocOf = (page: DocPage): TocItem[] =>
  page.blocks.flatMap((block) => (block.type === 'h' ? [{ id: anchor(block.text), label: block.text }] : []))

const meta = 'text-muted-foreground hover:text-foreground'
const card = 'flex flex-col gap-1 rounded-xl border border-border p-4 transition-colors hover:bg-muted'

function PrevNext({ prev, next }: { prev: DocPage | undefined; next: DocPage | undefined }): ReactNode {
  return (
    <div className="flex items-center gap-1.5">
      {prev && (
        <Button asChild variant="outline" size="icon-sm" className={meta}>
          <DocLink page={prev} aria-label={`${UI.docs.prev}: ${prev.title}`}>
            <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden />
          </DocLink>
        </Button>
      )}
      {next && (
        <Button asChild variant="outline" size="icon-sm" className={meta}>
          <DocLink page={next} aria-label={`${UI.docs.next}: ${next.title}`}>
            <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden />
          </DocLink>
        </Button>
      )}
    </div>
  )
}

function Pagination({ prev, next }: { prev: DocPage | undefined; next: DocPage | undefined }): ReactNode {
  return (
    <nav aria-label={UI.docs.pagination} className="mt-7 grid grid-cols-2 gap-3 text-ui">
      {prev ? (
        <DocLink page={prev} className={card}>
          <span className="flex items-center gap-1 text-muted-foreground">
            <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden className="size-3.5" />
            {UI.docs.prev}
          </span>
          <span className="font-medium text-foreground">{prev.title}</span>
        </DocLink>
      ) : (
        <span />
      )}
      {next && (
        <DocLink page={next} className={`${card} items-end text-right`}>
          <span className="flex items-center gap-1 text-muted-foreground">
            {UI.docs.next}
            <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-3.5" />
          </span>
          <span className="font-medium text-foreground">{next.title}</span>
        </DocLink>
      )}
    </nav>
  )
}

const title = 'font-display text-[40px] leading-[1.05] tracking-[-0.01em] text-foreground'
const article = 'mx-auto flex w-full max-w-[760px] min-w-0 flex-col gap-5 py-10 md:py-14'

export function DocArticle({ page }: { page: DocPage }): ReactNode {
  const index = PAGES.indexOf(page)
  const prev = PAGES[index - 1]
  const next = PAGES[index + 1]
  const group = GROUPS.find((g) => g.id === page.group)
  const toc = useMemo(() => tocOf(page), [page])
  return (
    <div className="flex min-w-0 flex-1 gap-12">
      <article className={article}>
        <header className="flex flex-col gap-3 pb-3">
          <div className="flex items-center justify-between gap-4">
            <p className="flex items-center gap-2 font-mono text-caption text-faint">{group?.title}</p>
            <PrevNext prev={prev} next={next} />
          </div>
          <h1 className={title}>{page.title}</h1>
          <p className="max-w-[60ch] text-lead text-muted-foreground">{page.description}</p>
        </header>
        {page.blocks.map((block, key) => (
          // oxlint-disable-next-line react/no-array-index-key -- a page's blocks are fixed data and never reorder
          <BlockView key={key} block={block} />
        ))}
        <Pagination prev={prev} next={next} />
      </article>
      <Toc items={toc} />
    </div>
  )
}

/** /docs: every page of the docs as a card, by group. */
export function DocsIndex(): ReactNode {
  return (
    <div className="flex min-w-0 flex-1 gap-12">
      <article className={article}>
        <header className="flex flex-col gap-3 pb-3">
          <h1 className={title}>{UI.docs.title}</h1>
          <p className="max-w-[60ch] text-lead text-muted-foreground">{UI.docs.description}</p>
        </header>
        {GROUPS.map((group) => (
          <section key={group.id} className="flex flex-col gap-3">
            <h2 className="pt-4 font-mono text-caption text-faint">{group.title}</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {PAGES.filter((page) => page.group === group.id).map((page) => (
                <li key={page.slug} className="flex">
                  <DocLink page={page} className={`${card} flex-1 text-ui`}>
                    <span className="font-medium text-foreground">{page.title}</span>
                    <span className="leading-snug text-muted-foreground">{page.description}</span>
                  </DocLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </article>
    </div>
  )
}
