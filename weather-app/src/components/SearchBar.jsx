import { useState } from 'react'
import { useLocationSearch } from '../hooks/useWeather'

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const { results, searching } = useLocationSearch(query)

  function handlePick(loc) {
    onSelect(loc)
    setQuery(`${loc.name}, ${loc.country ?? ''}`.replace(/,\s*$/, ''))
    setOpen(false)
  }

  function useMyLocation() {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      const loc = {
        id: `${coords.latitude},${coords.longitude}`,
        name: 'Current location',
        country: '',
        latitude: coords.latitude,
        longitude: coords.longitude,
      }
      handlePick(loc)
    })
  }

  return (
    <div className="search-bar">
      <div className="search-input-row">
        <input
          type="text"
          value={query}
          placeholder="Search a city…"
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          aria-label="Search for a city"
        />
        <button type="button" className="geo-button" onClick={useMyLocation} title="Use my location">
          📍
        </button>
      </div>

      {open && query.trim().length >= 2 && (
        <ul className="search-results">
          {searching && <li className="search-hint">Searching…</li>}
          {!searching && results.length === 0 && <li className="search-hint">No matches found</li>}
          {results.map((loc) => (
            <li key={loc.id}>
              <button type="button" onClick={() => handlePick(loc)}>
                <span>{loc.name}</span>
                <span className="search-result-meta">
                  {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
