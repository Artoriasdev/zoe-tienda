export default function Welcome({ onPlay }: { onPlay: () => void }) {
  return (
    <main className="welcome">
      <div className="welcome-card">
        <h1>Zoe</h1>
        <p className="welcome-tagline">Moda mujer · Verano</p>

        <p className="welcome-text">
          Recorre la tienda, elige tus prendas, pruébatelas y paga en la caja.
        </p>

        <ul className="welcome-tips">
          <li>
            <span className="hint-keys">Muévete con las flechas del teclado</span>
            <span className="hint-touch">Muévete con el joystick en pantalla</span>
          </li>
          <li>Acércate a un perchero para ver sus prendas</li>
          <li>Agrega lo que quieras a tu bolsa y paga en la caja</li>
          <li>La música se enciende al jugar; apágala con el botón ♪</li>
        </ul>

        <button type="button" className="welcome-play" onClick={onPlay} autoFocus>
          Jugar
        </button>

        <small className="welcome-note">Tienda ficticia · el pago es simulado</small>
      </div>
    </main>
  )
}
