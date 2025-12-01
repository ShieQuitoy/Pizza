import { useDispatch, useSelector } from 'react-redux'
import {
  selectDocket,
  selectCartTotals,
  removeItem,
  updateQuantity,
  clearCart,
} from '../store/cartSlice'
import { extraToppings } from '../data/pizzas'
import { formatCurrency } from '../utils/currency'
import './cart.css'

export function CartPanel() {
  const dispatch = useDispatch()
  const extrasMap = Object.fromEntries(extraToppings.map((extra) => [extra.id, extra.name]))
  const items = useSelector(selectDocket)
  const totals = useSelector(selectCartTotals)

  const handleCheckout = () => {
    if (!items.length) return
    const message = `Order placed for ${items.length} item(s). Estimated total: ${formatCurrency(
      totals.total,
    )}.`
    window.alert(message)
    dispatch(clearCart())
  }

  if (!items.length) {
    return (
      <section className="cart-shell empty">
        <p>Your cart is ready for a new order.</p>
      </section>
    )
  }

  return (
    <section className="cart-shell">
      <header>
        <p className="eyebrow">your order</p>
        <button type="button" className="ghost" onClick={() => dispatch(clearCart())}>
          Clear all
        </button>
      </header>

      <div className="cart-lines">
        {items.map((item) => (
          <article key={item.id}>
            <div>
              <h4>{item.pizza?.name}</h4>
              <p>
                {item.size} • {item.crust}
              </p>
              {item.extras.length > 0 && (
                <small>
                  Extras: {item.extras.map((id) => extrasMap[id] ?? id).join(', ')}
                </small>
              )}
              {item.note && <small>Note: {item.note}</small>}
            </div>
            <div className="line-controls">
              <div className="quantity-chip">
                <button
                  type="button"
                  onClick={() =>
                    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                  }
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                  }
                >
                  +
                </button>
              </div>
              <strong>{formatCurrency(item.unitPrice * item.quantity)}</strong>
              <button type="button" className="ghost" onClick={() => dispatch(removeItem(item.id))}>
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      <footer>
        <div>
          <p>Subtotal</p>
          <strong>{formatCurrency(totals.subtotal)}</strong>
        </div>
        <div>
          <p>Fees</p>
          <strong>{formatCurrency(totals.fees)}</strong>
        </div>
        <div className="total-line">
          <p>Total</p>
          <h3>{formatCurrency(totals.total)}</h3>
        </div>
        <button type="button" onClick={handleCheckout}>
          Checkout
        </button>
      </footer>
    </section>
  )
}

