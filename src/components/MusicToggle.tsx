interface Props {
  on: boolean
  onToggle: () => void
}

export default function MusicToggle({ on, onToggle }: Props) {
  return (
    <button className="music-toggle" onClick={onToggle} aria-pressed={on}>
      {on ? '♪ Música: activada' : '♪ Música: desactivada'}
    </button>
  )
}
