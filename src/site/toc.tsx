import { ArrowUp02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'

import { UI } from './ui.ts'

export type TocItem = { id: string; label: string }

type Mark = { y: number; h: number }

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** The id of the section in view: the first one, until the page scrolls. */
function useActive(items: TocItem[]): string | null {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = items
      .map((item) => document.querySelector<HTMLElement>(`#${CSS.escape(item.id)}`))
      .filter((el) => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        const [hit] = entries
          .filter((entry) => entry.isIntersecting)
          .toSorted((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-88px 0px -60% 0px' },
    )
    for (const el of els) io.observe(el)
    const [first] = els
    if (first) setActive((current) => current ?? first.id)
    return () => {
      io.disconnect()
    }
  }, [items])
  return active
}

/** Where the marker on the rail sits: on the link of the active section. */
function useMark(list: RefObject<HTMLUListElement | null>, active: string | null, items: TocItem[]): Mark | null {
  const [mark, setMark] = useState<Mark | null>(null)
  useIsoLayoutEffect(() => {
    const el = active === null ? null : list.current?.querySelector<HTMLElement>(`[data-toc="${active}"]`)
    setMark(el ? { y: el.offsetTop, h: el.offsetHeight } : null)
  }, [list, active, items])
  return mark
}

function TocLink({ item, active }: { item: TocItem; active: boolean }): ReactNode {
  return (
    <li>
      <a
        href={`#${item.id}`}
        data-toc={item.id}
        aria-current={active ? 'location' : undefined}
        className={`block py-1 pl-3 transition-colors duration-150 ${
          active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {item.label}
      </a>
    </li>
  )
}

/** "On this page": one marker slides along the rail to the section in view. */
export function Toc({ items }: { items: TocItem[] }): ReactNode {
  const list = useRef<HTMLUListElement>(null)
  const active = useActive(items)
  const mark = useMark(list, active, items)
  if (items.length < 2) return null
  return (
    // No taller than the screen under the header: a long list scrolls inside it. The 4px at each
    // side keep the focus ring clear of that clip.
    <aside className="sticky top-16 -mx-1 hidden h-fit max-h-[calc(100dvh-4rem)] w-[208px] shrink-0 overflow-y-auto overscroll-contain px-1 py-10 md:py-14 xl:block">
      <p className="pb-3 text-caption font-medium text-faint">{UI.docs.onThisPage}</p>
      <ul ref={list} className="relative flex flex-col border-l border-border text-ui">
        {mark && (
          <span
            aria-hidden
            className="absolute -left-px w-px bg-foreground transition-[translate,height] duration-200 ease-(--ease-out) motion-reduce:transition-none"
            style={{ translate: `0 ${mark.y}px`, height: mark.h, top: 0 }}
          />
        )}
        {items.map((item) => (
          <TocLink key={item.id} item={item} active={active === item.id} />
        ))}
      </ul>
      <a
        href="#content"
        className="mt-5 inline-flex items-center gap-1.5 text-caption text-faint transition-colors hover:text-foreground"
      >
        <HugeiconsIcon icon={ArrowUp02Icon} aria-hidden className="size-3" />
        {UI.docs.backToTop}
      </a>
    </aside>
  )
}
