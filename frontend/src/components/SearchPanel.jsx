import { LocateFixed, Search } from "lucide-react";

const examples = ["Try Cairo, Egypt", "New York 10001", "40.7128,-74.0060"];

export function SearchPanel({
  location,
  setLocation,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onSearch,
  onUseCurrentLocation,
  loading,
  locating,
  error
}) {
  return (
    <section className="search-panel">
      <div>
        <h1>Search real weather conditions</h1>
        <p>Use a city, town, country, zip code, postal code, landmark, or GPS coordinates.</p>
      </div>

      <form onSubmit={onSearch} className="search-form">
        <label htmlFor="location">Location</label>
        <input
          id="location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder={examples.join(" | ")}
          disabled={loading}
        />

        <div className="examples" aria-label="Search examples">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => setLocation(example.replace("Try ", ""))}
            >
              {example}
            </button>
          ))}
        </div>

        <div className="date-grid">
          <label>
            Start date
            <input
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
            />
          </label>
          <label>
            End date
            <input
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </label>
        </div>

        {error ? <p className="message error">{error}</p> : null}
        {loading ? <p className="message info">Fetching weather information...</p> : null}

        <div className="button-row">
          <button type="submit" className="primary-button" disabled={loading}>
            <Search size={18} aria-hidden="true" />
            Search
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={onUseCurrentLocation}
            disabled={loading || locating}
          >
            <LocateFixed size={18} aria-hidden="true" />
            {locating ? "Locating..." : "Use My Current Location"}
          </button>
        </div>
      </form>
    </section>
  );
}
