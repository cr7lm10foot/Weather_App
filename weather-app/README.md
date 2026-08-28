# Skyline — React + Weather API Integration

A small React app built to demonstrate real-world API integration: fetching
live data, handling loading/error states, and rendering it in a UI that
reacts to what comes back. It uses the free **[Open-Meteo](https://open-meteo.com)**
API, which needs **no API key**, so you can clone this and run it immediately.

## Features

- 🔍 **City search with debounced autocomplete** — hits the geocoding API only
  after you stop typing, and cancels stale requests.
- 📍 **"Use my location"** via the browser Geolocation API.
- 🌡️ **Current conditions**: temperature, feels-like, humidity, wind, precipitation.
- 📅 **5-day forecast**.
- 🔁 **°C / °F toggle** that re-fetches in the selected unit.
- 🕘 **Recent searches**, cached in `localStorage`.
- 🎨 A background that subtly shifts tone based on the fetched weather
  condition — the UI itself reflects the live data.
- 🧯 Proper **loading, error (with retry), and empty states**.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  api/
    weatherApi.js       # fetch calls to Open-Meteo (geocoding + forecast)
  hooks/
    useWeather.js        # data-fetching logic: loading/error state,
                          # AbortController cancellation, recent-search cache,
                          # debounced search hook
  components/
    SearchBar.jsx         # autocomplete input + geolocation button
    WeatherCard.jsx        # current conditions
    ForecastList.jsx       # 5-day outlook
    StatusViews.jsx        # loading / error / empty / recent-searches views
  App.jsx                 # wires everything together
  App.css / index.css      # styling + design tokens
```

## API integration techniques covered

This project was built as a step-by-step exploration of API integration in
React, and touches on the following:

1. **Basic `fetch` in `useEffect`** — see `fetchWeather` / `searchLocations`
   in `src/api/weatherApi.js`.
2. **Separating API logic from components** — all network calls live in
   `src/api`, not inside components, so they're reusable and easy to test.
3. **Custom hooks** (`src/hooks/useWeather.js`) — `useWeather` centralizes
   loading/error/data state so `App.jsx` stays purely presentational.
4. **Debouncing** — `useLocationSearch` waits 350ms after the user stops
   typing before calling the geocoding API, avoiding a request per keystroke.
5. **Request cancellation** — every fetch uses an `AbortController` so that
   if the user searches again (or toggles units) before the previous request
   resolves, the stale response is discarded instead of overwriting newer data.
6. **Error handling** — a custom `WeatherApiError` class distinguishes API
   errors (bad status codes) from network failures, and the UI surfaces a
   retry action instead of failing silently.
7. **Derived UI state from API data** — the page's background gradient is
   computed from the fetched weather code (`moodFromCode` in `App.jsx`),
   showing how fetched data can drive more than just text on the page.
8. **Client-side caching** — recent searches are persisted to `localStorage`
   so they survive a page refresh.
9. **Browser APIs alongside a network API** — the Geolocation API supplies
   coordinates that feed straight into the same weather-fetching pipeline.

## Swapping in a different weather API

Open-Meteo was chosen so this project runs with zero configuration. If your
assignment asks you to use a key-based API instead (e.g. OpenWeatherMap):

1. Create a `.env` file (already gitignored) with `VITE_WEATHER_API_KEY=your_key`.
2. Read it in `src/api/weatherApi.js` via `import.meta.env.VITE_WEATHER_API_KEY`.
3. **Never commit real API keys** — `.env` is excluded from version control
   for exactly this reason.

## Deploying / uploading to GitHub

```bash
git init
git add .
git commit -m "Initial commit: React weather app"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

`node_modules` and `dist` are already excluded via `.gitignore`.

## License

MIT — free to use for learning and coursework.
