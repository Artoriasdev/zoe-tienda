import type { Rect, Station } from './types'

const REACH = 36 // distancia máxima (px) entre el jugador y la estación

/** Distancia mínima entre los bordes de dos rectángulos (0 si se tocan). */
function gap(a: Rect, b: Rect): number {
  const dx = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w), 0)
  const dy = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h), 0)
  return Math.hypot(dx, dy)
}

/** Id de la estación más cercana dentro del alcance, o null. */
export function findNearbyStation(player: Rect, stations: Station[]): string | null {
  let best: string | null = null
  let bestGap = REACH
  for (const s of stations) {
    const g = gap(player, s)
    if (g <= bestGap) {
      bestGap = g
      best = s.id
    }
  }
  return best
}
