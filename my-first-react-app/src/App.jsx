import { SushiList } from './SushiList.jsx'

export function App() {
  const sushi = [
    { id: 'salmon-nigiri', name: 'Salmon Nigiri', description: 'Salmon over seasoned rice' },
    { id: 'tuna-maki', name: 'Tuna Maki', description: 'Tuna and rice rolled in nori' },
    { id: 'cucumber-roll', name: 'Cucumber Roll', description: 'Cucumber and rice rolled in nori' },
  ]

  return (
    <main>
      <h1><span aria-hidden="true">🍣</span> Sushi Menu</h1>
      <SushiList sushi={sushi} />
    </main>
  )
}
