import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { SheetClose } from '../components/ui/sheet.tsx'
import { PAGES } from '../docs/content.ts'
import { DocLink, exactActive } from './links.tsx'
import { UI } from './ui.ts'

const row =
  'flex h-11 items-center justify-between gap-3 rounded-lg px-3 text-body text-foreground transition-colors duration-150 hover:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-medium'
const group = 'px-3 pb-2 text-caption font-medium text-muted-foreground'

/** The phone menu's links. Every link closes the sheet on its way out. */
export function MenuLinks(): ReactNode {
  return (
    <nav aria-label={UI.nav.primary} className="flex flex-col gap-7">
      <div className="flex flex-col">
        <p className={group}>{UI.nav.docs}</p>
        <SheetClose asChild>
          <Link to="/docs" activeOptions={exactActive} className={row}>
            {UI.nav.overview}
          </Link>
        </SheetClose>
        {PAGES.map((page) => (
          <SheetClose key={page.slug} asChild>
            <DocLink page={page} className={row}>
              {page.title}
            </DocLink>
          </SheetClose>
        ))}
      </div>
    </nav>
  )
}
