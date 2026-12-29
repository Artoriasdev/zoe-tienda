import { useCallback, useEffect, useRef } from 'react'
import { getStation } from '../catalog'
import { createInput, type Input } from '../game/input'
import { startLoop } from '../game/loop'
import { findNearbyStation } from '../game/proximity'
import { render } from '../game/render'
import { room } from '../game/room'
import type { GameState } from '../game/types'
import { update } from '../game/update'
import Joystick from './Joystick'

interface Props {
  /** Se llama solo cuando cambia el estación cercana (Observer). */
  onNearStationChange?: (stationId: string | null) => void
}

/** Único punto de contacto entre React y el juego. */
export default function GameCanvas({ onNearStationChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const callbackRef = useRef(onNearStationChange)
  callbackRef.current = onNearStationChange
  const inputRef = useRef<Input | null>(null)
  const onStick = useCallback((x: number, y: number) => inputRef.current?.setStick(x, y), [])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!

    // Resolución interna nítida en pantallas de alta densidad.
    const dpr = window.devicePixelRatio || 1
    canvas.width = room.width * dpr
    canvas.height = room.height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const state: GameState = {
      player: { x: room.spawn.x, y: room.spawn.y, w: 24, h: 24, facing: -Math.PI / 2 },
      nearStationId: null,
    }
    const labels = Object.fromEntries(room.stations.map((s) => [s.id, getStation(s.id)?.label ?? '']))
    const input = createInput()
    inputRef.current = input

    const stop = startLoop((dt) => {
      update(state, room, input.axis(), dt)
      const near = findNearbyStation(state.player, room.stations)
      if (near !== state.nearStationId) {
        state.nearStationId = near
        callbackRef.current?.(near)
      }
      render(ctx, room, state, labels)
    })

    // Cleanup: evita bucles duplicados con StrictMode.
    return () => {
      stop()
      input.dispose()
      inputRef.current = null
    }
  }, [])

  return (
    <div className="stage">
      <canvas ref={canvasRef} className="game-canvas" aria-label="Sala de la tienda Zoe" />
      <Joystick onChange={onStick} />
    </div>
  )
}
