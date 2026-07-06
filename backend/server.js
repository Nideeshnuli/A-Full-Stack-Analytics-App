import "dotenv/config";
import express from "express";
import cors from "cors";
import analyticsRouter from "./routes/analytics.js";

const app = express();
const PORT = process.env.PORT || 4000;
const ORIGIN = process.env.CORS_ORIGIN || "*";

app.use(cors({ origin: ORIGIN }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "signal-analytics-api" });
});

app.use("/api/analytics", analyticsRouter);
// Alias so the ingest endpoint reads naturally as POST /api/events
app.use("/api", analyticsRouter);

app.listen(PORT, () => {
  console.log(`Signal analytics API running on port ${PORT}`);
});
