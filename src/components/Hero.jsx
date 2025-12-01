import { useEffect, useState } from 'react'
import Margherita from '../assets/Margherita.jpg'
import Detroit from '../assets/DETROIT.jpg'
import Canadian from '../assets/Canadian.jpg'
import './hero.css'

const heroSlides = [
  {
    title: 'Southbound deliveries',
    description: 'Partner riders reach Makati, Taguig, and Pasay within 40 minutes on average.',
    badge: 'Delivery',
    image: Canadian,
  },
  {
    title: 'Fresh dough windows',
    description: 'New batches prove at 15:00, 18:00, and 21:00 for guaranteed airy crusts.',
    badge: 'Kitchen',
    image: Margherita,
  },
  {
    title: 'Pick-up lounge',
    description: 'Claim pies from our Salcedo lane counter with complimentary brewed tea.',
    badge: 'Pick-up',
    image: Detroit,
  },
]

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(
      () => setActiveIndex((prev) => (prev + 1) % heroSlides.length),
      5000,
    )
    return () => clearInterval(timer)
  }, [])

  const activeSlide = heroSlides[activeIndex]

  return (
    <section className="hero-shell">
      <div className="hero-copy">
        <p className="eyebrow">pizza ordering</p>
        <h2>Comfort-first pies fired when you are ready.</h2>
        <p className="body">
          Choose a signature base, dial the size and crust, then send it to our kitchen. Delivery
          and collection windows are updated all evening, so you always know when to expect your pie.
        </p>
        <div className="hero-actions">
          
          <button type="button" className="secondary">
            Browse menu
          </button>
        </div>
      </div>
      <div className="hero-side">
        <div className="hero-metrics">
          <div>
            <p>Open today</p>
            <h3>11:00 — 23:30</h3>
          </div>
          <div>
            <p>Average dispatch</p>
            <h3>18 min</h3>
          </div>
          <div>
            <p>Neighbourhood rating</p>
            <h3>4.9 ★</h3>
          </div>
        </div>

        <div className="hero-carousel">
          <div className="promo-image">
            <img src={activeSlide.image} alt={activeSlide.title} />
          </div>
          <div className="promo-card">
            <span className="badge">{activeSlide.badge}</span>
            <h4>{activeSlide.title}</h4>
            <p>{activeSlide.description}</p>
          </div>
          <div className="carousel-controls" aria-label="Hero carousel controls">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.title}
                type={index === activeIndex ? 'button' : 'button'}
                className={index === activeIndex ? 'dot active' : 'dot'}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

