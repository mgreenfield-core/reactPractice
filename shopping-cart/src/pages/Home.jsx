import { Link } from 'react-router'
import heroPhoto from '../assets/kitchen-hero.jpg'

export function Home() {
  return (
    <section className="home-hero">
      <div className="hero-copy">
        <p className="hero-category">Mise Kitchen Goods</p>
        <h1>
          Good tools.
          <br />
          Good food.
        </h1>
        <p className="hero-description">
          Everyday kitchen essentials, from the first chop to the last stir.
        </p>
        <Link className="button button-light" to="/shop">
          Shop kitchen goods
        </Link>
      </div>
      <img
        className="hero-photo"
        src={heroPhoto}
        alt="A stoneware bowl of lemons beside a wooden cutting board and folded linen"
      />
    </section>
  )
}
