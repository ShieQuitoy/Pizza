import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { pizzas, sizeAdjustments, crustUpsell, extraToppings } from '../data/pizzas'
import {
  resetBuilder,
  selectPizza,
  setCrust,
  setNote,
  setSize,
  toggleExtra,
} from '../store/builderSlice'
import { addItem } from '../store/cartSlice'
import { formatCurrency } from '../utils/currency'
import './customizer.css'

const sizeOptions = [
  { id: 'small', label: 'Small 10”', copy: 'light meal' },
  { id: 'medium', label: 'Medium 12”', copy: 'sharing' },
  { id: 'large', label: 'Large 16”', copy: 'family' },
]

const crustOptions = [
  { id: 'classic', label: 'Classic bake' },
  { id: 'sourdough', label: 'Sourdough lift' },
  { id: 'charcoal', label: 'Charcoal sesame' },
]

export function PizzaCustomizer() {
  const dispatch = useDispatch()
  const builder = useSelector((state) => state.builder)
  const pizza = pizzas.find((item) => item.id === builder.selectedPizzaId) ?? pizzas[0]

  const priceValue = useMemo(() => {
    if (!pizza) return 0
    const base =
      pizza.basePrice +
      (sizeAdjustments[builder.size] ?? 0) +
      (crustUpsell[builder.crust] ?? 0)
    const extraSum = builder.extras.reduce((sum, id) => {
      const extra = extraToppings.find((item) => item.id === id)
      return sum + (extra?.price ?? 0)
    }, 0)
    return base + extraSum
  }, [pizza, builder])

  const handleAdd = () => {
    if (!pizza) return
    dispatch(
      addItem({
        pizzaId: pizza.id,
        size: builder.size,
        crust: builder.crust,
        extras: builder.extras,
        quantity: 1,
        note: builder.note,
      }),
    )
    dispatch(resetBuilder())
    dispatch(selectPizza(pizza.id))
  }

  return (
    <section className="customizer-shell">
      <div className="customizer-hero">
        <img src={pizza.image} alt={pizza.name} />
        <div>
          <p className="eyebrow">current selection</p>
          <h3>{pizza.name}</h3>
          <p>{pizza.description}</p>
        </div>
      </div>

      <div className="option-grid">
        <div>
          <p className="eyebrow">size</p>
          <div className="pill-group">
            {sizeOptions.map((option) => {
              const adjustment = sizeAdjustments[option.id] ?? 0
              return (
                <button
                  key={option.id}
                  type="button"
                  className={builder.size === option.id ? 'active' : ''}
                  onClick={() => dispatch(setSize(option.id))}
                >
                  <strong>{option.label}</strong>
                  <span>{option.copy}</span>
                  <small>
                    {adjustment >= 0 ? '+' : '-'} {formatCurrency(Math.abs(adjustment))}
                  </small>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="eyebrow">crust</p>
          <div className="pill-group">
            {crustOptions.map((option) => {
              const adjustment = crustUpsell[option.id] ?? 0
              return (
                <button
                  key={option.id}
                  type="button"
                  className={builder.crust === option.id ? 'active' : ''}
                  onClick={() => dispatch(setCrust(option.id))}
                >
                  <strong>{option.label}</strong>
                  <small>+ {formatCurrency(adjustment)}</small>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="extras-panel">
        <div className="extras-header">
          <p className="eyebrow">add-ons</p>
          <p>Layer extra crunch, heat, or finishings.</p>
        </div>
        <div className="extras-grid">
          {extraToppings.map((extra) => (
            <label key={extra.id} className={builder.extras.includes(extra.id) ? 'active' : ''}>
              <input
                type="checkbox"
                checked={builder.extras.includes(extra.id)}
                onChange={() => dispatch(toggleExtra(extra.id))}
              />
              <span>{extra.name}</span>
              <strong>+ {formatCurrency(extra.price)}</strong>
            </label>
          ))}
        </div>
      </div>

      <div className="note-line">
        <label htmlFor="note">Delivery note</label>
        <input
          id="note"
          type="text"
          placeholder="Add handoff details"
          value={builder.note}
          onChange={(event) => dispatch(setNote(event.target.value))}
        />
      </div>

      <div className="cta-row">
        <div>
          <p>Estimated total</p>
          <h3>{formatCurrency(priceValue)}</h3>
        </div>
        <button type="button" onClick={handleAdd}>
          Add to cart
        </button>
      </div>
    </section>
  )
}

