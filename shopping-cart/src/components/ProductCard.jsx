import { useId, useState } from 'react'
import { formatPrice, readQuantity } from '../products.js'
import { QuantityControl } from './QuantityControl.jsx'

export function ProductCard({ product, addToCart }) {
  const titleId = useId()
  const [quantityInput, setQuantityInput] = useState('1')
  const quantity = readQuantity(quantityInput)

  function handleSubmit(event) {
    event.preventDefault()
    if (quantity !== null) addToCart(product, quantity)
  }

  return (
    <article className="product-card" aria-labelledby={titleId}>
      <div className="product-image">
        <img
          src={product.thumbnail}
          alt=""
          width="240"
          height="240"
          loading="lazy"
        />
      </div>
      <div className="product-details">
        <div className="product-heading">
          <h2 id={titleId}>{product.title}</h2>
          <p>{formatPrice(product.price)}</p>
        </div>
        <form className="product-actions" onSubmit={handleSubmit}>
          <QuantityControl
            name={product.title}
            value={quantityInput}
            onChange={setQuantityInput}
            onDecrease={() => setQuantityInput(String(quantity - 1))}
            onIncrease={() => setQuantityInput(String((quantity ?? 0) + 1))}
            decreaseDisabled={quantity === null || quantity === 1}
          />
          <button className="button" type="submit" disabled={quantity === null}>
            Add to cart
          </button>
        </form>
      </div>
    </article>
  )
}
