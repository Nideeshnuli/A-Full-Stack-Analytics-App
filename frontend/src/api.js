const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function get(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed: ${path}`);
  return res.json();
}

export const api = {
  summary: () => get("/api/analytics/summary"),
  timeseries: (days = 14) => get(`/api/analytics/timeseries?days=${days}`),
  topPages: () => get("/api/analytics/top-pages"),
  devices: () => get("/api/analytics/devices"),
  referrers: () => get("/api/analytics/referrers"),
  countries: () => get("/api/analytics/countries"),
};
