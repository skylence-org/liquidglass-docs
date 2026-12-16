import '@skylence-ai/liquidglass-solid/glass.css'
import { Glass } from '@skylence-ai/liquidglass-solid'

export function Hero() {
  let photo!: HTMLImageElement
  return (
    <div class="relative">
      <img ref={photo} src="/hero.jpg" alt="" />
      <Glass backdrop={photo} class="absolute inset-x-6 bottom-6 rounded-3xl p-6">
        Glass over the photo.
      </Glass>
    </div>
  )
}
