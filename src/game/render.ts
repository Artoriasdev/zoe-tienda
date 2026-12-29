import type { FloorZone, GameState, Rect, Room, Station } from './types'

const COLORS = {
  floorA: '#e9e4da',
  floorB: '#e1dbcf',
  wall: '#2b2b2e',
  door: '#8fb3c4',
  rackBar: '#8a6d4b',
  rackLegs: '#5a4630',
  counter: '#f6eef2',
  counterEdge: '#b9a3ad',
  cabinFloor: '#c9b79c',
  curtain: '#a45d6e',
  zoneLabel: 'rgba(45,32,40,0.85)',
  player: '#c0392b',
  playerNose: '#ffffff',
  shadow: 'rgba(0,0,0,0.18)',
  highlight: '#f5b301',
}
const BOTTLES = ['#d96c8a', '#e0b252', '#6aa7c9', '#8c6cc2', '#6fb58a']

const TILE = 40

/** `labels` asocia el id de cada estación con su nombre visible (viene del catálogo). */
export function render(
  ctx: CanvasRenderingContext2D,
  room: Room,
  state: GameState,
  labels: Record<string, string>,
): void {
  drawFloor(ctx, room)
  room.zones.forEach((z) => drawZone(ctx, z))
  room.stations.forEach((s) => {
    if (s.kind === 'fitting') drawCabin(ctx, s)
  })
  room.walls.forEach((w) => fill(ctx, w, COLORS.wall))
  fill(ctx, room.entrance, COLORS.door)
  room.stations.forEach((s) => {
    if (s.kind === 'rack') drawRack(ctx, s, labels[s.id])
    else if (s.kind === 'perfume') drawPerfumeCounter(ctx, s)
    else if (s.kind === 'checkout') drawCheckout(ctx, s)
    else if (s.kind === 'shoes' || s.kind === 'bags') drawDisplayTable(ctx, s)
  })
  const active = room.stations.find((s) => s.id === state.nearStationId)
  if (active) outline(ctx, active)
  drawPlayer(ctx, state)
}

function fill(ctx: CanvasRenderingContext2D, r: Rect, color: string) {
  ctx.fillStyle = color
  ctx.fillRect(r.x, r.y, r.w, r.h)
}

function outline(ctx: CanvasRenderingContext2D, r: Rect) {
  ctx.strokeStyle = COLORS.highlight
  ctx.lineWidth = 3
  ctx.strokeRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6)
}

function drawFloor(ctx: CanvasRenderingContext2D, room: Room) {
  for (let y = 0; y < room.height; y += TILE) {
    for (let x = 0; x < room.width; x += TILE) {
      ctx.fillStyle = (x / TILE + y / TILE) % 2 === 0 ? COLORS.floorA : COLORS.floorB
      ctx.fillRect(x, y, TILE, TILE)
    }
  }
}

function drawZone(ctx: CanvasRenderingContext2D, z: FloorZone) {
  if (z.color !== 'transparent') fill(ctx, z, z.color)
  ctx.fillStyle = COLORS.zoneLabel
  ctx.font = '700 15px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const atTop = z.color === 'transparent'
  ctx.fillText(z.label.split('').join(' '), z.x + z.w / 2, atTop ? z.y + z.h / 2 : z.y + 12)
}

// Perchero visto desde arriba: sombra, barra y soportes en los extremos.
function drawRack(ctx: CanvasRenderingContext2D, r: Station, label?: string) {
  ctx.fillStyle = COLORS.shadow
  ctx.fillRect(r.x + 3, r.y + 4, r.w, r.h)
  fill(ctx, r, COLORS.rackBar)

  const leg = 10
  ctx.fillStyle = COLORS.rackLegs
  if (r.w >= r.h) {
    ctx.fillRect(r.x, r.y, leg, r.h)
    ctx.fillRect(r.x + r.w - leg, r.y, leg, r.h)
  } else {
    ctx.fillRect(r.x, r.y, r.w, leg)
    ctx.fillRect(r.x, r.y + r.h - leg, r.w, leg)
  }

  if (label) drawRackLabel(ctx, r, label, leg)
}

// Nombre de la categoría escrito sobre la barra del perchero (girado si es vertical).
function drawRackLabel(ctx: CanvasRenderingContext2D, r: Station, label: string, leg: number) {
  const vertical = r.h > r.w
  const available = (vertical ? r.h : r.w) - leg * 2 - 6

  let size = 17
  ctx.font = `700 ${size}px system-ui, sans-serif`
  while (size > 9 && ctx.measureText(label).width > available) {
    size -= 1
    ctx.font = `700 ${size}px system-ui, sans-serif`
  }

  ctx.save()
  ctx.translate(r.x + r.w / 2, r.y + r.h / 2)
  if (vertical) ctx.rotate(-Math.PI / 2)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = 'rgba(0,0,0,0.45)'
  ctx.fillText(label, 0.5, 1.5)
  ctx.fillStyle = '#fffdf7'
  ctx.fillText(label, 0, 0.5)
  ctx.restore()
}

// Mostrador de perfumes con frascos de colores encima.
function drawPerfumeCounter(ctx: CanvasRenderingContext2D, c: Station) {
  ctx.fillStyle = COLORS.shadow
  ctx.fillRect(c.x + 3, c.y + 4, c.w, c.h)
  fill(ctx, c, COLORS.counter)
  ctx.strokeStyle = COLORS.counterEdge
  ctx.lineWidth = 2
  ctx.strokeRect(c.x + 1, c.y + 1, c.w - 2, c.h - 2)

  const n = Math.floor(c.w / 26)
  const step = c.w / n
  for (let i = 0; i < n; i++) {
    const cx = c.x + step * (i + 0.5)
    ctx.fillStyle = BOTTLES[i % BOTTLES.length]
    ctx.beginPath()
    ctx.arc(cx, c.y + c.h / 2, 8, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(cx - 2.5, c.y + c.h / 2 - 2.5, 2.2, 0, Math.PI * 2)
    ctx.fill()
  }
}

// Mesa de exhibición con miniaturas de zapatos o bolsos vistos desde arriba.
const DISPLAY_COLORS = ['#ee7d6b', '#e6d7b8', '#3fb7b0', '#b07d4b', '#f2cf5b']
function drawDisplayTable(ctx: CanvasRenderingContext2D, t: Station) {
  ctx.fillStyle = COLORS.shadow
  ctx.fillRect(t.x + 3, t.y + 4, t.w, t.h)
  fill(ctx, t, '#f3ece0')
  ctx.strokeStyle = '#b8a98c'
  ctx.lineWidth = 2
  ctx.strokeRect(t.x + 1, t.y + 1, t.w - 2, t.h - 2)

  const n = 5
  const step = t.w / n
  for (let i = 0; i < n; i++) {
    const cx = t.x + step * (i + 0.5)
    const cy = t.y + t.h / 2
    const color = DISPLAY_COLORS[i % DISPLAY_COLORS.length]
    if (t.kind === 'shoes') {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.ellipse(cx, cy, 11, 5, -0.25, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(0,0,0,0.25)'
      ctx.beginPath()
      ctx.arc(cx + 8, cy + 1.5, 2, 0, Math.PI * 2)
      ctx.fill()
    } else {
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(cx, cy - 3, 5, Math.PI, 0)
      ctx.stroke()
      ctx.fillStyle = color
      ctx.fillRect(cx - 8, cy - 3, 16, 12)
    }
  }
}

// Caja: mostrador oscuro con registradora y pantalla.
function drawCheckout(ctx: CanvasRenderingContext2D, c: Station) {
  ctx.fillStyle = COLORS.shadow
  ctx.fillRect(c.x + 3, c.y + 4, c.w, c.h)
  fill(ctx, c, '#3a3a40')
  ctx.strokeStyle = '#1f1f23'
  ctx.lineWidth = 2
  ctx.strokeRect(c.x + 1, c.y + 1, c.w - 2, c.h - 2)
  // registradora
  fill(ctx, { x: c.x + 14, y: c.y + 8, w: 34, h: 28 }, '#c9c9cf')
  fill(ctx, { x: c.x + 18, y: c.y + 12, w: 26, h: 10 }, '#2f6f5e')
  // bolsas de papel apiladas
  fill(ctx, { x: c.x + c.w - 52, y: c.y + 10, w: 18, h: 24 }, '#d9c7a3')
  fill(ctx, { x: c.x + c.w - 30, y: c.y + 10, w: 18, h: 24 }, '#e8dcc0')
}

// Probador: suelo de madera y cortina parcialmente abierta en el frente.
function drawCabin(ctx: CanvasRenderingContext2D, c: Station) {
  fill(ctx, c, COLORS.cabinFloor)
  // espejo en el fondo
  ctx.fillStyle = '#dfeaf0'
  ctx.fillRect(c.x + 8, c.y + c.h - 8, c.w - 16, 6)
  // cortina recogida a la izquierda
  ctx.fillStyle = COLORS.curtain
  ctx.fillRect(c.x, c.y, c.w * 0.4, 9)
}

function drawPlayer(ctx: CanvasRenderingContext2D, { player }: GameState) {
  const cx = player.x + player.w / 2
  const cy = player.y + player.h / 2
  const radius = player.w / 2

  ctx.fillStyle = COLORS.shadow
  ctx.beginPath()
  ctx.arc(cx + 2, cy + 3, radius, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = COLORS.player
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.fill()

  // Indicador de dirección.
  ctx.fillStyle = COLORS.playerNose
  ctx.beginPath()
  ctx.arc(cx + Math.cos(player.facing) * radius * 0.6, cy + Math.sin(player.facing) * radius * 0.6, 3.5, 0, Math.PI * 2)
  ctx.fill()
}
