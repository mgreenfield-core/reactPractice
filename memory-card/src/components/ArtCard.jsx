import { useState } from 'react'

export function ArtCard({ card, onPick, disabled }) {
  const [imageUnavailable, setImageUnavailable] = useState(false)

  return (
    <button
      className="art-card"
      type="button"
      onClick={() => onPick(card)}
      disabled={disabled}
      title={card.title}
    >
      <span className="art-image">
        {imageUnavailable ? (
          <span className="image-fallback" aria-hidden="true">Image unavailable</span>
        ) : (
          <img src={card.imageUrl} alt="" decoding="async" onError={() => setImageUnavailable(true)} />
        )}
      </span>
      <span className="art-details">
        <span className="art-title">{card.title}</span>
        <span className="art-artist">{card.artist}</span>
      </span>
    </button>
  )
}
