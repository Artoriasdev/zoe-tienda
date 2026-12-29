import type { FloorZone, Rect, Room, Station } from './types'

// Distribución inspirada en tiendas de moda de gran formato:
// percheros pegados a las paredes, filas centrales con pasillos anchos,
// perfumería en una esquina y probadores al fondo, junto a la entrada.
const W = 960
const H = 640
const T = 24 // grosor de pared

const RACK_THICKNESS = 40 // barras gruesas para que el rótulo se lea también en pantallas pequeñas

const wallRacks = [60, 280, 500, 720].map((x) => ({ x, y: 40, w: 180, h: RACK_THICKNESS }))
const sideRacks = [110, 300].flatMap((y) => [
  { x: 40, y, w: RACK_THICKNESS, h: 150 },
  { x: W - 40 - RACK_THICKNESS, y, w: RACK_THICKNESS, h: 150 },
])
const centerRacks = [210, 380].flatMap((y) =>
  [160, 390, 620].map((x) => ({ x, y, w: 180, h: RACK_THICKNESS })),
)

// Los ids (perchero-1 … perchero-14) coinciden con los de data/catalog.json.
const racks: Station[] = [...wallRacks, ...sideRacks, ...centerRacks].map((r, i) => ({
  ...r,
  id: `perchero-${i + 1}`,
  kind: 'rack',
  solid: true,
}))

const perfumeCounter: Station = {
  id: 'perfumeria',
  kind: 'perfume',
  solid: true,
  x: 70,
  y: 520,
  w: 150,
  h: 44,
}

// Mesas de exhibición en el pasillo central, entre las dos filas de percheros.
const shoeTable: Station = { id: 'zapatos', kind: 'shoes', solid: true, x: 180, y: 292, w: 160, h: 40 }
const bagTable: Station = { id: 'bolsos', kind: 'bags', solid: true, x: 620, y: 292, w: 160, h: 40 }

// Caja: mostrador junto a la entrada, con pasillo libre por detrás.
const checkoutCounter: Station = {
  id: 'caja',
  kind: 'checkout',
  solid: true,
  x: 270,
  y: 520,
  w: 140,
  h: 44,
}

// Tres probadores contra la pared inferior, abiertos hacia arriba.
const CAB_Y = 526
const CAB_H = H - T - CAB_Y
const cabinSpans = [
  { x: 732, w: 54 },
  { x: 792, w: 54 },
  { x: 852, w: 60 },
]
const cabins: Station[] = cabinSpans.map((c, i) => ({
  id: `probador-${i + 1}`,
  kind: 'fitting',
  solid: false,
  x: c.x,
  y: CAB_Y,
  w: c.w,
  h: CAB_H,
}))
const partitions: Rect[] = [726, 786, 846].map((x) => ({ x, y: CAB_Y, w: 6, h: CAB_H }))

const zones: FloorZone[] = [
  { x: 36, y: 470, w: 230, h: 140, color: '#e3d3da', label: 'PERFUMES' },
  { x: 180, y: 262, w: 160, h: 24, color: 'transparent', label: 'ZAPATOS' },
  { x: 620, y: 262, w: 160, h: 24, color: 'transparent', label: 'BOLSOS' },
  { x: 260, y: 482, w: 160, h: 26, color: 'transparent', label: 'CAJA' },
  { x: 726, y: CAB_Y - 26, w: 186, h: 26, color: 'transparent', label: 'PROBADORES' },
]

const walls: Rect[] = [
  { x: 0, y: 0, w: W, h: T },
  { x: 0, y: H - T, w: W, h: T },
  { x: 0, y: 0, w: T, h: H },
  { x: W - T, y: 0, w: T, h: H },
  ...partitions,
]

const stations = [...racks, shoeTable, bagTable, perfumeCounter, checkoutCounter, ...cabins]

export const room: Room = {
  width: W,
  height: H,
  walls,
  stations,
  zones,
  solids: [...walls, ...stations.filter((s) => s.solid)],
  entrance: { x: W / 2 - 60, y: H - T, w: 120, h: T },
  spawn: { x: W / 2 - 12, y: H - T - 70 },
}
