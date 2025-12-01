import './header.css'

const navItems = ['Menu', 'Experience', 'Gifting', 'Support']

export function Header() {
  return (
    <header className="page-width quiet-header">
      <div className="brand">
        <div className="dot" />
        <div>
          <p className="eyebrow">Shiela  Mae Pizza Store</p>
          <h1>It's now open</h1>
          
        </div>
      </div>
      <nav>
        {navItems.map((item) => (
          <button key={item} type="button">
            {item}
          </button>
        ))}
      </nav>
      <div className="cta-group">
        <button type="button" className="ghost">
          Track order
        </button>
        <button type="button" className="solid">
          Reserve
        </button>
      </div>
    </header>
  )
}

