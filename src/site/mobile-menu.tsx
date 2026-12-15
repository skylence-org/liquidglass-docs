import { MenuIcon, XIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'

import { Button } from '../components/ui/button.tsx'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '../components/ui/sheet.tsx'
import { Rivets, Wordmark, column } from './chrome.tsx'
import { GitHubButton, ThemeToggle } from './header-controls.tsx'
import { MenuLinks } from './menu-links.tsx'
import { UI } from './ui.ts'

/** The sheet's top row repeats the header, so only the menu icon turns into a close icon. */
function TopRow({ closeRef }: { closeRef: RefObject<HTMLButtonElement | null> }): ReactNode {
  return (
    <div className="border-b border-rail">
      <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
        <Rivets at={['bl', 'br']} />
        <SheetClose asChild>
          <Link to="/" aria-label={UI.nav.home} className="flex items-center text-foreground">
            <Wordmark />
          </Link>
        </SheetClose>
        <div className="ml-auto flex items-center gap-2">
          <GitHubButton />
          <ThemeToggle />
          <SheetClose asChild>
            <Button ref={closeRef} variant="ghost" size="icon" aria-label={UI.nav.close}>
              <HugeiconsIcon icon={XIcon} />
            </Button>
          </SheetClose>
        </div>
      </div>
    </div>
  )
}

/** The phone menu: a full-screen sheet. Rails run its full height, like the page's. */
export function MobileMenu(): ReactNode {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  // The sheet exists below the dock's breakpoint only; widening the window closes it.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 48rem)')
    const close = (): void => {
      if (mq.matches) setOpen(false)
    }
    mq.addEventListener('change', close)
    return () => {
      mq.removeEventListener('change', close)
    }
  }, [])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={UI.nav.menu} className="md:hidden">
          <HugeiconsIcon icon={MenuIcon} />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="top"
        overlay={false}
        aria-describedby={undefined}
        // Focus lands on the close button, where the menu button was.
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          closeRef.current?.focus()
        }}
        className="bottom-0 border-b-0 md:hidden"
      >
        <SheetTitle className="sr-only">{UI.nav.menu}</SheetTitle>
        <TopRow closeRef={closeRef} />
        <div className={`${column} min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-6 pb-10`}>
          <MenuLinks />
        </div>
      </SheetContent>
    </Sheet>
  )
}
