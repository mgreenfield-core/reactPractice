import { useEffect, useState } from 'react'
import { fetchArtworks } from '../artworks.js'

const bestScoreKey = 'gallery-recall-best-score'
const startMessage = 'Choose an artwork to start the round.'

function readBestScore() {
  try {
    const value = Number(localStorage.getItem(bestScoreKey))
    return Number.isSafeInteger(value) && value > 0 ? value : 0
  } catch {
    return 0
  }
}

function shuffle(cards) {
  const shuffled = [...cards]
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]]
  }
  if (shuffled.length > 1 && shuffled.every((card, index) => card === cards[index])) {
    ;[shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]]
  }
  return shuffled
}

export function useMemoryGame() {
  const [deck, setDeck] = useState({ cards: [], status: 'loading' })
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [round, setRound] = useState(() => ({
    picked: new Set(),
    bestScore: readBestScore(),
    message: startMessage,
  }))
  const score = round.picked.size
  const won = deck.status === 'ready' && score === deck.cards.length

  useEffect(() => {
    const controller = new AbortController()

    fetchArtworks(controller.signal)
      .then((cards) => {
        if (!controller.signal.aborted) {
          setDeck({ cards: shuffle(cards), status: 'ready' })
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setDeck({ cards: [], status: 'error' })
        }
      })

    return () => controller.abort()
  }, [loadAttempt])

  useEffect(() => {
    try {
      localStorage.setItem(bestScoreKey, String(round.bestScore))
    } catch {
      // Scores still work for this session when storage is unavailable.
    }
  }, [round.bestScore])

  function pickCard(card) {
    if (won) return

    setDeck({ ...deck, cards: shuffle(deck.cards) })
    setRound((current) => {
      if (current.picked.has(card.id)) {
        return { ...current, picked: new Set(), message: 'You picked that artwork twice. Score reset.' }
      }

      const picked = new Set(current.picked).add(card.id)
      return {
        picked,
        bestScore: Math.max(current.bestScore, picked.size),
        message: picked.size === deck.cards.length
          ? 'Gallery complete! You picked every artwork once.'
          : 'Keep going. Choose an artwork you haven’t picked yet.',
      }
    })
  }

  function startRound() {
    setDeck({ ...deck, cards: shuffle(deck.cards) })
    setRound((current) => ({ ...current, picked: new Set(), message: startMessage }))
  }

  function retry() {
    setDeck({ cards: [], status: 'loading' })
    setLoadAttempt((attempt) => attempt + 1)
  }

  return { deck, score, bestScore: round.bestScore, won, message: round.message, pickCard, startRound, retry }
}
