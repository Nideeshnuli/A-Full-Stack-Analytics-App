import { Router } from "express";
import { v4 as uuid } from "uuid";
import { readAll, addEvent, clearAll } from "../db.js";

const router = Router();

// ---- Ingest -----------------------------------------------------------
// POST /api/events
// body: { page, referrer, device, country, sessionId, durationMs }
router.post("/events", (req, res) => {
  const { page, referrer, device, country, sessionId, durationMs } = req.body || {};
  if (!page) {
    return res.status(400).json({ error: "page is required" });
  }
  const event = {
    id: uuid(),
    page,
    referrer: referrer || "direct",
    device: device || "desktop",
    country: country || "Unknown",
    sessionId: sessionId || uuid(),
    durationMs: Number(durationMs) || 0,
    timestamp: new Date().toISOString(),
  };
  addEvent(event);
  res.status(201).json(event);
});

// ---- Summary ------------------------------------------------------------
// GET /api/analytics/summary
router.get("/summary", (req, res) => {
  const events = readAll();
  const sessions = new Set(events.map((e) => e.sessionId));
  const totalDuration = events.reduce((sum, e) => sum + (e.durationMs || 0), 0);
  const avgDuration = events.length ? Math.round(totalDuration / events.length) : 0;

  // Bounce = sessions with exactly one pageview
  const perSession = {};
  events.forEach((e) => {
    perSession[e.sessionId] = (perSession[e.sessionId] || 0) + 1;
  });
  const bounced = Object.values(perSession).filter((c) => c === 1).length;
  const bounceRate = sessions.size ? Math.round((bounced / sessions.size) * 100) : 0;

  res.json({
    pageViews: events.length,
    sessions: sessions.size,
    avgDurationMs: avgDuration,
    bounceRate,
  });
});

// ---- Timeseries -----------------------------------------------------------
// GET /api/analytics/timeseries?days=7
router.get("/timeseries", (req, res) => {
  const days = Math.min(Number(req.query.days) || 7, 90);
  const events = readAll();
  const buckets = {};

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    buckets[key] = { date: key, pageViews: 0, sessions: new Set() };
  }

  events.forEach((e) => {
    const key = e.timestamp.slice(0, 10);
    if (buckets[key]) {
      buckets[key].pageViews += 1;
      buckets[key].sessions.add(e.sessionId);
    }
  });

  const series = Object.values(buckets).map((b) => ({
    date: b.date,
    pageViews: b.pageViews,
    sessions: b.sessions.size,
  }));

  res.json(series);
});

// ---- Top pages -----------------------------------------------------------
router.get("/top-pages", (req, res) => {
  const events = readAll();
  const counts = {};
  events.forEach((e) => {
    counts[e.page] = (counts[e.page] || 0) + 1;
  });
  const top = Object.entries(counts)
    .map(([page, views]) => ({ page, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);
  res.json(top);
});

// ---- Devices -----------------------------------------------------------
router.get("/devices", (req, res) => {
  const events = readAll();
  const counts = {};
  events.forEach((e) => {
    counts[e.device] = (counts[e.device] || 0) + 1;
  });
  const result = Object.entries(counts).map(([device, count]) => ({ device, count }));
  res.json(result);
});

// ---- Referrers -----------------------------------------------------------
router.get("/referrers", (req, res) => {
  const events = readAll();
  const counts = {};
  events.forEach((e) => {
    counts[e.referrer] = (counts[e.referrer] || 0) + 1;
  });
  const result = Object.entries(counts)
    .map(([referrer, count]) => ({ referrer, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  res.json(result);
});

// ---- Countries -----------------------------------------------------------
router.get("/countries", (req, res) => {
  const events = readAll();
  const counts = {};
  events.forEach((e) => {
    counts[e.country] = (counts[e.country] || 0) + 1;
  });
  const result = Object.entries(counts)
    .map(([country, count]) => ({ country, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
  res.json(result);
});

// ---- Reset (demo convenience) --------------------------------------------
router.delete("/reset", (req, res) => {
  clearAll();
  res.json({ ok: true });
});

export default router;
