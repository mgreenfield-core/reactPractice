import { SushiItem } from './SushiItem.jsx'

export function SushiList({ sushi }) {
  if (!sushi) {
    return <p role="status">Loading...</p>
  }

  if (sushi.length === 0) {
    return <p>There is no sushi on the menu!</p>
  }

  return (
    <ul>
      {sushi.map(({ id, name, description }) => (
        <SushiItem key={id} name={name} description={description} />
      ))}
    </ul>
  )
}
