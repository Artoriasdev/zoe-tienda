// Música de ascensor generada por código con Web Audio: sin archivos de audio,
// sin licencias y sin costo. Bossa suave: piano eléctrico, bajo, escobillas y
// una melodía escasa sobre una progresión de acordes de séptima.

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

interface Chord {
  bass: number
  notes: number[]
}

// Cmaj7 · Am7 · Dm7 · G7 · Em7 · A7 · Dm7 · G7 (un compás cada uno)
const PROGRESSION: Chord[] = [
  { bass: 36, notes: [60, 64, 67, 71] },
  { bass: 45, notes: [60, 64, 67, 69] },
  { bass: 38, notes: [62, 65, 69, 72] },
  { bass: 43, notes: [59, 62, 65, 67] },
  { bass: 40, notes: [59, 62, 64, 67] },
  { bass: 45, notes: [61, 64, 67, 69] },
  { bass: 38, notes: [62, 65, 69, 72] },
  { bass: 43, notes: [59, 62, 65, 67] },
]

const BPM = 88
const STEP = 60 / BPM / 2 // corchea
const STEPS_PER_BAR = 8
const LOOKAHEAD = 0.25 // segundos que se programan por adelantado
const VOLUME = 0.22

export interface Music {
  start(): void
  stop(): void
  readonly playing: boolean
}

export function createMusic(): Music {
  let ctx: AudioContext | null = null
  let master: GainNode | null = null
  let noise: AudioBuffer | null = null
  let timer: number | undefined
  let step = 0
  let nextTime = 0
  let playing = false

  function tone(freq: number, t: number, dur: number, vol: number, type: OscillatorType = 'sine') {
    const o = ctx!.createOscillator()
    const g = ctx!.createGain()
    o.type = type
    o.frequency.value = freq
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g).connect(master!)
    o.start(t)
    o.stop(t + dur + 0.05)
  }

  // Piano eléctrico: fundamental + armónico corto.
  function keys(midi: number, t: number, dur: number, vol: number) {
    tone(hz(midi), t, dur, vol)
    tone(hz(midi) * 2, t, dur * 0.35, vol * 0.3)
  }

  function brush(t: number, vol: number) {
    const src = ctx!.createBufferSource()
    src.buffer = noise
    const hp = ctx!.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 6500
    const g = ctx!.createGain()
    g.gain.setValueAtTime(vol, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07)
    src.connect(hp).connect(g).connect(master!)
    src.start(t)
    src.stop(t + 0.1)
  }

  function schedule(i: number, t: number) {
    const bar = Math.floor(i / STEPS_PER_BAR) % PROGRESSION.length
    const s = i % STEPS_PER_BAR
    const chord = PROGRESSION[bar]

    // Acordes en patrón 3+3+2.
    if (s === 0 || s === 3 || s === 6) {
      const len = s === 0 ? STEP * 3.5 : STEP * 2.5
      chord.notes.forEach((n, k) => keys(n, t + k * 0.012, len, 0.07))
    }
    // Bajo: fundamental y quinta.
    if (s === 0) tone(hz(chord.bass), t, STEP * 3.6, 0.2, 'triangle')
    if (s === 4) tone(hz(chord.bass + 7), t, STEP * 3, 0.16, 'triangle')
    // Escobillas suaves.
    brush(t, s % 2 === 0 ? 0.03 : 0.018)
    // Melodía escasa a modo de vibráfono.
    if (s % 2 === 0 && Math.random() < 0.38) {
      const n = chord.notes[Math.floor(Math.random() * chord.notes.length)] + 12
      tone(hz(n), t, STEP * 3, 0.06)
      tone(hz(n) * 4, t, STEP * 0.8, 0.015)
    }
  }

  function tick() {
    if (!ctx) return
    while (nextTime < ctx.currentTime + LOOKAHEAD) {
      schedule(step, nextTime)
      nextTime += STEP
      step++
    }
  }

  return {
    get playing() {
      return playing
    },
    start() {
      if (playing) return
      ctx = new AudioContext()
      void ctx.resume()

      // Ruido para las escobillas.
      noise = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate)
      const data = noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

      // Cadena: master → filtro suave → eco ligero → salida.
      master = ctx.createGain()
      master.gain.setValueAtTime(0.0001, ctx.currentTime)
      master.gain.exponentialRampToValueAtTime(VOLUME, ctx.currentTime + 1.5)
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 3200
      const delay = ctx.createDelay(1)
      delay.delayTime.value = STEP * 3
      const feedback = ctx.createGain()
      feedback.gain.value = 0.25
      const wet = ctx.createGain()
      wet.gain.value = 0.22
      master.connect(lp)
      lp.connect(ctx.destination)
      lp.connect(delay)
      delay.connect(feedback).connect(delay)
      delay.connect(wet).connect(ctx.destination)

      step = 0
      nextTime = ctx.currentTime + 0.1
      timer = window.setInterval(tick, 50)
      playing = true
    },
    stop() {
      if (!playing || !ctx || !master) return
      playing = false
      window.clearInterval(timer)
      const c = ctx
      master.gain.cancelScheduledValues(c.currentTime)
      master.gain.setValueAtTime(master.gain.value, c.currentTime)
      master.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.4)
      window.setTimeout(() => void c.close(), 600)
      ctx = null
      master = null
    },
  }
}
