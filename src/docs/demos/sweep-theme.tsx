import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-react'
import type { ThemeName } from '@skylence-ai/liquidglass/page-effects'
import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'

import { DemoScene } from '../../site/demo-scene.tsx'

const THEMES = {
  light: { fill: '#f4f4f5', ink: '#18181b', button: 'bg-neutral-900 text-white' },
  dark: { fill: '#18181b', ink: '#f4f4f5', button: 'bg-neutral-100 text-neutral-900' },
}

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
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
    <DemoScene className="p-6">
      {() => (
        <div
          className="flex h-32 w-64 flex-col items-center justify-center gap-4 rounded-lg"
          style={{ background: THEMES[theme].fill, color: THEMES[theme].ink }}
        >
          <p className="text-body-sm font-medium">{theme === 'dark' ? 'Dark theme' : 'Light theme'}</p>
          <GlassButton
            key={theme}
            material="tinted"
            className={THEMES[theme].button}
            onClick={(event) => {
              void toggle(event.currentTarget)
            }}
          >
            Switch theme
          </GlassButton>
        </div>
      )}
    </DemoScene>
  )
}
