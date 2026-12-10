export function Scoreboard({ score, bestScore }) {
  return (
    <dl className="scoreboard" aria-label="Scoreboard">
      <div>
        <dt>Current score</dt>
        <dd>{score}</dd>
      </div>
      <div>
        <dt>Best score</dt>
        <dd>{bestScore}</dd>
      </div>
    </dl>
  )
}
