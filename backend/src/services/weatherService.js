import axios from "axios";
import { validateDateRange } from "../utils/dateValidation.js";

const geocodingClient = axios.create({
  baseURL: "https://geocoding-api.open-meteo.com/v1",
  timeout: 10000
});

const weatherClient = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
  timeout: 10000
});

const nominatimClient = axios.create({
  baseURL: "https://nominatim.openstreetmap.org",
  timeout: 10000,
  headers: {
    "User-Agent": "full-stack-weather-app/1.0"
  }
});

const weatherCodes = {
  0: ["Clear", "Clear sky", "01d"],
  1: ["Mainly clear", "Mainly clear", "02d"],
  2: ["Partly cloudy", "Partly cloudy", "03d"],
  3: ["Overcast", "Overcast", "04d"],
  45: ["Fog", "Fog", "50d"],
  48: ["Fog", "Depositing rime fog", "50d"],
  51: ["Drizzle", "Light drizzle", "09d"],
  53: ["Drizzle", "Moderate drizzle", "09d"],
  55: ["Drizzle", "Dense drizzle", "09d"],
  61: ["Rain", "Slight rain", "10d"],
  63: ["Rain", "Moderate rain", "10d"],
  65: ["Rain", "Heavy rain", "10d"],
  71: ["Snow", "Slight snow", "13d"],
  73: ["Snow", "Moderate snow", "13d"],
  75: ["Snow", "Heavy snow", "13d"],
  80: ["Rain showers", "Slight rain showers", "09d"],
  81: ["Rain showers", "Moderate rain showers", "09d"],
  82: ["Rain showers", "Violent rain showers", "09d"],
  95: ["Thunderstorm", "Thunderstorm", "11d"],
  96: ["Thunderstorm", "Thunderstorm with hail", "11d"],
  99: ["Thunderstorm", "Thunderstorm with heavy hail", "11d"]
};

function parseCoordinates(input) {
  const match = input.trim().match(/^(-?\d+(\.\d+)?),\s*(-?\d+(\.\d+)?)$/);

  if (!match) {
    return null;
  }

  const lat = Number(match[1]);
  const lon = Number(match[3]);

  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    const error = new Error("GPS coordinates must use latitude -90 to 90 and longitude -180 to 180.");
    error.status = 400;
    throw error;
  }

  return { lat, lon };
}

function normalizeWeatherCode(code) {
  const [condition, description, icon] = weatherCodes[code] || ["Weather", "Weather data available", "02d"];
  return {
    condition,
    description,
    icon,
    iconUrl: `https://openweathermap.org/img/wn/${icon}@2x.png`
  };
}

async function reverseGeocodeCoordinates(coordinates) {
  try {
    const response = await nominatimClient.get("/reverse", {
      params: {
        format: "jsonv2",
        lat: coordinates.lat,
        lon: coordinates.lon
      }
    });

    return {
      name:
        response.data.address?.city ||
        response.data.address?.town ||
        response.data.address?.village ||
        response.data.display_name ||
        `${coordinates.lat}, ${coordinates.lon}`,
      country: response.data.address?.country_code?.toUpperCase() || "",
      lat: coordinates.lat,
      lon: coordinates.lon
    };
  } catch {
    return {
      name: `${coordinates.lat}, ${coordinates.lon}`,
      country: "",
      lat: coordinates.lat,
      lon: coordinates.lon
    };
  }
}

async function geocodeWithOpenMeteo(location) {
  const response = await geocodingClient.get("/search", {
    params: {
      name: location,
      count: 1,
      language: "en",
      format: "json"
    }
  });

  const place = response.data.results?.[0];

  if (!place) {
    return null;
  }

  return {
    name: place.name,
    country: place.country_code || place.country || "",
    lat: place.latitude,
    lon: place.longitude
  };
}

async function geocodeWithNominatim(location) {
  const response = await nominatimClient.get("/search", {
    params: {
      q: location,
      format: "jsonv2",
      limit: 1,
      addressdetails: 1
    }
  });

  const place = response.data?.[0];

  if (!place) {
    return null;
  }

  return {
    name:
      place.address?.city ||
      place.address?.town ||
      place.address?.village ||
      place.name ||
      place.display_name,
    country: place.address?.country_code?.toUpperCase() || "",
    lat: Number(place.lat),
    lon: Number(place.lon)
  };
}

async function geocodeLocation(location) {
  const coordinates = parseCoordinates(location);

  if (coordinates) {
    return reverseGeocodeCoordinates(coordinates);
  }

  const openMeteoPlace = await geocodeWithOpenMeteo(location);

  if (openMeteoPlace) {
    return openMeteoPlace;
  }

  const nominatimPlace = await geocodeWithNominatim(location);

  if (nominatimPlace) {
    return nominatimPlace;
  }

  const error = new Error("Location was not found. Try a city, zip code, landmark, or GPS coordinates.");
  error.status = 404;
  throw error;
}

function formatCurrentWeather(data) {
  const current = data.current;
  const weather = normalizeWeatherCode(current.weather_code);

  return {
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    condition: weather.condition,
    description: weather.description,
    icon: weather.icon,
    iconUrl: weather.iconUrl,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    pressure: current.surface_pressure,
    visibility: current.visibility,
    sunrise: Math.floor(new Date(data.daily.sunrise[0]).getTime() / 1000),
    sunset: Math.floor(new Date(data.daily.sunset[0]).getTime() / 1000)
  };
}

function formatForecast(daily, start, end) {
  const forecast = daily.time.map((date, index) => {
    const weather = normalizeWeatherCode(daily.weather_code[index]);

    return {
      date,
      condition: weather.condition,
      icon: weather.icon,
      iconUrl: weather.iconUrl,
      minTemperature: daily.temperature_2m_min[index],
      maxTemperature: daily.temperature_2m_max[index]
    };
  });

  const fiveDayForecast = forecast.slice(0, 5);

  if (!start || !end) {
    return fiveDayForecast;
  }

  const filtered = fiveDayForecast.filter((day) => {
    const date = new Date(day.date);
    return date >= start && date <= end;
  });

  return filtered.length ? filtered : fiveDayForecast;
}

export async function fetchWeatherBundle(location, startDate, endDate) {
  if (!location || !location.trim()) {
    const error = new Error("Location is required.");
    error.status = 400;
    throw error;
  }

  const { start, end } = validateDateRange(startDate, endDate);
  const place = await geocodeLocation(location);

  const response = await weatherClient.get("/forecast", {
    params: {
      latitude: place.lat,
      longitude: place.lon,
      timezone: "auto",
      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,visibility,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset"
    }
  });

  return {
    requestedLocation: location.trim(),
    resolvedLocation: place.name,
    country: place.country,
    coordinates: {
      lat: place.lat,
      lon: place.lon
    },
    startDate: start,
    endDate: end,
    weather: formatCurrentWeather(response.data),
    forecast: formatForecast(response.data.daily, start, end)
  };
}
