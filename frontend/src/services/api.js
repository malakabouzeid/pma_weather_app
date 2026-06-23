import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
});

export async function fetchWeather(location, startDate, endDate) {
  const response = await api.get(`/weather/${encodeURIComponent(location)}`, {
    params: {
      startDate: startDate || undefined,
      endDate: endDate || undefined
    }
  });
  return response.data;
}

export async function saveWeather(payload) {
  const response = await api.post("/weather", payload);
  return response.data;
}

export async function fetchHistory() {
  const response = await api.get("/history");
  return response.data;
}

export async function updateRecord(id, payload) {
  const response = await api.put(`/weather/${id}`, payload);
  return response.data;
}

export async function deleteRecord(id) {
  const response = await api.delete(`/weather/${id}`);
  return response.data;
}

export function exportUrl(format) {
  return `${api.defaults.baseURL}/export/${format}`;
}
