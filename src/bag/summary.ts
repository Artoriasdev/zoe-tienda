import { getItem, type Garment } from '../catalog'
import type { BagLine } from './bagReducer'

export interface Summary {
  lines: { line: BagLine; item: Garment }[]
  count: number
  total: number
  currency: string
}

/** Une la bolsa con el catálogo y calcula cantidad y total. Ignora prendas que ya no existen. */
export function summarize(bag: BagLine[]): Summary {
  const lines = bag.flatMap((line) => {
    const item = getItem(line.itemId)
    return item ? [{ line, item }] : []
  })
  return {
    lines,
    count: lines.reduce((n, { line }) => n + line.qty, 0),
    total: lines.reduce((sum, { line, item }) => sum + item.price * line.qty, 0),
    currency: lines[0]?.item.currency ?? 'USD',
  }
}

export interface Order {
  number: string
  lines: { name: string; size: string; color: string | null; qty: number; subtotal: number }[]
  count: number
  total: number
  currency: string
}

/** Congela la bolsa como pedido (nombres y precios al momento de pagar). */
export function createOrder(bag: BagLine[]): Order | null {
  const s = summarize(bag)
  if (s.lines.length === 0) return null
  return {
    number: `ZOE-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    lines: s.lines.map(({ line, item }) => ({
      name: item.name,
      size: line.size,
      color: line.color,
      qty: line.qty,
      subtotal: item.price * line.qty,
    })),
    count: s.count,
    total: s.total,
    currency: s.currency,
  }
}
