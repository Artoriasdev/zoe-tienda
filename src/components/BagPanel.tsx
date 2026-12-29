import type { Dispatch } from 'react'
import { MAX_QTY, type BagAction, type BagLine } from '../bag/bagReducer'
import { summarize } from '../bag/summary'
import { colorHex, formatPrice } from '../catalog'
import GarmentIcon from './GarmentIcon'

interface Props {
  bag: BagLine[]
  dispatch: Dispatch<BagAction>
}

export default function BagPanel({ bag, dispatch }: Props) {
  const { lines, count, total, currency } = summarize(bag)

  return (
    <aside className="panel bag">
      <h2>
        Bolsa <span className="bag-count">({count})</span>
      </h2>

      {lines.length === 0 ? (
        <p className="panel-note">Aún no has agregado nada.</p>
      ) : (
        <>
          <ul>
            {lines.map(({ line, item }) => (
              <li key={line.key}>
                <div className="item-row">
                  <div className="thumb thumb--sm">
                    {item.image ? (
                      <img src={`${import.meta.env.BASE_URL}${item.image}`} alt={item.name} />
                    ) : (
                      <GarmentIcon shape={item.shape} color={colorHex(item, line.color)} size={44} />
                    )}
                  </div>
                  <div className="item-info">
                    <div className="item-head">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">{formatPrice(item.price * line.qty, item.currency)}</span>
                    </div>
                    <div className="bag-meta">
                      {line.size}
                      {line.color ? ` · ${line.color}` : ''}
                    </div>
                  </div>
                </div>
                <div className="qty">
                  <button type="button" aria-label="Quitar uno" onClick={() => dispatch({ type: 'dec', key: line.key })}>
                    −
                  </button>
                  <span>{line.qty}</span>
                  <button
                    type="button"
                    aria-label="Agregar uno"
                    disabled={line.qty >= MAX_QTY}
                    onClick={() => dispatch({ type: 'inc', key: line.key })}
                  >
                    +
                  </button>
                  <button type="button" className="link-btn" onClick={() => dispatch({ type: 'remove', key: line.key })}>
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="bag-total">
            <span>Total</span>
            <strong>{formatPrice(total, currency)}</strong>
          </div>
          <button type="button" className="link-btn" onClick={() => dispatch({ type: 'clear' })}>
            Vaciar bolsa
          </button>
        </>
      )}
    </aside>
  )
}
