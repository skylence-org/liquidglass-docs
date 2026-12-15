import { Link, useLocation } from '@tanstack/react-router'
import { useEffect, useState, type ReactNode } from 'react'

import { Rivets, Wordmark, column } from './chrome.tsx'
import { Dock } from './dock.tsx'
import { GitHubButton, ThemeToggle } from './header-controls.tsx'
import { exactActive } from './links.tsx'
import { MobileMenu } from './mobile-menu.tsx'
import { UI } from './ui.ts'

// The header: the name, a dock in the middle with the Docs panel under it, and the GitHub link,
// the theme toggle and the phone menu at the end.

/** Whether the page has scrolled under the header. */
function useScrolled(): boolean {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = (): void => {
      setScrolled(window.scrollY > 8)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => {
      window.removeEventListener('scroll', on)
    }
  }, [])
  return scrolled
}

export function SiteHeader(): ReactNode {
  const path = useLocation({ select: (location) => location.pathname })
  // Transparent over the landing page; a material once the page scrolls under it.
  const solid = useScrolled() || path !== '/'

  return (
    <header className="sticky top-0 z-40 w-full border-b border-rail">
      {/* The material is a layer of its own: a backdrop-filter on the header itself would make
          the header the containing block of anything fixed inside it. */}
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 transition-[background-color] duration-200 ${
          solid ? 'bg-background/80 backdrop-blur-xl backdrop-saturate-150' : 'bg-transparent'
        }`}
      />
      {/* The header is part of the frame: its rails are the page's rails, its border the first divider. */}
      <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
        <Rivets at={['bl', 'br']} />
        <Link
          to="/"
          activeOptions={exactActive}
          aria-label={UI.nav.home}
          className="flex shrink-0 items-center text-foreground"
        >
          <Wordmark />
        </Link>
        {/* w-max: centred from the middle, the dock would otherwise only get half the bar. */}
        <div className="absolute left-1/2 hidden w-max -translate-x-1/2 md:block">
          <Dock current={path.startsWith('/docs')} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <GitHubButton />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
