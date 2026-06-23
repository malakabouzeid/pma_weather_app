import { useEffect, useState } from "react";
import { ForecastGrid } from "../components/ForecastGrid.jsx";
import { HistoryTable } from "../components/HistoryTable.jsx";
import { MapView } from "../components/MapView.jsx";
import { SearchPanel } from "../components/SearchPanel.jsx";
import { VideoList } from "../components/VideoList.jsx";
import { WeatherCard } from "../components/WeatherCard.jsx";
import { useGeolocation } from "../hooks/useGeolocation.js";
import {
  deleteRecord,
  fetchHistory,
  fetchWeather,
  saveWeather,
  updateRecord
} from "../services/api.js";
import { validateDateRange, validateLocationInput } from "../utils/validation.js";

export function Dashboard() {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const { getCurrentPosition, isLocating } = useGeolocation();

  async function loadHistory() {
    try {
      const records = await fetchHistory();
      setHistory(records);
    } catch {
      setError("Saved weather history could not be loaded.");
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function runSearch(searchValue) {
    const locationError = validateLocationInput(searchValue);
    const dateError = validateDateRange(startDate, endDate);

    if (locationError || dateError) {
      setError(locationError || dateError);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await fetchWeather(searchValue, startDate, endDate);
      setWeatherData(data);

      await saveWeather(data);
      setSuccess("Weather information saved successfully.");
      await loadHistory();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Weather information could not be fetched. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(event) {
    event.preventDefault();
    await runSearch(location);
  }

  async function handleCurrentLocation() {
    setError("");
    setSuccess("");

    try {
      const position = await getCurrentPosition();
      const gpsLocation = `${position.lat},${position.lon}`;
      setLocation(gpsLocation);
      await runSearch(gpsLocation);
    } catch (geoError) {
      setError(geoError.message);
    }
  }

  async function handleDelete(id) {
    await deleteRecord(id);
    await loadHistory();
  }

  async function handleUpdate(record) {
    const notes = window.prompt("Add a short note for this saved request:", record.notes || "");

    if (notes === null) {
      return;
    }

    await updateRecord(record._id, {
      startDate: record.startDate,
      endDate: record.endDate,
      notes
    });
    await loadHistory();
  }

  return (
    <div className="page-shell">
      <SearchPanel
        location={location}
        setLocation={setLocation}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        onSearch={handleSearch}
        onUseCurrentLocation={handleCurrentLocation}
        loading={loading}
        locating={isLocating}
        error={error}
      />

      {success ? <p className="message success">{success}</p> : null}

      <WeatherCard data={weatherData} />
      <ForecastGrid forecast={weatherData?.forecast} />
      <MapView data={weatherData} />
      <VideoList videos={weatherData?.videos} />
      <HistoryTable records={history} onDelete={handleDelete} onUpdate={handleUpdate} />
    </div>
  );
}
