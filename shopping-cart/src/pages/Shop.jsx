import { useEffect, useState } from 'react'
import { ProductCard } from '../components/ProductCard.jsx'
import { fetchProducts } from '../products.js'

export function Shop({ addToCart }) {
  const [catalog, setCatalog] = useState({ status: 'loading', products: [] })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchProducts(controller.signal)
      .then((products) => {
        if (!controller.signal.aborted)
          setCatalog({ status: 'ready', products })
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setCatalog({ status: 'error', products: [] })
      })

    return () => controller.abort()
  }, [attempt])

  function retry() {
    setCatalog({ status: 'loading', products: [] })
    setAttempt((current) => current + 1)
  }

  return (
    <section className="store-page">
      <header className="page-heading">
        <h1>Kitchen goods</h1>
        <p>Tools and essentials for everyday cooking.</p>
      </header>

      {catalog.status === 'loading' && (
        <p className="notice" role="status">
          Loading kitchen goods…
        </p>
      )}
      {catalog.status === 'error' && (
        <div className="notice">
          <p role="alert">We couldn’t load the shop.</p>
          <button className="button" type="button" onClick={retry}>
            Try again
          </button>
        </div>
      )}
      {catalog.status === 'ready' &&
        (catalog.products.length ? (
          <div className="product-grid">
            {catalog.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>
        ) : (
          <p className="notice">No products are available right now.</p>
        ))}
    </section>
  )
}
