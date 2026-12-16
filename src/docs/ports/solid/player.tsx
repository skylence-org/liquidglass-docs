import '@skylence-ai/liquidglass-solid/glass.css'
import { GlassButton } from '@skylence-ai/liquidglass-solid'

export function Player(props: { onPlay: () => void }) {
  let cover!: HTMLImageElement
  return (
    <div class="relative">
      <img ref={cover} src="/cover.jpg" alt="" />
      <GlassButton
        backdrop={cover}
        size="xl"
        icon={
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 4.5v15L20 12Z" />
          </svg>
        }
        iconPosition="start"
        onClick={() => {
          props.onPlay()
        }}
        class="absolute bottom-6 left-6"
      >
        Play
      </GlassButton>
    </div>
  )
}
