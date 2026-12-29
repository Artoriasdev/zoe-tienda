import type { BagLine } from '../bag/bagReducer'
import { createOrder, summarize, type Order } from '../bag/summary'
import { formatPrice } from '../catalog'

interface Props {
  bag: BagLine[]
  order: Order | null
  onPay: (order: Order) => void
  onCloseReceipt: () => void
}

export default function CheckoutPanel({ bag, order, onPay, onCloseReceipt }: Props) {
  if (order) {
    return (
      <aside className="panel">
        <h2>¡Gracias por tu compra!</h2>
        <p className="panel-note">Pedido {order.number}</p>
        <ul className="receipt">
          {order.lines.map((l, i) => (
            <li key={i}>
              <span>
                {l.qty}× {l.name} · {l.size}
                {l.color ? ` · ${l.color}` : ''}
              </span>
              <span>{formatPrice(l.subtotal, order.currency)}</span>
            </li>
          ))}
        </ul>
        <div className="bag-total">
          <span>Total pagado</span>
          <strong>{formatPrice(order.total, order.currency)}</strong>
        </div>
        <button type="button" className="add-btn" onClick={onCloseReceipt}>
          Cerrar recibo
        </button>
      </aside>
    )
  }

  const s = summarize(bag)
  return (
    <aside className="panel">
      <h2>Caja</h2>
      {s.lines.length === 0 ? (
        <p className="panel-note">Tu bolsa está vacía. Recorre la tienda y agrega algunas prendas.</p>
      ) : (
        <>
          <ul className="receipt">
            {s.lines.map(({ line, item }) => (
              <li key={line.key}>
                <span>
                  {line.qty}× {item.name} · {line.size}
                  {line.color ? ` · ${line.color}` : ''}
                </span>
                <span>{formatPrice(item.price * line.qty, item.currency)}</span>
              </li>
            ))}
          </ul>
          <div className="bag-total">
            <span>
              Total ({s.count} {s.count === 1 ? 'artículo' : 'artículos'})
            </span>
            <strong>{formatPrice(s.total, s.currency)}</strong>
          </div>
          <button
            type="button"
            className="add-btn"
            onClick={() => {
              const o = createOrder(bag)
              if (o) onPay(o)
            }}
          >
            Pagar
          </button>
          <p className="panel-note fine-print">Pago simulado: no se pide ni se procesa ningún dato real.</p>
        </>
      )}
    </aside>
  )
}
