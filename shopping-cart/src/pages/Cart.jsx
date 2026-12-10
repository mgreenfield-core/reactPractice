import { Link } from 'react-router'
import { CartItem } from '../components/CartItem.jsx'
import { formatPrice } from '../products.js'

export function Cart({ items, itemCount, updateQuantity }) {
  const subtotal = items.reduce(
    (cents, item) => cents + Math.round(item.price * 100) * item.quantity,
    0,
  )

  return (
    <section className="store-page">
      <header className="page-heading">
        <h1>Your cart</h1>
      </header>
      {items.length === 0 ? (
        <div className="notice empty-cart">
          <p>Your cart is empty.</p>
          <Link className="button" to="/shop">
            Browse kitchen goods
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-items" aria-label="Cart items">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                updateQuantity={updateQuantity}
              />
            ))}
          </ul>
          <aside className="cart-summary" aria-labelledby="summary-heading">
            <h2 id="summary-heading">Order summary</h2>
            <dl>
              <div>
                <dt>Items</dt>
                <dd>{itemCount}</dd>
              </div>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal / 100)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </section>
  )
}
