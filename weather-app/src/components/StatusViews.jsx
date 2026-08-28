export function LoadingView() {
  return (
    <div className="status-view" role="status" aria-live="polite">
      <div className="spinner" />
      <p>Fetching live conditions…</p>
    </div>
  )
}

export function ErrorView({ message, onRetry }) {
  return (
    <div className="status-view error" role="alert">
      <p>{message}</p>
      <button type="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}

export function EmptyState() {
  return (
    <div className="status-view empty">
      <p className="empty-title">Search a city to see live weather</p>
      <p className="empty-subtitle">Data refreshes on demand from Open-Meteo — no API key required.</p>
    </div>
  )
}

export function RecentSearches({ items, onSelect }) {
  if (!items.length) return null
  return (
    <div className="recent-searches">
      <span className="recent-label">Recent</span>
      {items.map((loc) => (
        <button type="button" key={loc.id} onClick={() => onSelect(loc)}>
          {loc.name}
        </button>
      ))}
    </div>
  )
}
