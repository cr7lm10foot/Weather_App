/**
 * API integration layer.
 *
 * Uses Open-Meteo (https://open-meteo.com) — a free weather API that
 * requires NO API key, which makes it ideal for learning API integration
 * without worrying about secrets management or key exposure in a
 * client-side app.
 *
 * Two endpoints are used:
 *  1. Geocoding API — turns a city name into latitude/longitude.
 *  2. Forecast API   — turns latitude/longitude into current + daily weather.
 */

const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

/** WMO weather interpretation codes -> human label + emoji icon. */
export const WEATHER_CODES = {
  0: { label: 'Clear sky', icon: '☀️' },
  1: { label: 'Mainly clear', icon: '🌤️' },
  2: { label: 'Partly cloudy', icon: '⛅' },
  3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Fog', icon: '🌫️' },
  48: { label: 'Depositing rime fog', icon: '🌫️' },
  51: { label: 'Light drizzle', icon: '🌦️' },
  53: { label: 'Moderate drizzle', icon: '🌦️' },
  55: { label: 'Dense drizzle', icon: '🌧️' },
  61: { label: 'Slight rain', icon: '🌦️' },
  63: { label: 'Moderate rain', icon: '🌧️' },
  65: { label: 'Heavy rain', icon: '🌧️' },
  71: { label: 'Slight snow', icon: '🌨️' },
  73: { label: 'Moderate snow', icon: '🌨️' },
  75: { label: 'Heavy snow', icon: '❄️' },
  80: { label: 'Slight rain showers', icon: '🌦️' },
  81: { label: 'Moderate rain showers', icon: '🌧️' },
  82: { label: 'Violent rain showers', icon: '⛈️' },
  95: { label: 'Thunderstorm', icon: '⛈️' },
  96: { label: 'Thunderstorm with hail', icon: '⛈️' },
  99: { label: 'Severe thunderstorm with hail', icon: '⛈️' },
}

export function describeWeatherCode(code) {
  return WEATHER_CODES[code] ?? { label: 'Unknown', icon: '❔' }
}

/** Custom error class so the UI can distinguish API errors from network errors. */
export class WeatherApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'WeatherApiError'
    this.status = status
  }
}

/**
 * Look up a place name and return matching locations.
 * @param {string} query - city / place name typed by the user
 * @param {AbortSignal} [signal] - lets the caller cancel a stale request
 */
export async function searchLocations(query, signal) {
  const url = `${GEOCODE_URL}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new WeatherApiError(`Location search failed (${response.status})`, response.status)
  }

  const data = await response.json()
  return data.results ?? []
}

/**
 * Fetch current + daily forecast for a given coordinate pair.
 * @param {{ latitude: number, longitude: number, unit: 'celsius' | 'fahrenheit' }} params
 * @param {AbortSignal} [signal]
 */
export async function fetchWeather({ latitude, longitude, unit = 'celsius' }, signal) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
    ].join(','),
    daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min'].join(','),
    temperature_unit: unit,
    wind_speed_unit: 'kmh',
    timezone: 'auto',
    forecast_days: 5,
  })

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`, { signal })

  if (!response.ok) {
    throw new WeatherApiError(`Weather request failed (${response.status})`, response.status)
  }

  return response.json()
}
