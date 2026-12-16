import { useGlass } from '@skylence-ai/liquidglass-solid'
import { createSignal } from 'solid-js'

export function DocsLink() {
  const [link, setLink] = createSignal<HTMLAnchorElement>()
  useGlass(link, () => ({ material: 'tinted', interactive: true, pull: true }))
  return (
    <a
      ref={setLink}
      href="/docs"
      data-glass
      data-glass-button
      data-glass-size="lg"
      data-glass-material="tinted"
      class="bg-violet-600 text-white"
    >
      Read the docs
    </a>
  )
}
