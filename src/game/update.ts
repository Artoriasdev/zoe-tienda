import { moveAndCollide } from './collision'
import type { Axis, GameState, Room } from './types'

const SPEED = 190 // píxeles por segundo
const MAX_DT = 0.05 // evita saltos grandes si la pestaña se congela

export function update(state: GameState, room: Room, axis: Axis, dtSeconds: number): void {
  const len = Math.hypot(axis.x, axis.y)
  if (len === 0) return

  const dt = Math.min(dtSeconds, MAX_DT)
  // Dirección normalizada (la diagonal no es más rápida); la fuerza del joystick regula la velocidad.
  const speed = SPEED * Math.min(len, 1) * dt
  const dx = (axis.x / len) * speed
  const dy = (axis.y / len) * speed

  const { player } = state
  player.facing = Math.atan2(axis.y, axis.x)
  moveAndCollide(player, dx, dy, room.solids)
}
