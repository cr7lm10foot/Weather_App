import { describeWeatherCode } from '../api/weatherApi'

const DAY_FORMAT = new Intl.DateTimeFormat(undefined, { weekday: 'short' })

export default function ForecastList({ data, unit }) {
  const { time, weather_code, temperature_2m_max, temperature_2m_min } = data.daily
  const unitSymbol = unit === 'celsius' ? '°' : '°'

  return (
    <section className="forecast-list" aria-label="5-day forecast">
      {time.map((date, i) => {
        const { label, icon } = describeWeatherCode(weather_code[i])
        return (
          <div className="forecast-day" key={date}>
            <span className="forecast-day-name">
              {i === 0 ? 'Today' : DAY_FORMAT.format(new Date(date))}
            </span>
            <span className="forecast-icon" title={label} aria-hidden="true">
              {icon}
            </span>
            <span className="forecast-temps">
              <span className="forecast-max">{Math.round(temperature_2m_max[i])}{unitSymbol}</span>
              <span className="forecast-min">{Math.round(temperature_2m_min[i])}{unitSymbol}</span>
            </span>
          </div>
        )
      })}
    </section>
  )
}
