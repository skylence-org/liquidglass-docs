import '@skylence-ai/liquidglass-react/glass.css'
import { GlassButton, GlassCounter } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

import { DemoScene } from '../../site/demo-scene.tsx'

const PRICE = 24.5

// DemoScene is this site's stage (src/site/demo-scene.tsx): copy it, or pass any element as the backdrop.
// Numbers on a card. Under reduced motion the digits do not roll: the new number is simply there, and a
// screen reader is told the whole number as text either way.
export function CounterStatsDemo(): ReactNode {
  const [orders, setOrders] = useState(128)
  return (
    <DemoScene className="flex-col gap-5 p-6">
      {(scene) => (
        <>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex w-40 flex-col gap-1 rounded-lg bg-background p-4">
              <span className="text-ui text-muted-foreground">Orders</span>
              <GlassCounter value={orders} className="text-title font-semibold text-foreground" />
            </div>
            <div className="flex w-40 flex-col gap-1 rounded-lg bg-background p-4">
              <span className="text-ui text-muted-foreground">Revenue</span>
              <GlassCounter
                value={orders * PRICE}
                locales="en-US"
                format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                className="text-title font-semibold text-foreground"
              />
            </div>
          </div>
          <GlassButton
            backdrop={scene}
            onClick={() => {
              setOrders(orders + 1)
            }}
          >
            New order
          </GlassButton>
        </>
      )}
    </DemoScene>
  )
}
