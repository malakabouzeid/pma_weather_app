export function ForecastGrid({ forecast }) {
  if (!forecast?.length) {
    return null;
  }

  return (
    <section className="section-block">
      <h2>5-day forecast</h2>
      <div className="forecast-grid">
        {forecast.map((day) => (
          <article key={day.date} className="forecast-card">
            <time>{new Date(day.date).toLocaleDateString()}</time>
            {day.iconUrl ? <img src={day.iconUrl} alt={day.condition} /> : null}
            <strong>{day.condition}</strong>
            <span>
              {Math.round(day.minTemperature)}&deg;C / {Math.round(day.maxTemperature)}&deg;C
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
