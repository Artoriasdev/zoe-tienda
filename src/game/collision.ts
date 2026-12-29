import type { Rect } from './types'

export function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}

/**
 * Mueve `body` en X y luego en Y, corrigiendo la posición contra los sólidos.
 * Resolver por ejes permite deslizarse a lo largo de una pared.
 * Modifica `body` directamente.
 */
export function moveAndCollide(body: Rect, dx: number, dy: number, solids: Rect[]): void {
  body.x += dx
  for (const s of solids) {
    if (!rectsOverlap(body, s)) continue
    body.x = dx > 0 ? s.x - body.w : s.x + s.w
  }

  body.y += dy
  for (const s of solids) {
    if (!rectsOverlap(body, s)) continue
    body.y = dy > 0 ? s.y - body.h : s.y + s.h
  }
}
