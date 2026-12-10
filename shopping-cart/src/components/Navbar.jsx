import { Link, NavLink } from 'react-router'

export function Navbar({ itemCount }) {
  const cartLabel =
    itemCount === 1 ? 'Cart (1 item)' : 'Cart (' + itemCount + ' items)'

  return (
    <header className="site-header">
      <div className="site-width nav-layout">
        <Link className="wordmark" to="/" aria-label="Mise Kitchen Goods home">
          Mise<span>.</span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink
            className="cart-link"
            to="/cart"
            aria-label={itemCount > 0 ? cartLabel : undefined}
          >
            Cart
            {itemCount > 0 && (
              <span className="cart-count" aria-hidden="true">
                {itemCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
