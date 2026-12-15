import { HeadContent, ScriptOnce, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { SiteFooter } from '../site/footer.tsx'
import { headScript } from '../site/head-script.ts'
import { SiteHeader } from '../site/header.tsx'
import { NotFound } from '../site/not-found.tsx'
import { UI } from '../site/ui.ts'
import styles from '../styles.css?url'

const FONTS =
  'https://fonts.googleapis.com/css2?family=Cal+Sans&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      // The browser's bars take the page's background (--background); a theme chosen on the site
      // rewrites both (theme.ts, head-script.ts).
      { name: 'theme-color', content: '#fbfbfc', media: '(prefers-color-scheme: light)' },
      { name: 'theme-color', content: '#08090a', media: '(prefers-color-scheme: dark)' },
      { title: 'liquidglass' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: FONTS },
      { rel: 'stylesheet', href: styles },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }): ReactNode {
  return (
    // The theme class and color-scheme are set before paint by the head script.
    <html lang="en" suppressHydrationWarning>
      <head>
        <ScriptOnce>{headScript()}</ScriptOnce>
        <HeadContent />
      </head>
      <body>
        <div className="flex min-h-dvh flex-col bg-background text-foreground">
          {/* First in the tab order, ahead of the header. */}
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
          >
            {UI.nav.skip}
          </a>
          <SiteHeader />
          <div id="content" className="flex-1">
            {children}
          </div>
          <SiteFooter />
        </div>
        <Scripts />
      </body>
    </html>
  )
}
