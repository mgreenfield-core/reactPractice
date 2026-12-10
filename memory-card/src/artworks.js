const artworkIds = [436535, 436121, 45434, 437881, 12127, 436947, 437329, 436524]
const objectUrl = 'https://collectionapi.metmuseum.org/public/collection/v1/objects/'

async function fetchArtwork(id, signal) {
  const response = await fetch(objectUrl + id, { signal })
  if (!response.ok) throw new Error('Could not load artwork')

  const artwork = await response.json()
  if (!artwork.isPublicDomain || !artwork.primaryImageSmall) {
    throw new Error('Open Access artwork image unavailable')
  }

  return {
    id: artwork.objectID,
    title: artwork.title,
    artist: artwork.artistDisplayName,
    imageUrl: artwork.primaryImageSmall,
  }
}

export function fetchArtworks(signal) {
  return Promise.all(artworkIds.map((id) => fetchArtwork(id, signal)))
}
