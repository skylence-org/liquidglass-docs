import { Link, useLocation } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { GROUPS, PAGES } from '../docs/content.ts'
import { column } from './chrome.tsx'
import { DocLink, exactActive } from './links.tsx'
import { UI } from './ui.ts'

// The focus ring sits inside the row: the scrolling list would clip one drawn outside it.
const row = (active: boolean): string =>
  `relative flex h-8 items-center gap-2 rounded-lg pr-2 pl-3 transition-colors duration-150 focus-visible:outline-offset-[-2px] ${
    active ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
  }`

const heading = 'pb-2 pl-3 text-caption font-medium text-muted-foreground'

export function DocsSidebar(): ReactNode {
  const pathname = useLocation({ select: (location) => location.pathname.replace(/\/$/u, '') })
  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[248px] shrink-0 flex-col py-8 pr-4 pl-4 lg:flex">
      <nav
        aria-label={UI.nav.docs}
        className="flex min-h-0 flex-1 flex-col gap-7 overflow-y-auto overscroll-contain text-ui [scrollbar-width:thin]"
      >
        <Link to="/docs" activeOptions={exactActive} className={row(pathname === '/docs')}>
          {UI.nav.overview}
        </Link>
        {GROUPS.map((group) => (
          <div key={group.id} className="flex flex-col gap-0.5">
            <p className={heading}>{group.title}</p>
            {PAGES.filter((page) => page.group === group.id).map((page) => (
              <DocLink key={page.slug} page={page} className={row(pathname === `/docs/${page.slug}`)}>
                <span className="truncate">{page.title}</span>
              </DocLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}

/** Sidebar and page: the frame every docs page shares. */
export function DocsShell({ children }: { children: ReactNode }): ReactNode {
  return (
    <div className={`${column} flex min-h-[calc(100dvh-4rem)] gap-10 px-4 sm:px-6 lg:pl-0 xl:gap-14`}>
      <DocsSidebar />
      <main className="flex min-w-0 flex-1">{children}</main>
    </div>
  )
}
