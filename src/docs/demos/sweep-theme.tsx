import type { ThemeName } from '@skylence-ai/liquidglass/page-effects'
import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

const THEMES = {
  light: { fill: '#f4f4f5', ink: '#18181b' },
  dark: { fill: '#18181b', ink: '#f4f4f5' },
}

// `turnTheme(to, control, set)` leans the page in towards the control and a band comes down the screen
// with the new theme behind it. `set` runs once, inside the view transition, so the update is flushed
// at once; where nothing can play it runs at once instead, so it is never called twice.
export function SweepThemeDemo(): ReactNode {
  const [theme, setTheme] = useState<ThemeName>('light')
  const set = (next: ThemeName): void => {
    flushSync(() => {
      setTheme(next)
    })
  }
  const toggle = async (control: HTMLElement): Promise<void> => {
    const to = theme === 'dark' ? 'light' : 'dark'
    try {
      const { turnTheme } = await import('@skylence-ai/liquidglass/page-effects')
      turnTheme(to, control, set)
    } catch {
      set(to)
    }
  }
  return (
    <div className="flex min-h-48 w-full items-center justify-center rounded-xl bg-stage p-6">
      <div
        className="flex h-32 w-64 flex-col items-center justify-center gap-4 rounded-lg"
        style={{ background: THEMES[theme].fill, color: THEMES[theme].ink }}
      >
        <p className="text-body-sm font-medium">{theme === 'dark' ? 'Dark theme' : 'Light theme'}</p>
        <button
          type="button"
          onClick={(event) => {
            void toggle(event.currentTarget)
          }}
          className="h-9 cursor-pointer rounded-full px-5 text-ui font-medium"
          style={{ background: THEMES[theme].ink, color: THEMES[theme].fill }}
        >
          Switch theme
        </button>
      </div>
    </div>
  )
}
