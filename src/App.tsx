import { useEffect, useState } from 'react'
import './App.css'

type Place = {
  id: string
  name: string
  type: 'restaurant' | 'cafe' | 'shop'
  veganStatus: 'fully_vegan'
  city: string
  countryCode: string
}

type PlacesResponse = {
  data: Place[]
}

function App() {
  const [places, setPlaces] = useState<Place[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadPlaces() {
      try {
        const response = await fetch('/api/v1/places')

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const result: PlacesResponse = await response.json()
        setPlaces(result.data)
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'An unknown error occurred'

        setError(message)
      } finally {
        setIsLoading(false)
      }
    }

    void loadPlaces()
  }, [])

  return (
    <main>
      <header>
        <p>Open data for vegan places worldwide</p>
        <h1>VeganData</h1>
      </header>

      <section>
        <h2>Places</h2>

        {isLoading && <p>Loading places…</p>}

        {error && (
          <p role="alert">
            Could not load places: {error}
          </p>
        )}

        {!isLoading && !error && places.length === 0 && (
          <p>No places found.</p>
        )}

        <div className="places">
          {places.map((place) => (
            <article className="place-card" key={place.id}>
              <h3>{place.name}</h3>

              <p>
                {place.type} in {place.city}, {place.countryCode}
              </p>

              <p>Fully vegan</p>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>Demo data — not verified.</p>
      </footer>
    </main>
  )
}

export default App