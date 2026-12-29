import type { BagLine } from '../bag/bagReducer'
import { getItem, getItemsByStation, getStation } from '../catalog'
import type { StationKind } from '../game/types'
import ItemCard from './ItemCard'

interface Props {
  stationId: string | null
  kind: StationKind | null
  bag: BagLine[]
  onAdd: (itemId: string, size: string, color: string | null) => void
}

export default function StationPanel({ stationId, kind, bag, onAdd }: Props) {
  const station = stationId ? getStation(stationId) : undefined

  if (!stationId || !station) {
    return (
      <aside className="panel panel--empty">
        <p>Acércate a un perchero, a las mesas de bolsos y zapatos, a la perfumería, a un probador o a la caja.</p>
      </aside>
    )
  }

  if (kind === 'fitting') {
    return (
      <aside className="panel">
        <h2>{station.label}</h2>
        {bag.length === 0 ? (
          <p className="panel-note">Tu bolsa está vacía: toma algunas prendas para probártelas aquí.</p>
        ) : (
          <>
            <p className="panel-note">Prendas para probarte:</p>
            <ul className="try-list">
              {bag.map((l) => {
                const it = getItem(l.itemId)
                return (
                  <li key={l.key}>
                    {it?.name ?? l.itemId} · {l.size}
                    {l.color ? ` · ${l.color}` : ''} {l.qty > 1 ? `×${l.qty}` : ''}
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </aside>
    )
  }

  const items = getItemsByStation(stationId)
  return (
    <aside className="panel">
      <h2>{station.label}</h2>
      <ul>
        {items.map((it) => (
          <ItemCard key={it.id} item={it} onAdd={onAdd} />
        ))}
      </ul>
    </aside>
  )
}
