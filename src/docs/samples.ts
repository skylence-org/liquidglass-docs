// The code samples the docs pages show, kept apart from the pages themselves.

export const CORE = `import '@skylence-ai/liquidglass/glass.css'
import { createGlass } from '@skylence-ai/liquidglass'

const card = document.querySelector<HTMLElement>('.card')
const photo = document.querySelector<HTMLImageElement>('img.backdrop')

if (card && photo) {
  // The webgl2 tier, drawn from the image under the glass.
  const glass = createGlass(card, { backdrop: photo })

  // When the card goes away:
  glass.destroy()
}`

export const REACT = `import '@skylence-ai/liquidglass-react/glass.css'
import { Glass } from '@skylence-ai/liquidglass-react'
import { useRef } from 'react'

export function Hero() {
  const photo = useRef<HTMLImageElement>(null)
  return (
    <div className="relative">
      <img ref={photo} src="/hero.jpg" alt="" />
      <Glass backdrop={photo} className="absolute inset-x-6 bottom-6 rounded-3xl p-6">
        Glass over the photo.
      </Glass>
    </div>
  )
}`

export const USAGE = `import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-react'
import { Play } from 'lucide-react'
import { useRef } from 'react'

export function Player({ onPlay }: { onPlay: () => void }) {
  const cover = useRef<HTMLImageElement>(null)
  return (
    <div className="relative">
      <img ref={cover} src="/cover.jpg" alt="" />
      <GlassButton
        backdrop={cover}
        size="xl"
        icon={<Play />}
        iconPosition="start"
        onClick={onPlay}
        className="absolute bottom-6 left-6"
      >
        Play
      </GlassButton>
    </div>
  )
}`

export const LINK = `import { useGlass } from '@skylence-ai/liquidglass-react'
import { Link } from '@tanstack/react-router'
import { useRef } from 'react'

export function DocsLink() {
  const link = useRef<HTMLAnchorElement>(null)
  useGlass(link, { material: 'tinted', interactive: true, pull: true })
  return (
    <Link
      ref={link}
      to="/docs"
      data-glass=""
      data-glass-button=""
      data-glass-size="lg"
      data-glass-material="tinted"
      className="bg-violet-600 text-white"
    >
      Read the docs
    </Link>
  )
}`
