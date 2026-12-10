# Mise Kitchen Goods

A mock shopping cart for [The Odin Project](https://www.theodinproject.com/lessons/node-path-react-new-shopping-cart). The shop fetches sample kitchenware from the [DummyJSON Products API](https://dummyjson.com/docs/products).

## Run locally

```sh
npm ci
npm run dev
```

Run `npm test` for the React Testing Library suite, `npm run lint` for lint checks, and `npm run build` for a production build.

## Project structure

- `src/pages/` contains Home, Shop, and Cart, which share the navigation in `src/components/`.
- `src/App.jsx` owns cart state and passes data and update handlers to the pages. Counts and totals are calculated from the cart contents. The cart resets on a page reload.
- `src/components/` holds the navbar, product cards, cart rows, and shared quantity controls.
- `src/products.js` loads and formats the catalog. The Shop page handles loading, empty, and error states.
- `src/styles/` contains the shared storefront CSS. `src/test/` contains integration tests with simulated API responses.

## Homepage image

`src/assets/kitchen-hero.jpg` was generated with built-in ImageGen and exported as JPEG for the site.

> Use case: photorealistic-natural. Asset type: landscape homepage hero photo for a kitchenware shop. Create a refined editorial still life on a pale warm limestone countertop: an off-white glazed stoneware bowl holding a few lemons, a folded cream linen napkin, a weathered wood cutting board and a dark olive cooking utensil. A single leafy sprig lies beside the bowl. Gentle afternoon sunlight enters from the upper left and casts long, natural window shadows on a warm plaster kitchen wall. The composition is comfortably framed from a slightly elevated three-quarter angle, with the arrangement concentrated near the center and lower center and breathing room around its edges for responsive crops. Rich real textures, warm whites, muted olive, natural wood, and lemon yellow. High-end independent homewares catalog photography. Landscape 3:2. No people, packaging, logos, lettering, or watermark.
