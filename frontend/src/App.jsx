import React, { useEffect, useState, useCallback } from "react";
import { api } from "./api";
import PulseStrip from "./components/PulseStrip";
import StatCard from "./components/StatCard";
import TrafficChart from "./components/TrafficChart";
import RankList from "./components/RankList";

function formatDuration(ms) {
  const s = Math.round(ms / 1000);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}m ${rem}s`;
}

export default function App() {
  const [summary, setSummary] = useState(null);
  const [series, setSeries] = useState([]);
  const [topPages, setTopPages] = useState([]);
  const [devices, setDevices] = useState([]);
  const [referrers, setReferrers] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [s, ts, tp, dv, rf, ct] = await Promise.all([
        api.summary(),
        api.timeseries(14),
        api.topPages(),
        api.devices(),
        api.referrers(),
        api.countries(),
      ]);
      setSummary(s);
      setSeries(ts);
      setTopPages(tp);
      setDevices(dv.map((d) => ({ name: d.device, count: d.count })));
      setReferrers(rf);
      setCountries(ct);
    } catch (e) {
      setError(
        "Couldn't reach the API. Make sure the backend is running (see README) and VITE_API_URL is set correctly."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const isEmpty = summary && summary.pageViews === 0;

  return (
    <div className="app">
      <div className="header">
        <div>
          <div className="brand-eyebrow">
            <span className="dot" />
            Signal — live traffic
          </div>
          <h1 className="brand-title">Analytics Dashboard</h1>
        </div>
        <PulseStrip series={series} />
        <div className="toolbar">
          <button className="btn" onClick={loadAll}>
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="empty-state">
          <h2>Connection error</h2>
          <p>{error}</p>
        </div>
      )}

      {!error && loading && <div className="footer-note">Loading data…</div>}

      {!error && !loading && isEmpty && (
        <div className="empty-state">
          <h2>No traffic recorded yet</h2>
          <p>
            Run <code>npm run seed</code> in the backend folder to load 30 days of demo traffic,
            or start sending real events to <code>POST /api/events</code>.
          </p>
        </div>
      )}

      {!error && !loading && summary && !isEmpty && (
        <>
          <div className="stat-row">
            <StatCard label="Page views" value={summary.pageViews.toLocaleString()} tone="accent" />
            <StatCard label="Sessions" value={summary.sessions.toLocaleString()} />
            <StatCard label="Avg. duration" value={formatDuration(summary.avgDurationMs)} tone="warn" />
            <StatCard
              label="Bounce rate"
              value={`${summary.bounceRate}%`}
              tone={summary.bounceRate > 50 ? "alert" : ""}
            />
          </div>

          <div className="chart-row">
            <TrafficChart data={series} />
            <RankList title="Top pages" items={topPages} nameKey="page" valueKey="views" />
          </div>

          <div className="list-row">
            <RankList title="Devices" items={devices} nameKey="name" valueKey="count" />
            <RankList title="Referrers" items={referrers} nameKey="referrer" valueKey="count" />
            <RankList title="Countries" items={countries} nameKey="country" valueKey="count" />
          </div>
        </>
      )}

      <div className="footer-note">SIGNAL · scholarX submission build</div>
    </div>
  );
}
