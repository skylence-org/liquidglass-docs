import '@skylence-ai/liquidglass-react/glass.css'
import { NextIcon, PauseIcon, PlayIcon, PreviousIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupText } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

// A group that holds groups has no body of its own: each inner group is a body of glass, the outer one the toolbar.
export function ButtonGroupNestedDemo(): ReactNode {
  const [track, setTrack] = useState(1)
  const [playing, setPlaying] = useState(false)
  return (
    <DemoScene>
      {(scene) => (
        <>
          <GlassButtonGroup backdrop={scene} aria-label="Player">
            <GlassButtonGroup backdrop={scene}>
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
            <GlassButtonGroup backdrop={scene}>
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
          <p role="status" className="absolute bottom-5 h-5 text-ui text-muted-foreground">
            {playing ? 'Playing' : 'Paused'}
          </p>
        </>
      )}
    </DemoScene>
  )
}
