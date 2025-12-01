import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MenuGallery } from './components/MenuGallery'
import { PizzaCustomizer } from './components/PizzaCustomizer'
import { CartPanel } from './components/CartPanel'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <div className="page-width">
        <Hero />
      </div>
      <div className="page-width">
        <MenuGallery />
      </div>
      <div className="page-width builder-cart">
        <PizzaCustomizer />
        <CartPanel />
      </div>
      <footer className="footer">
        <p>© Shiela Mae Pizza </p>
        <p>Need support? shielamaequitoy@gmail.com</p>
      </footer>
    </div>
  )
}

export default App

