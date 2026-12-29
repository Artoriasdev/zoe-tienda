/** Llama a `tick` en cada fotograma con el tiempo transcurrido en segundos. Devuelve la función para detenerlo. */
export function startLoop(tick: (dtSeconds: number) => void): () => void {
  let id = 0
  let last = performance.now()

  const frame = (now: number) => {
    tick((now - last) / 1000)
    last = now
    id = requestAnimationFrame(frame)
  }
  id = requestAnimationFrame(frame)

  return () => cancelAnimationFrame(id)
}
