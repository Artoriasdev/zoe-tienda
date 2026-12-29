import { useRef, useState, type PointerEvent } from 'react'
import { stickVector } from '../game/stick'

const RADIUS = 40 // recorrido máximo del pulgar, en px

interface Props {
  onChange: (x: number, y: number) => void
}

/** Joystick virtual. Solo es visible en pantallas táctiles (ver App.css). */
export default function Joystick({ onChange }: Props) {
  const baseRef = useRef<HTMLDivElement>(null)
  const activeId = useRef<number | null>(null)
  const [knob, setKnob] = useState({ x: 0, y: 0 })

  const track = (e: PointerEvent) => {
    const r = baseRef.current!.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    const dist = Math.hypot(dx, dy)
    const k = dist > RADIUS ? RADIUS / dist : 1
    setKnob({ x: dx * k, y: dy * k })
    const v = stickVector(dx, dy, RADIUS)
    onChange(v.x, v.y)
  }

  const release = (e: PointerEvent) => {
    if (e.pointerId !== activeId.current) return
    activeId.current = null
    setKnob({ x: 0, y: 0 })
    onChange(0, 0)
  }

  return (
    <div
      ref={baseRef}
      className="joystick"
      aria-hidden="true"
      onPointerDown={(e) => {
        if (activeId.current !== null) return
        activeId.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        track(e)
      }}
      onPointerMove={(e) => {
        if (e.pointerId === activeId.current) track(e)
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
    >
      <div className="joystick-knob" style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
    </div>
  )
}
