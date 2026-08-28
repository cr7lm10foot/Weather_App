import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import ForecastList from './components/ForecastList'
import { LoadingView, ErrorView, EmptyState, RecentSearches } from './components/StatusViews'
import { useWeather } from './hooks/useWeather'
import './App.css'

/** Groups WMO codes into a broad mood used to tint the page background. */
function moodFromCode(code) {
  if (code === undefined || code === null) return 'default'
  if (code === 0 || code === 1) return 'clear'
  if (code === 2 || code === 3) return 'cloudy'
  if ([45, 48].includes(code)) return 'fog'
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'rain'
  if ([71, 73, 75].includes(code)) return 'snow'
  if ([95, 96, 99].includes(code)) return 'storm'
  return 'default'
}

export default function App() {
  const { location, unit, data, status, error, recent, selectLocation, toggleUnit, retry } = useWeather()
  const mood = data ? moodFromCode(data.current.weather_code) : 'default'

  return (
    <div className="app-shell" data-mood={mood}>
      <div className="app-inner">
        <header className="app-header">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              ⛅
            </span>
            <div>
              <h1>Skyline</h1>
              <p>Live weather, straight from the API</p>
            </div>
          </div>
          <SearchBar onSelect={selectLocation} />
          <RecentSearches items={recent} onSelect={selectLocation} />
        </header>

        <main className="app-main">
          {status === 'idle' && <EmptyState />}
          {status === 'loading' && <LoadingView />}
          {status === 'error' && <ErrorView message={error} onRetry={retry} />}
          {status === 'success' && data && (
            <>
              <WeatherCard location={location} data={data} unit={unit} onToggleUnit={toggleUnit} />
              <ForecastList data={data} unit={unit} />
            </>
          )}
        </main>

        <footer className="app-footer">
          Weather data by{' '}
          <a href="https://open-meteo.com" target="_blank" rel="noreferrer">
            Open-Meteo
          </a>
        </footer>
      </div>
    </div>
  )
}
