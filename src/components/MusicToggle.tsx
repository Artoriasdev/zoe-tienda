import { useEffect, useState } from 'react'
import { createMusic } from '../audio/elevatorMusic'

export default function MusicToggle() {
  const [music] = useState(createMusic)
  const [on, setOn] = useState(false)

  // Al desmontar o al ocultar la pestaña (ahorra batería en el celular), corta la música.
  useEffect(() => {
    const onHide = () => {
      if (document.hidden && music.playing) {
        music.stop()
        setOn(false)
      }
    }
    document.addEventListener('visibilitychange', onHide)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      music.stop()
    }
  }, [music])

  const toggle = () => {
    if (music.playing) music.stop()
    else music.start()
    setOn(music.playing)
  }

  return (
    <button className="music-toggle" onClick={toggle} aria-pressed={on}>
      {on ? '♪ Música: activada' : '♪ Música: desactivada'}
    </button>
  )
}
