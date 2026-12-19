import '@skylence-ai/liquidglass-react/glass.css'
import { GlassCounter } from '@skylence-ai/liquidglass-react'
import { useState, type ReactNode } from 'react'

const PRICE = 24.5

// Numbers on a card. Under reduced motion the digits do not roll: the new number is simply there, and a
// screen reader is told the whole number as text either way.
export function CounterStatsDemo(): ReactNode {
  const [orders, setOrders] = useState(128)
  return (
    <div className="flex min-h-48 w-full flex-col items-center justify-center gap-5 rounded-xl bg-stage p-6">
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
      <button
        type="button"
        onClick={() => {
          setOrders(orders + 1)
        }}
        className="h-9 cursor-pointer rounded-full bg-foreground px-5 text-ui font-medium text-background"
      >
        New order
      </button>
    </div>
  )
}
