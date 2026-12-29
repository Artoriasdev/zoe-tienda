import { useEffect, useReducer, useState } from 'react'
import { bagReducer, loadBag, saveBag } from './bag/bagReducer'
import type { Order } from './bag/summary'
import BagPanel from './components/BagPanel'
import CheckoutPanel from './components/CheckoutPanel'
import GameCanvas from './components/GameCanvas'
import MusicToggle from './components/MusicToggle'
import StationPanel from './components/StationPanel'
import { room } from './game/room'

export default function App() {
  const [nearStationId, setNearStationId] = useState<string | null>(null)
  const [order, setOrder] = useState<Order | null>(null)
  const [bag, dispatch] = useReducer(bagReducer, undefined, loadBag)

  useEffect(() => saveBag(bag), [bag])

  const kind = room.stations.find((s) => s.id === nearStationId)?.kind ?? null

  return (
    <main className="app">
      <header>
        <h1>Zoe</h1>
        <small className="tagline">Moda mujer · Verano</small>
        <p>
          <span className="hint-keys">Muévete con las flechas ← ↑ ↓ →</span>
          <span className="hint-touch">Muévete con el joystick</span>
        </p>
        <MusicToggle />
      </header>
      <div className="layout">
        <GameCanvas onNearStationChange={setNearStationId} />
        <div className="side">
          {kind === 'checkout' ? (
            <CheckoutPanel
              bag={bag}
              order={order}
              onPay={(o) => {
                setOrder(o)
                dispatch({ type: 'clear' })
              }}
              onCloseReceipt={() => setOrder(null)}
            />
          ) : (
            <StationPanel
              stationId={nearStationId}
              kind={kind}
              bag={bag}
              onAdd={(itemId, size, color) => dispatch({ type: 'add', itemId, size, color })}
            />
          )}
          <BagPanel bag={bag} dispatch={dispatch} />
        </div>
      </div>
    </main>
  )
}
