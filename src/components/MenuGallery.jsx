import { useDispatch, useSelector } from 'react-redux'
import { pizzas } from '../data/pizzas'
import { selectPizza } from '../store/builderSlice'
import { formatCurrency } from '../utils/currency'
import './menu-gallery.css'

export function MenuGallery() {
  const dispatch = useDispatch()
  const selectedPizzaId = useSelector((state) => state.builder.selectedPizzaId)

  return (
    <section className="menu-shell">
      <div className="menu-headline">
        <p>signature menu</p>
        <h3>Choose a base to start</h3>
      </div>
      <div className="menu-grid">
        {pizzas.map((pizza) => (
          <article
            key={pizza.id}
            className={`pizza-card ${pizza.id === selectedPizzaId ? 'active' : ''}`}
            onClick={() => dispatch(selectPizza(pizza.id))}
          >
            <img src={pizza.image} alt={pizza.name} loading="lazy" />
            <div className="card-body">
              <div className="card-top">
                <div>
                  <h4>{pizza.name}</h4>
                  <p>{pizza.description}</p>
                </div>
                <span>{formatCurrency(pizza.basePrice)}</span>
              </div>
              <div className="card-tags">
                {pizza.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
                
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
