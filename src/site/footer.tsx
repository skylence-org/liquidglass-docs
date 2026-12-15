import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { PAGES } from '../docs/content.ts'
import { Rivets, Wordmark, column } from './chrome.tsx'
import { DocLink, exactActive } from './links.tsx'
import { REPO_URL, UI } from './ui.ts'

const head = 'pb-3 text-caption font-medium text-foreground'
const link = 'text-ui text-muted-foreground transition-colors duration-150 hover:text-foreground'

export function SiteFooter(): ReactNode {
  return (
    <footer className="w-full border-t border-rail">
      <div className={`${column} grid grid-cols-2 gap-10 px-6 pt-14 pb-10 sm:px-10 lg:grid-cols-[1.4fr_1fr_1fr]`}>
        <Rivets />
        <div className="col-span-2 flex flex-col items-start gap-4 lg:col-span-1">
          <Link
            to="/"
            activeOptions={exactActive}
            aria-label={UI.nav.home}
            className="flex items-center text-foreground"
          >
            <Wordmark className="text-[28px]" />
          </Link>
          <p className="max-w-[30ch] text-ui leading-relaxed text-muted-foreground">{UI.hero.subtitle}</p>
        </div>
        <nav aria-label={UI.nav.docs} className="flex flex-col gap-2">
          <p className={head}>{UI.nav.docs}</p>
          <Link to="/docs" activeOptions={exactActive} className={link}>
            {UI.nav.overview}
          </Link>
          {PAGES.map((page) => (
            <DocLink key={page.slug} page={page} className={link}>
              {page.title}
            </DocLink>
          ))}
        </nav>
        <nav aria-label={UI.docs.resources} className="flex flex-col gap-2">
          <p className={head}>{UI.docs.resources}</p>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className={link}>
            {UI.nav.github}
          </a>
        </nav>
      </div>
      <FooterBar />
    </footer>
  )
}

/** The last line of the page: the licence and the stack. */
function FooterBar(): ReactNode {
  return (
    <div className="border-t border-rail">
      <div
        className={`${column} flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-caption text-faint sm:px-10`}
      >
        <Rivets />
        <p>{UI.footer.license}</p>
        <p className="font-mono">{UI.footer.stack}</p>
      </div>
    </div>
  )
}
