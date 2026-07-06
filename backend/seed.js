// Seeds ~30 days of realistic-looking demo traffic so the dashboard has
// something to show immediately. Run with: npm run seed
import { v4 as uuid } from "uuid";
import { writeAll } from "./db.js";

const pages = ["/", "/pricing", "/blog/getting-started", "/docs", "/about", "/signup", "/blog/case-study"];
const referrers = ["direct", "google.com", "twitter.com", "newsletter", "github.com"];
const devices = ["desktop", "mobile", "tablet"];
const countries = ["India", "United States", "United Kingdom", "Germany", "Brazil", "Singapore"];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const events = [];
const DAYS = 30;

for (let d = DAYS - 1; d >= 0; d--) {
  const date = new Date();
  date.setDate(date.getDate() - d);

  // Weekdays get more traffic than weekends; slight upward trend over time.
  const isWeekend = [0, 6].includes(date.getDay());
  const base = isWeekend ? 25 : 45;
  const trend = Math.round((DAYS - d) * 0.8);
  const sessionsToday = base + trend + Math.floor(Math.random() * 15);

  for (let s = 0; s < sessionsToday; s++) {
    const sessionId = uuid();
    const pagesInSession = 1 + Math.floor(Math.random() * 4);
    const device = pick(devices);
    const referrer = pick(referrers);
    const country = pick(countries);

    for (let p = 0; p < pagesInSession; p++) {
      const ts = new Date(date);
      ts.setHours(8 + Math.floor(Math.random() * 12), Math.floor(Math.random() * 60));
      events.push({
        id: uuid(),
        page: pick(pages),
        referrer,
        device,
        country,
        sessionId,
        durationMs: 4000 + Math.floor(Math.random() * 60000),
        timestamp: ts.toISOString(),
      });
    }
  }
}

writeAll(events);
console.log(`Seeded ${events.length} events across ${DAYS} days.`);
