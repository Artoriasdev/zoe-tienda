import type { Axis } from './types'

const ARROWS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'])

export interface Input {
  axis(): Axis
  /** Entrada analógica del joystick táctil (cada eje de -1 a 1). */
  setStick(x: number, y: number): void
  dispose(): void
}

/** Anota qué flechas están presionadas; el bucle del juego lo consulta. */
export function createInput(target: Window = window): Input {
  const down = new Set<string>()
  const stick = { x: 0, y: 0 }

  const onKeyDown = (e: KeyboardEvent) => {
    if (!ARROWS.has(e.key)) return
    e.preventDefault() // evita el scroll de la página
    down.add(e.key)
  }
  const onKeyUp = (e: KeyboardEvent) => {
    down.delete(e.key)
  }
  // Si la ventana pierde el foco no llegará el keyup: soltamos todo.
  const onBlur = () => down.clear()

  target.addEventListener('keydown', onKeyDown)
  target.addEventListener('keyup', onKeyUp)
  target.addEventListener('blur', onBlur)

  return {
    axis() {
      const x = (down.has('ArrowRight') ? 1 : 0) - (down.has('ArrowLeft') ? 1 : 0)
      const y = (down.has('ArrowDown') ? 1 : 0) - (down.has('ArrowUp') ? 1 : 0)
      // El teclado tiene prioridad; si no hay teclas, manda el joystick.
      return x !== 0 || y !== 0 ? { x, y } : { x: stick.x, y: stick.y }
    },
    setStick(x, y) {
      stick.x = x
      stick.y = y
    },
    dispose() {
      target.removeEventListener('keydown', onKeyDown)
      target.removeEventListener('keyup', onKeyUp)
      target.removeEventListener('blur', onBlur)
    },
  }
}
