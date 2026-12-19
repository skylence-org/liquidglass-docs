import '@skylence-ai/liquidglass-react/glass.css'
import { PreviousIcon, NextIcon, PlayIcon, PauseIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupText } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

// A group that holds other groups has no body of its own: each inner group is a body of glass, and the outer
// one is the toolbar that keeps them together and apart. One tab stop, and the arrow keys reach every item.
export function ButtonGroupNestedDemo(): ReactNode {
  const [track, setTrack] = useState(1)
  const [playing, setPlaying] = useState(false)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-4 rounded-xl bg-stage p-6">
      <GlassButtonGroup aria-label="Player">
        <GlassButtonGroup>
          <GlassButtonGroupItem
            aria-label="Previous track"
            disabled={track <= 1}
            onClick={() => {
              setTrack(track - 1)
            }}
          >
            <HugeiconsIcon icon={PreviousIcon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem
            aria-label="Next track"
            disabled={track >= 5}
            onClick={() => {
              setTrack(track + 1)
            }}
          >
            <HugeiconsIcon icon={NextIcon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem
            aria-label={playing ? 'Pause' : 'Play'}
            onClick={() => {
              setPlaying(!playing)
            }}
          >
            <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupText>Track {track} of 5</GlassButtonGroupText>
        </GlassButtonGroup>
      </GlassButtonGroup>
      <p role="status" className="h-5 text-ui text-muted-foreground">
        {playing ? 'Playing' : 'Paused'}
      </p>
    </div>
  )
}
