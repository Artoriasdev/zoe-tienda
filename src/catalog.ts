import raw from '../data/catalog.json'

export interface Garment {
  id: string
  name: string
  category: string
  price: number
  currency: string
  sizes: string[]
  colors: { name: string; hex: string }[]
  /** Forma de la ilustración (camisa, pantalón, perfume…). */
  shape: string
  /** Sección de la tienda. Por ahora todo el catálogo es de mujer. */
  section: string
  /** Temporada de la colección. */
  season: string
  /** Foto opcional (ruta dentro de public/). Si falta, se dibuja la ilustración. */
  image?: string
  /** Id de la estación (perchero, perfumería…) donde se encuentra. */
  rackId: string
}

export interface StationInfo {
  id: string
  label: string
  /** Mensaje para estaciones sin prendas, como los probadores. */
  note?: string
}

const stations: StationInfo[] = raw.stations
const items: Garment[] = raw.items

export const getStation = (id: string): StationInfo | undefined => stations.find((s) => s.id === id)
export const getItemsByStation = (id: string): Garment[] => items.filter((i) => i.rackId === id)

const formatters = new Map<string, Intl.NumberFormat>()
export function formatPrice(value: number, currency: string): string {
  let f = formatters.get(currency)
  if (!f) {
    f = new Intl.NumberFormat('es', { style: 'currency', currency })
    formatters.set(currency, f)
  }
  return f.format(value)
}

const FALLBACK_TINTS = ['#d96c8a', '#e0b252', '#6aa7c9', '#8c6cc2', '#6fb58a', '#c9a27c']

/** Color con el que se pinta la ilustración: el elegido, o uno estable si la prenda no tiene colores. */
export function colorHex(item: Garment, colorName: string | null): string {
  const found = item.colors.find((c) => c.name === colorName) ?? item.colors[0]
  if (found) return found.hex
  const n = Number(item.id.replace(/\D/g, '')) || 0
  return FALLBACK_TINTS[n % FALLBACK_TINTS.length]
}

export const getItem = (id: string): Garment | undefined => items.find((i) => i.id === id)
