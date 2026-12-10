import { useState } from 'react'
import { Link, Route, Routes } from 'react-router'
import { Navbar } from './components/Navbar.jsx'
import { Cart } from './pages/Cart.jsx'
import { Home } from './pages/Home.jsx'
import { Shop } from './pages/Shop.jsx'

export function App() {
  const [items, setItems] = useState([])
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)

  function addToCart(product, quantity) {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (!existing) return [...current, { ...product, quantity }]

      return current.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      )
    })
  }

  function updateQuantity(id, quantity) {
    setItems((current) => {
      if (quantity === 0) return current.filter((item) => item.id !== id)

      return current.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      )
    })
  }

  return (
    <>
      <Navbar itemCount={itemCount} />
      <main className="site-width">
        <Routes>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop addToCart={addToCart} />} />
          <Route
            path="cart"
            element={
              <Cart
                items={items}
                itemCount={itemCount}
                updateQuantity={updateQuantity}
              />
            }
          />
          <Route
            path="*"
            element={
              <section className="page-heading">
                <h1>Page not found</h1>
                <Link to="/">Back to home</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <footer className="site-footer site-width">
        <span>Mise Kitchen Goods</span>
        <span>
          Demo catalog from{' '}
          <a href="https://dummyjson.com/docs/products">DummyJSON</a>
        </span>
      </footer>
    </>
  )
}
