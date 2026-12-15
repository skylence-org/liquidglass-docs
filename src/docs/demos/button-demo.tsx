import '@skylence-ai/liquidglass-react/glass.css'
import { Glass } from '@skylence-ai/liquidglass-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/** The backdrop: flat shapes on a canvas, for the glass to bend. */
function paint(canvas: HTMLCanvasElement): void {
  const dpr = window.devicePixelRatio
  const { width, height } = canvas.getBoundingClientRect()
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const ctx = canvas.getContext('2d')
  if (ctx === null) return
  ctx.scale(dpr, dpr)
  ctx.fillStyle = '#f2efe8'
  ctx.fillRect(0, 0, width, height)
  const colours = ['#ff5a36', '#2f6bff', '#ffc531', '#16a34a']
  for (const [i, colour] of colours.entries()) {
    ctx.fillStyle = colour
    ctx.fillRect(0, height * 0.18 + i * 22, width, 12)
  }
  ctx.fillStyle = '#111111'
  ctx.font = '600 44px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('liquidglass', width / 2, height * 0.82)
}

export function ButtonDemo(): ReactNode {
  const scene = useRef<HTMLCanvasElement>(null)
  const [painted, setPainted] = useState(false)

  useEffect(() => {
    if (scene.current === null) return
    paint(scene.current)
    setPainted(true)
  }, [])

  return (
    <div className="relative h-72 overflow-hidden rounded-xl bg-[#f2efe8]">
      <canvas ref={scene} className="absolute inset-0 size-full" />
      <div className="absolute inset-0 grid place-items-center">
        {painted && (
          <Glass
            backdrop={scene}
            className="grid h-16 w-56 place-items-center rounded-full text-[15px] font-semibold text-neutral-900"
          >
            Continue
          </Glass>
        )}
      </div>
    </div>
  )
}
