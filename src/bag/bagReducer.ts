export interface BagLine {
  /** Identifica prenda + talla + color: la misma combinación suma cantidad. */
  key: string
  itemId: string
  size: string
  color: string | null
  qty: number
}

export type BagAction =
  | { type: 'add'; itemId: string; size: string; color: string | null }
  | { type: 'inc'; key: string }
  | { type: 'dec'; key: string }
  | { type: 'remove'; key: string }
  | { type: 'clear' }

export const MAX_QTY = 9

export const lineKey = (itemId: string, size: string, color: string | null) =>
  `${itemId}|${size}|${color ?? ''}`

export function bagReducer(state: BagLine[], action: BagAction): BagLine[] {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.itemId, action.size, action.color)
      const exists = state.some((l) => l.key === key)
      if (!exists) return [...state, { key, itemId: action.itemId, size: action.size, color: action.color, qty: 1 }]
      return state.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + 1, MAX_QTY) } : l))
    }
    case 'inc':
      return state.map((l) => (l.key === action.key ? { ...l, qty: Math.min(l.qty + 1, MAX_QTY) } : l))
    case 'dec':
      return state.flatMap((l) => (l.key !== action.key ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : []))
    case 'remove':
      return state.filter((l) => l.key !== action.key)
    case 'clear':
      return []
  }
}

const STORAGE_KEY = 'zoe-bag-v2' // v2: el catálogo cambió (ids reutilizados); no se puede reaprovechar la bolsa anterior

export function loadBag(): BagLine[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? (parsed as BagLine[]) : []
  } catch {
    return []
  }
}

export function saveBag(bag: BagLine[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bag))
  } catch {
    // Almacenamiento no disponible (modo privado, cuota): la bolsa sigue funcionando en memoria.
  }
}
