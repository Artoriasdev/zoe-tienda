const DEAD_ZONE = 0.18

/**
 * Convierte el desplazamiento del dedo respecto al centro del joystick en un vector
 * analógico de longitud 0‒1. Dentro de la zona muerta no hay movimiento, y fuera
 * de ella la fuerza crece de forma continua desde 0.
 */
export function stickVector(dx: number, dy: number, radius: number): { x: number; y: number } {
  const dist = Math.hypot(dx, dy)
  if (dist === 0) return { x: 0, y: 0 }
  const mag = Math.min(dist / radius, 1)
  if (mag < DEAD_ZONE) return { x: 0, y: 0 }
  const strength = (mag - DEAD_ZONE) / (1 - DEAD_ZONE)
  return { x: (dx / dist) * strength, y: (dy / dist) * strength }
}
