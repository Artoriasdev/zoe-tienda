import { useState } from 'react'
import { colorHex, formatPrice, type Garment } from '../catalog'
import GarmentIcon from './GarmentIcon'

interface Props {
  item: Garment
  onAdd: (itemId: string, size: string, color: string | null) => void
}

export default function ItemCard({ item, onAdd }: Props) {
  const [size, setSize] = useState(item.sizes[0])
  const [color, setColor] = useState<string | null>(item.colors[0]?.name ?? null)
  const [added, setAdded] = useState(false)

  const add = () => {
    onAdd(item.id, size, color)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 900)
  }

  return (
    <li>
      <div className="item-row">
        <div className="thumb">
          {item.image ? (
            <img src={`${import.meta.env.BASE_URL}${item.image}`} alt={item.name} />
          ) : (
            <GarmentIcon shape={item.shape} color={colorHex(item, color)} size={64} />
          )}
        </div>
        <div className="item-info">
          <div className="item-head">
            <span className="item-name">{item.name}</span>
            <span className="item-price">{formatPrice(item.price, item.currency)}</span>
          </div>
          {color && <span className="item-color">{color}</span>}
        </div>
      </div>

      {item.colors.length > 0 && (
        <div className="chips" role="group" aria-label="Color">
          {item.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              className={`swatch${c.name === color ? ' is-selected' : ''}`}
              style={{ background: c.hex }}
              title={c.name}
              aria-label={c.name}
              aria-pressed={c.name === color}
              onClick={() => setColor(c.name)}
            />
          ))}
        </div>
      )}

      <div className="chips" role="group" aria-label="Talla">
        {item.sizes.map((s) => (
          <button
            key={s}
            type="button"
            className={`chip${s === size ? ' is-selected' : ''}`}
            aria-pressed={s === size}
            onClick={() => setSize(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <button type="button" className="add-btn" onClick={add}>
        {added ? '✓ Agregado' : 'Agregar a la bolsa'}
      </button>
    </li>
  )
}
