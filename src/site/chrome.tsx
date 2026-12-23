import { Fragment, type CSSProperties, type ReactNode } from 'react'

import { pageBySlug } from '../docs/content.ts'
import { DocLink } from './links.tsx'

// Site chrome is deliberately plain. The frame is lines: rails at the column edges, full-bleed
// dividers, a rivet where they cross.

/** `code`, **bold** and [a link](slug) inside a docs string: to a page by its slug, or to an https address. */
export function Inline({ text }: { text: string }): ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/gu)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('`')) {
          return (
            <code
              // oxlint-disable-next-line react/no-array-index-key -- the parts of one fixed string never reorder
              key={index}
              className="rounded-[5px] border border-border bg-muted px-1 py-px font-mono wrap-anywhere text-[0.86em] text-foreground"
            >
              {part.slice(1, -1)}
            </code>
          )
        }
        if (part.startsWith('**')) {
          return (
            // oxlint-disable-next-line react/no-array-index-key -- the parts of one fixed string never reorder
            <strong key={index} className="font-medium text-foreground">
              {part.slice(2, -2)}
            </strong>
          )
        }
        const link = /^\[(?<label>[^\]]+)\]\((?<to>[^)]+)\)$/u.exec(part)?.groups
        if (link !== undefined) {
          // oxlint-disable-next-line react/no-array-index-key -- the parts of one fixed string never reorder
          return <InlineLink key={index} label={link['label'] ?? ''} to={link['to'] ?? ''} />
        }
        // oxlint-disable-next-line react/no-array-index-key -- the parts of one fixed string never reorder
        return <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}

const inlineLink = 'text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground'

function InlineLink({ label, to }: { label: string; to: string }): ReactNode {
  const page = pageBySlug(to)
  return page === undefined ? (
    <a href={to} className={inlineLink}>
      {label}
    </a>
  ) : (
    <DocLink page={page} className={inlineLink}>
      {label}
    </DocLink>
  )
}

/** The name, set in the display face. It takes the text colour. */
export function Wordmark({ className = 'text-[22px]' }: { className?: string }): ReactNode {
  return <span className={`font-display leading-none tracking-[-0.01em] ${className}`}>liquidglass</span>
}

export function GitHubMark({ className = 'size-4' }: { className?: string }): ReactNode {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

/** The column every page shares, header to footer: 1320px, rails on both sides. The header,
 * the docs shell and the landing page use it, so the lines meet like one drawing. */
export const column = 'relative mx-auto w-[calc(100%-2rem)] max-w-[1320px] border-x border-rail sm:w-[calc(100%-3rem)]'

type Corner = 'tl' | 'tr' | 'bl' | 'br'

const rivetAt: Record<Corner, CSSProperties> = {
  tl: { left: -0.5, top: -0.5, translate: '-50% -50%' },
  tr: { right: -0.5, top: -0.5, translate: '50% -50%' },
  bl: { left: -0.5, bottom: -0.5, translate: '-50% 50%' },
  br: { right: -0.5, bottom: -0.5, translate: '50% 50%' },
}

/** Rivets on the corners of the nearest positioned box. */
export function Rivets({ at = ['tl', 'tr'] }: { at?: Corner[] }): ReactNode {
  return (
    <>
      {at.map((corner) => (
        <i key={corner} aria-hidden className="rivet" style={rivetAt[corner]} />
      ))}
    </>
  )
}
