import { useSyncExternalStore } from 'react'

import { BAR } from './head-script.ts'
import { THEME_KEY } from './ui.ts'

export type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()
const read = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

function subscribe(callback: () => void): () => void {
  listeners.add(callback)
  return () => {
    listeners.delete(callback)
  }
}

/** The page theme, held as a class on <html> (set before paint by the head script). */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, (): Theme => 'light')
}

export function setTheme(theme: Theme): void {
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  root.classList.add(theme)
  root.style.colorScheme = theme
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.setAttribute('content', BAR[theme])
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Storage can be off (private mode); the theme still changes for this page.
  }
  for (const listener of listeners) listener()
  // The colours swap at once instead of smearing: the transitions the swap starts are finished
  // before a frame is drawn. A resize observer's first answer comes after style and layout and
  // before paint, which is that moment.
  const swap = new ResizeObserver(() => {
    swap.disconnect()
    for (const animation of document.getAnimations()) if (animation instanceof CSSTransition) animation.finish()
  })
  swap.observe(root)
}
