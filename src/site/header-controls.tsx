import { MoonStarIcon, Sun01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import type { ReactNode } from 'react'

import { Button } from '../components/ui/button.tsx'
import { GitHubMark } from './chrome.tsx'
import { setTheme, useTheme } from './theme.ts'
import { REPO_URL, UI } from './ui.ts'

export function ThemeToggle(): ReactNode {
  const theme = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={(event) => {
        const to = theme === 'dark' ? 'light' : 'dark'
        const control = event.currentTarget
        // Loaded on the first press only, so visitors who never toggle do not pay for the sweep.
        import('@skylence-ai/liquidglass/page-effects').then(
          ({ turnTheme }) => {
            turnTheme(to, control, setTheme)
          },
          () => {
            setTheme(to)
          },
        )
      }}
      aria-label={UI.theme.label}
    >
      <HugeiconsIcon icon={Sun01Icon} className="dark:hidden" />
      <HugeiconsIcon icon={MoonStarIcon} className="hidden dark:block" />
    </Button>
  )
}

export function GitHubButton(): ReactNode {
  return (
    <Button asChild variant="ghost" size="icon">
      <a href={REPO_URL} target="_blank" rel="noreferrer" aria-label={UI.nav.github}>
        <GitHubMark />
      </a>
    </Button>
  )
}
