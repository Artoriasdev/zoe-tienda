export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export type StationKind = 'rack' | 'perfume' | 'fitting' | 'checkout' | 'bags' | 'shoes'

/** Punto de interés de la tienda: perchero, mostrador de perfumes o probador. */
export interface Station extends Rect {
  id: string
  kind: StationKind
  /** Si bloquea el paso del jugador. */
  solid: boolean
}

/** Zona decorativa del suelo (alfombra con rótulo). No bloquea. */
export interface FloorZone extends Rect {
  color: string
  label: string
}

export interface Player extends Rect {
  /** Ángulo (radianes) hacia donde mira. 0 = derecha, π/2 = abajo. */
  facing: number
}

export interface Room {
  width: number
  height: number
  /** Paredes y tabiques sólidos. */
  walls: Rect[]
  stations: Station[]
  zones: FloorZone[]
  /** Todo lo que bloquea el paso: paredes + estaciones sólidas. */
  solids: Rect[]
  /** Puerta de entrada (solo decoración, dibujada sobre la pared). */
  entrance: Rect
  /** Posición inicial del jugador. */
  spawn: { x: number; y: number }
}

export interface GameState {
  player: Player
  /** Estación al alcance del jugador, o null. */
  nearStationId: string | null
}

/** Dirección de movimiento: cada eje va de -1 a 1 (analógico con joystick, entero con teclado). */
export interface Axis {
  x: number
  y: number
}
