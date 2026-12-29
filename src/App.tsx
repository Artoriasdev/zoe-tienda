import { useEffect, useReducer, useState } from 'react'
import { createMusic } from './audio/elevatorMusic'
import { bagReducer, loadBag, saveBag } from './bag/bagReducer'
import type { Order } from './bag/summary'
import BagPanel from './components/BagPanel'
import CheckoutPanel from './components/CheckoutPanel'
import GameCanvas from './components/GameCanvas'
import MusicToggle from './components/MusicToggle'
import StationPanel from './components/StationPanel'
import Welcome from './components/Welcome'
import { room } from './game/room'

export default function App() {
  const [started, setStarted] = useState(false)
  const [music] = useState(createMusic)
  const [musicOn, setMusicOn] = useState(false)
  const [nearStationId, setNearStationId] = useState<string | null>(null)
  const [order, setOrder] = useState<Order | null>(null)
  const [bag, dispatch] = useReducer(bagReducer, undefined, loadBag)

  useEffect(() => saveBag(bag), [bag])

  // La música vive aquí (no en el botón) para poder encenderla desde la bienvenida.
  // Se corta al cerrar o al ocultar la pestaña (ahorra batería en el celular).
  useEffect(() => {
    const onHide = () => {
      if (document.hidden && music.playing) {
        music.stop()
        setMusicOn(false)
      }
    }
    document.addEventListener('visibilitychange', onHide)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      music.stop()
    }
  }, [music])

  const toggleMusic = () => {
    if (music.playing) music.stop()
    else music.start()
    setMusicOn(music.playing)
  }

  // El clic en «Jugar» es el gesto del usuario que los navegadores exigen para iniciar el audio.
  const play = () => {
    music.start()
    setMusicOn(music.playing)
    setStarted(true)
  }

  const kind = room.stations.find((s) => s.id === nearStationId)?.kind ?? null

  // El juego (canvas y bucle) solo existe después de pulsar «Jugar».
  if (!started) return <Welcome onPlay={play} />

  return (
    <main className="app">
      <header>
        <h1>Zoe</h1>
        <small className="tagline">Moda mujer · Verano</small>
        <p>
          <span className="hint-keys">Muévete con las flechas ← ↑ ↓ →</span>
          <span className="hint-touch">Muévete con el joystick</span>
        </p>
        <MusicToggle on={musicOn} onToggle={toggleMusic} />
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
