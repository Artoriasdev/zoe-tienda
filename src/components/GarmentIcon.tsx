import type { ReactNode } from 'react'

// Ilustraciones de prendas, bolsos y zapatos dibujadas por código (viewBox 100×100).
// Se pintan con el color elegido, así la imagen cambia con la selección.

const LONG_SLEEVES = 'M32 16 L42 12 Q50 22 58 12 L68 16 L92 70 L82 74 L70 44 L70 88 L30 88 L30 44 L18 74 L8 70 Z'

const BODIES: Record<string, string> = {
  tshirt: 'M30 18 L40 14 Q50 24 60 14 L70 18 L90 32 L82 44 L72 38 L72 86 L28 86 L28 38 L18 44 L10 32 Z',
  shirt: LONG_SLEEVES,
  tank: 'M34 12 L42 12 L42 24 Q50 34 58 24 L58 12 L66 12 L70 40 L70 88 L30 88 L30 40 Z',
  blazer: 'M32 14 L44 10 L50 22 L56 10 L68 14 L90 70 L80 74 L70 40 L70 84 L30 84 L30 40 L20 74 L10 70 Z',
  jacket: 'M32 14 L44 10 Q50 20 56 10 L68 14 L92 66 L82 70 L70 38 L70 76 L30 76 L30 38 L18 70 L8 66 Z',
  dress: 'M38 10 L44 10 Q50 22 56 10 L62 10 L64 34 L76 92 L24 92 L36 34 Z',
  skirt: 'M32 22 L68 22 L84 86 L16 86 Z',
  pants: 'M30 12 L70 12 L76 90 L56 90 L50 40 L44 90 L24 90 Z',
  shorts: 'M30 20 L70 20 L78 64 L54 64 L50 42 L46 64 L22 64 Z',
  socks: 'M38 12 L60 12 L60 56 L80 70 Q86 84 72 86 L42 86 Q30 80 38 68 Z',
  jumpsuit: 'M34 8 L42 8 L42 18 Q50 28 58 18 L58 8 L66 8 L68 36 L64 42 L80 94 L56 94 L50 54 L44 94 L20 94 L36 42 L32 36 Z',
  kimono: 'M30 12 L44 10 L50 24 L56 10 L70 12 L96 44 L86 54 L72 40 L74 92 L26 92 L28 40 L14 54 L4 44 Z',
  pareo: 'M20 18 L80 18 L88 88 L12 88 Z',
  swimsuit: 'M34 10 L42 10 L42 26 Q50 38 58 26 L58 10 L66 10 L68 40 Q60 52 62 62 L70 82 Q50 92 30 82 L38 62 Q40 52 32 40 Z',
}

const STROKE = 'rgba(0,0,0,0.38)'

function decorations(shape: string): ReactNode {
  const line = { fill: 'none', stroke: STROKE, strokeWidth: 1.4, strokeLinecap: 'round' as const }
  switch (shape) {
    case 'shirt':
      return <path d="M42 12 L50 30 L58 12 M50 30 L50 88" {...line} />
    case 'blazer':
      return <path d="M50 22 L50 84 M50 22 L38 50 L50 56 L62 50 Z" {...line} />
    case 'jacket':
      return <path d="M50 18 L50 76" {...line} />
    case 'dress':
      return <path d="M36 44 L64 44" {...line} />
    case 'skirt':
      return <path d="M32 22 L68 22 L69 30 L31 30 Z" {...line} />
    case 'pants':
      return <path d="M30 20 L70 20 M50 20 L50 40" {...line} />
    case 'shorts':
      return <path d="M30 28 L70 28" {...line} />
    case 'jumpsuit':
      return <path d="M35 44 L65 44 M50 54 L50 44" {...line} />
    case 'kimono':
      return <path d="M50 24 L50 92 M44 10 L50 24 L56 10 M26 60 L74 60" {...line} />
    case 'pareo':
      return <path d="M20 18 L88 88 M20 46 L62 88 M46 18 L82 54" {...line} />
    default:
      return null
  }
}

/** Correa o asa: contorno oscuro y color por encima. */
function Strap({ d, color, width = 5 }: { d: string; color: string; width?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={STROKE} strokeWidth={width + 3} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
    </>
  )
}

function accessory(shape: string, color: string): ReactNode {
  const common = { fill: color, stroke: STROKE, strokeWidth: 1.5, strokeLinejoin: 'round' as const }
  const line = { fill: 'none', stroke: STROKE, strokeWidth: 1.4, strokeLinecap: 'round' as const }

  switch (shape) {
    // ---- prendas de playa y accesorios ----
    case 'bikini':
      return (
        <>
          <path d="M22 28 Q50 16 78 28" {...line} />
          <path d="M22 30 L44 30 L33 54 Z M56 30 L78 30 L67 54 Z" {...common} />
          <path d="M28 64 L72 64 L58 86 L42 86 Z" {...common} />
          <path d="M28 64 L16 60 M72 64 L84 60" {...line} />
        </>
      )
    case 'hat':
      return (
        <>
          <ellipse cx="50" cy="64" rx="46" ry="14" {...common} />
          <path d="M28 64 Q28 26 50 26 Q72 26 72 64 Z" {...common} />
          <path d="M28.5 54 L71.5 54 L72 62 L28 62 Z" fill="rgba(60,40,20,0.55)" />
        </>
      )
    case 'sunglasses':
      return (
        <>
          <path d="M12 46 L3 38 M88 46 L97 38 M45 48 Q50 43 55 48" {...line} strokeWidth={3} />
          <ellipse cx="29" cy="52" rx="19" ry="14" fill="rgba(25,28,40,0.88)" stroke={color} strokeWidth="4" />
          <ellipse cx="71" cy="52" rx="19" ry="14" fill="rgba(25,28,40,0.88)" stroke={color} strokeWidth="4" />
          <path d="M20 46 L28 42 M62 46 L70 42" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
        </>
      )
    case 'belt':
      return (
        <>
          <rect x="8" y="42" width="84" height="14" rx="3" {...common} />
          <rect x="42" y="37" width="16" height="24" rx="3" fill="none" stroke="#d9b45b" strokeWidth="3" />
        </>
      )

    // ---- bolsos ----
    case 'tote':
      return (
        <>
          <Strap d="M36 40 Q36 10 50 10 Q64 10 64 40" color={color} />
          <path d="M22 38 L78 38 L82 90 L18 90 Z" {...common} />
          <path d="M22 50 L78 50" {...line} />
        </>
      )
    case 'crossbody':
      return (
        <>
          <Strap d="M28 46 Q50 -14 72 46" color={color} width={3.5} />
          <rect x="22" y="44" width="56" height="40" rx="6" {...common} />
          <path d="M22 50 Q22 44 28 44 L72 44 Q78 44 78 50 L78 60 Q50 74 22 60 Z" fill="rgba(0,0,0,0.13)" stroke={STROKE} strokeWidth="1.2" />
          <circle cx="50" cy="66" r="3.2" fill="#d9b45b" stroke={STROKE} strokeWidth="1" />
        </>
      )
    case 'clutch':
      return (
        <>
          <rect x="12" y="38" width="76" height="42" rx="7" {...common} />
          <path d="M12 46 L50 66 L88 46" {...line} />
          <circle cx="50" cy="66" r="4" fill="#d9b45b" stroke={STROKE} strokeWidth="1" />
        </>
      )
    case 'basket':
      return (
        <>
          <Strap d="M26 48 Q50 4 74 48" color={color} width={4} />
          <circle cx="50" cy="60" r="30" {...common} />
          <path d="M22 52 Q50 62 78 52 M20 64 Q50 76 80 64 M26 76 Q50 86 74 76" {...line} />
        </>
      )

    // ---- zapatos ----
    case 'sneaker':
      return (
        <>
          <path d="M8 72 L8 40 Q8 34 16 34 L30 34 L34 46 Q44 54 58 54 Q92 54 94 72 Z" {...common} />
          <rect x="6" y="70" width="90" height="11" rx="5" fill="#f4f1ea" stroke={STROKE} strokeWidth="1.5" />
          <path d="M40 48 L46 42 M46 52 L52 46 M52 55 L58 49" {...line} />
        </>
      )
    case 'flat':
      return (
        <>
          <path d="M10 70 Q10 54 24 54 L40 56 Q54 64 70 60 Q92 58 92 70 L92 76 L10 76 Z" {...common} />
          <rect x="10" y="76" width="82" height="5" rx="2.5" fill="#3a3a3e" />
          <path d="M36 56 Q40 50 44 56" {...line} />
        </>
      )
    case 'espadrille':
      return (
        <>
          <path d="M10 66 L10 48 Q10 42 18 42 L32 42 Q40 58 56 58 Q90 58 92 70 L92 76 L10 76 Z" {...common} />
          <rect x="8" y="74" width="86" height="12" rx="4" fill="#d3b07a" stroke={STROKE} strokeWidth="1.5" />
          <path d="M18 76 L18 85 M28 76 L28 85 M38 76 L38 85 M48 76 L48 85 M58 76 L58 85 M68 76 L68 85 M78 76 L78 85 M88 76 L88 85" stroke="rgba(120,85,40,0.6)" strokeWidth="1.4" />
        </>
      )
    case 'sandal':
      return (
        <>
          <path d="M8 72 Q8 64 18 64 L86 64 Q96 64 96 72 Q96 80 86 80 L18 80 Q8 80 8 72 Z" fill="#cdb08a" stroke={STROKE} strokeWidth="1.5" />
          <Strap d="M62 64 Q72 40 84 64" color={color} />
          <Strap d="M28 64 Q34 36 48 64" color={color} />
          <Strap d="M14 64 Q16 48 24 64" color={color} width={4} />
        </>
      )
    case 'heel':
      return (
        <>
          <path d="M82 64 L90 54 L88 92 L83 92 Z" fill="#4a3a2a" stroke={STROKE} strokeWidth="1.5" />
          <path d="M8 68 L58 68 L80 50 Q88 46 92 52 L84 68 L60 78 L8 76 Z" fill="#cdb08a" stroke={STROKE} strokeWidth="1.5" />
          <Strap d="M28 68 Q32 46 46 66" color={color} />
          <Strap d="M54 68 Q60 50 74 54" color={color} />
        </>
      )
    case 'flipflop':
      return (
        <>
          <path d="M30 92 Q16 82 20 54 Q24 22 44 18 Q62 20 66 48 Q70 82 58 92 Q44 98 30 92 Z" fill="#d6c3a0" stroke={STROKE} strokeWidth="1.5" />
          <Strap d="M44 38 L30 64 M44 38 L58 62" color={color} width={6} />
          <circle cx="44" cy="38" r="3.5" fill={color} stroke={STROKE} strokeWidth="1" />
        </>
      )

    // ---- perfumes ----
    case 'perfume':
    case 'spray': {
      const spray = shape === 'spray'
      return (
        <>
          <rect x={spray ? 36 : 28} y={spray ? 34 : 44} width={spray ? 28 : 44} height={spray ? 54 : 44} rx="7" {...common} />
          <rect x="44" y={spray ? 22 : 32} width="12" height="12" fill="#cfcfcf" stroke={STROKE} strokeWidth="1.5" />
          <rect x="38" y={spray ? 10 : 18} width="24" height="14" rx="3" fill="#b8892f" stroke={STROKE} strokeWidth="1.5" />
          <rect x="36" y={spray ? 50 : 56} width={spray ? 28 : 36} height="14" rx="2" fill="rgba(255,255,255,0.55)" />
        </>
      )
    }
    default:
      return <rect x="25" y="25" width="50" height="50" rx="6" {...common} />
  }
}

interface Props {
  shape: string
  color: string
  size?: number
}

export default function GarmentIcon({ shape, color, size = 64 }: Props) {
  const common = { fill: color, stroke: STROKE, strokeWidth: 1.5, strokeLinejoin: 'round' as const }
  const body = BODIES[shape] ? (
    <>
      <path d={BODIES[shape]} {...common} />
      {decorations(shape)}
    </>
  ) : (
    accessory(shape, color)
  )

  return (
    <svg className="garment-icon" viewBox="0 0 100 100" width={size} height={size} role="img" aria-hidden="true">
      {body}
    </svg>
  )
}
