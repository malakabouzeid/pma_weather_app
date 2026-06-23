function formatTime(timestamp) {
  if (!timestamp) return "Not available";
  return new Date(timestamp * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

export function WeatherCard({ data }) {
  if (!data) {
    return null;
  }

  const weather = data.weather;

  return (
    <section className="weather-card">
      <div>
        <p className="eyebrow">Current weather</p>
        <h2>
          {data.resolvedLocation}
          {data.country ? `, ${data.country}` : ""}
        </h2>
        <p className="description">{weather.description}</p>
      </div>
      <div className="weather-main">
        {weather.iconUrl ? <img src={weather.iconUrl} alt={weather.condition} /> : null}
        <strong>{Math.round(weather.temperature)}&deg;C</strong>
        <span>Feels like {Math.round(weather.feelsLike)}&deg;C</span>
      </div>
      <dl className="weather-details">
        <div>
          <dt>Condition</dt>
          <dd>{weather.condition}</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{weather.windSpeed} m/s</dd>
        </div>
        <div>
          <dt>Pressure</dt>
          <dd>{weather.pressure} hPa</dd>
        </div>
        <div>
          <dt>Visibility</dt>
          <dd>{weather.visibility ? `${weather.visibility / 1000} km` : "Not available"}</dd>
        </div>
        <div>
          <dt>Sunrise</dt>
          <dd>{formatTime(weather.sunrise)}</dd>
        </div>
        <div>
          <dt>Sunset</dt>
          <dd>{formatTime(weather.sunset)}</dd>
        </div>
      </dl>
    </section>
  );
}
