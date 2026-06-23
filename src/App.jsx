// ❌ FRAGILE: everything in one component
// No empty state, no error state, no image fallback,
// no form validation, no safeLocalStorage, no cleanup

import { useState, useEffect } from 'react'
import { mockProducts } from './mockProducts'

export default function App() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites') || '[]')
    } catch {
      return []
    }
  })
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    // Simulating async load with setTimeout
    setTimeout(() => {
      // ❌ FRAGILE: no error handling if this throws
      setProducts(mockProducts)
      setIsLoading(false)
    }, 800)
  }, [])

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  function handleSubscribe(e) {
    e.preventDefault()
    if (!isValidEmail) return
    alert('Suscrito: ' + email)
    setEmail('')
  }

  function toggleFavorite(id) {
    const updated = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id]
    setFavorites(updated)
    try {
      localStorage.setItem('favorites', JSON.stringify(updated))
    } catch {
      console.error('Error al guardar favoritos')
    }
  }

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  // ❌ FRAGILE: shows blank screen while loading (no loading state shown)
  // ❌ FRAGILE: no empty state if filtered is empty

  return (
    <div className="app">
      <header className="app-header">
        <h1>🛒 Tienda</h1>
        <input
          type="text"
          placeholder="Buscar..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </header>

      <main>
        {/* ❌ FRAGILE: isLoading does nothing visible */}
        <div className="product-grid">
          {filtered.map(product => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                onError={e => { e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22%3E%3Crect fill=%22%23eee%22 width=%22300%22 height=%22200%22/%3E%3Ctext fill=%22%23999%22 font-family=%22sans-serif%22 font-size=%2216%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3ESin imagen%3C/text%3E%3C/svg%3E' }}
              />
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <button
                className={favorites.includes(product.id) ? 'btn-fav active' : 'btn-fav'}
                onClick={() => toggleFavorite(product.id)}
              >
                {favorites.includes(product.id) ? '★ Favorito' : '☆ Favorito'}
              </button>
            </div>
          ))}
        </div>

        <section className="subscribe-section">
          <h2>Suscríbete a ofertas</h2>
          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
            />
            <button type="submit" disabled={!isValidEmail}>Suscribirse</button>
          </form>
        </section>
      </main>
    </div>
  )
}
