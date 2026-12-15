import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link, createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { Button } from '../components/ui/button.tsx'
import { Wordmark, column } from '../site/chrome.tsx'
import { UI } from '../site/ui.ts'

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ name: 'description', content: UI.hero.subtitle }] }),
  component: Home,
})

function Home(): ReactNode {
  return (
    // Pulled up under the transparent header, so the rails run to the top of the page.
    <main className="-mt-16">
      <section className="relative overflow-hidden">
        <div className={`${column} bg-background`}>
          <div className="flex min-h-[max(560px,100svh)] flex-col items-center justify-center px-4 pt-28 pb-20 text-center sm:px-5 sm:pt-32 sm:pb-24">
            <h1 className="text-foreground">
              <Wordmark className="text-[46px] sm:text-[clamp(46px,7.2vw,104px)]" />
            </h1>
            <p className="mt-6 max-w-[40ch] text-lead leading-relaxed text-balance text-muted-foreground sm:text-[19px]">
              {UI.hero.subtitle}
            </p>
            <Button asChild size="lg" className="mt-12">
              <Link to="/docs">
                {UI.hero.cta}
                <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
