import { Link } from '@tanstack/react-router'
import { useCallback, useRef, useState, type ReactNode, type RefObject } from 'react'

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../components/ui/navigation-menu.tsx'
import { PAGES } from '../docs/content.ts'
import { cn } from '../lib/utils.ts'
import { DocLink, exactActive } from './links.tsx'
import { UI } from './ui.ts'

// The dock in the middle of the header: one highlight that slides between items, and the Docs
// panel under it. shadcn's NavigationMenu (Radix). Plain CSS: no glass in the frame.

const item = 'group flex rounded-lg transition-colors duration-100 hover:bg-muted hover:duration-0'
const row = `${item} flex-col gap-1 px-3 py-2.5`

function DocsPanel(): ReactNode {
  return (
    <div className="flex w-[min(520px,calc(100vw-2rem))] flex-col gap-1 p-2">
      <ul className="flex flex-col gap-0.5">
        <li>
          <NavigationMenuLink asChild>
            <Link to="/docs" activeOptions={exactActive} className={row}>
              <span className="text-ui leading-none font-medium text-foreground">{UI.nav.overview}</span>
              <span className="text-ui leading-snug text-muted-foreground">{UI.nav.overviewDescription}</span>
            </Link>
          </NavigationMenuLink>
        </li>
        {PAGES.map((page) => (
          <li key={page.slug}>
            <NavigationMenuLink asChild>
              <DocLink page={page} className={row}>
                <span className="text-ui leading-none font-medium text-foreground">{page.title}</span>
                <span className="text-ui leading-snug text-muted-foreground">{page.description}</span>
              </DocLink>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Where the highlight sits; null until the pointer or focus first reaches the dock. */
type Highlight = { x: number; w: number; instant: boolean }

type HighlightState = {
  hl: Highlight | null
  shown: boolean
  moveTo: (el: HTMLElement | null) => void
  setPointerIn: (on: boolean) => void
  setFocusIn: (on: boolean) => void
}

/** The highlight shows while the pointer or focus is on the dock, or a menu is open. */
function useHighlight(open: boolean): HighlightState {
  const [hl, setHl] = useState<Highlight | null>(null)
  const [pointerIn, setPointerIn] = useState(false)
  const [focusIn, setFocusIn] = useState(false)
  const shown = hl !== null && (pointerIn || focusIn || open)
  const shownRef = useRef(shown)
  shownRef.current = shown
  // Items are positioned against the list, so offsetLeft is where the highlight slides to. It
  // jumps there instead when it was hidden.
  const moveTo = useCallback((el: HTMLElement | null) => {
    if (el) setHl({ x: el.offsetLeft, w: el.offsetWidth, instant: !shownRef.current })
  }, [])
  return { hl, shown, moveTo, setPointerIn, setFocusIn }
}

function Slide({ hl, shown }: { hl: Highlight | null; shown: boolean }): ReactNode {
  return (
    <li
      aria-hidden
      role="presentation"
      className={cn(
        'pointer-events-none absolute inset-y-1 left-0 rounded-full bg-muted shadow-[inset_0_0_0_1px_var(--border)] motion-reduce:transition-opacity',
        hl?.instant === true
          ? 'transition-opacity duration-150'
          : 'transition-[translate,width,opacity] duration-[220ms,220ms,150ms] ease-(--ease-drawer)',
      )}
      style={{ translate: `${hl?.x ?? 0}px 0`, width: hl?.w ?? 0, opacity: shown ? 1 : 0 }}
    />
  )
}

type DocsItemProps = {
  current: boolean
  trigger: RefObject<HTMLButtonElement | null>
  moveTo: (el: HTMLElement | null) => void
}

function DocsItem({ current, trigger, moveTo }: DocsItemProps): ReactNode {
  return (
    <NavigationMenuItem value="docs">
      <NavigationMenuTrigger
        ref={trigger}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') moveTo(event.currentTarget)
        }}
        onFocus={(event) => {
          moveTo(event.currentTarget)
        }}
        aria-current={current ? 'true' : undefined}
        className={cn(current && 'font-medium text-foreground')}
      >
        {UI.nav.docs}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <DocsPanel />
      </NavigationMenuContent>
    </NavigationMenuItem>
  )
}

export function Dock({ current }: { current: boolean }): ReactNode {
  const [value, setValue] = useState('')
  const { hl, shown, moveTo, setPointerIn, setFocusIn } = useHighlight(value !== '')
  const trigger = useRef<HTMLButtonElement | null>(null)
  return (
    <NavigationMenu
      aria-label={UI.nav.primary}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        // Opened by a tap or a key: the highlight goes to that trigger too.
        if (next !== '') moveTo(trigger.current)
      }}
      delayDuration={80}
      onFocus={() => {
        setFocusIn(true)
      }}
      onBlur={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
          setFocusIn(false)
        }
      }}
    >
      <NavigationMenuList
        onPointerEnter={() => {
          setPointerIn(true)
        }}
        onPointerLeave={() => {
          setPointerIn(false)
        }}
        className="rounded-full border border-border bg-surface/70 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
      >
        <Slide hl={hl} shown={shown} />
        <DocsItem current={current} trigger={trigger} moveTo={moveTo} />
      </NavigationMenuList>
    </NavigationMenu>
  )
}
