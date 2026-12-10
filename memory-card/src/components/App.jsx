import { useMemoryGame } from '../hooks/useMemoryGame.js'
import { ArtCard } from './ArtCard.jsx'
import { Scoreboard } from './Scoreboard.jsx'

export function App() {
  const game = useMemoryGame()
  const { cards, status } = game.deck

  return (
    <main className="gallery">
      <header className="game-header">
        <div>
          <h1>Gallery Recall</h1>
          <p>Pick each artwork once. The gallery reshuffles after every pick.</p>
        </div>
        <Scoreboard score={game.score} bestScore={game.bestScore} />
      </header>

      <section className="game-board" aria-label="Artwork cards" aria-busy={status === 'loading'}>
        {status === 'loading' && <p className="board-notice" role="status">Loading artworks…</p>}
        {status === 'error' && (
          <div className="board-notice">
            <p role="alert">The gallery couldn’t load. Try again to fetch the artworks.</p>
            <button className="round-button" type="button" onClick={game.retry}>Try again</button>
          </div>
        )}
        {status === 'ready' && (
          <>
            <div className="round-toolbar">
              <p role="status" className="round-status">{game.message}</p>
              <button className="round-button" type="button" onClick={game.startRound}>
                {game.won ? 'Play again' : 'New round'}
              </button>
            </div>
            <div className="art-grid">
              {cards.map((card) => (
                <ArtCard key={card.id} card={card} onPick={game.pickCard} disabled={game.won} />
              ))}
            </div>
          </>
        )}
      </section>

      <footer className="gallery-credit">
        Artworks from the <a href="https://www.metmuseum.org/art/collection">The Metropolitan Museum of Art</a>
      </footer>
    </main>
  )
}
