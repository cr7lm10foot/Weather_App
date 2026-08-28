import { describeWeatherCode } from '../api/weatherApi'

export default function WeatherCard({ location, data, unit, onToggleUnit }) {
  const current = data.current
  const { label, icon } = describeWeatherCode(current.weather_code)
  const unitSymbol = unit === 'celsius' ? '°C' : '°F'

  return (
    <section className="weather-card">
      <header>
        <div>
          <h2>{location.name}</h2>
          {location.country && <p className="location-meta">{location.country}</p>}
        </div>
        <button type="button" className="unit-toggle" onClick={onToggleUnit}>
          {unit === 'celsius' ? '°F' : '°C'}
        </button>
      </header>

      <div className="current-reading">
        <span className="current-icon" aria-hidden="true">
          {icon}
        </span>
        <span className="current-temp">
          {Math.round(current.temperature_2m)}
          {unitSymbol}
        </span>
      </div>
      <p className="current-label">{label}</p>

      <dl className="stat-grid">
        <div>
          <dt>Feels like</dt>
          <dd>
            {Math.round(current.apparent_temperature)}
            {unitSymbol}
          </dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{current.relative_humidity_2m}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(current.wind_speed_10m)} km/h</dd>
        </div>
        <div>
          <dt>Precipitation</dt>
          <dd>{current.precipitation} mm</dd>
        </div>
      </dl>
    </section>
  )
}
