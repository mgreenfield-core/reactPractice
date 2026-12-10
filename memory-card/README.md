# Gallery Recall

A React memory game based on [The Odin Project assignment](https://www.theodinproject.com/lessons/node-path-react-new-memory-card). Pick each of the eight artworks once to win. The cards shuffle after every pick, and choosing an artwork twice resets the current score. The best score is stored in your browser.

The game fetches public-domain artwork titles, artist names, and images from the [The Met Collection API](https://metmuseum.github.io/).

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run lint` to check the source and `npm run build` to create the static site in `dist/`.
