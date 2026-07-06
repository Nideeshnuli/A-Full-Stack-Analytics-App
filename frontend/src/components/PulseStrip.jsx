import React, { useMemo } from "react";

// The signature visual element: a heartbeat-style waveform whose shape is
// derived from the last several days of session counts, so the "pulse"
// literally reflects real traffic rather than being decorative.
export default function PulseStrip({ series }) {
  const path = useMemo(() => {
    const values = (series && series.length ? series : Array(14).fill({ sessions: 0 })).map(
      (d) => d.sessions
    );
    const max = Math.max(...values, 1);
    const w = 400;
    const h = 40;
    const step = w / (values.length - 1 || 1);

    const points = values.map((v, i) => {
      const x = i * step;
      const y = h - (v / max) * (h - 8) - 4;
      return [x, y];
    });

    let d = `M ${points[0][0]},${points[0][1]}`;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1];
      const [x1, y1] = points[i];
      const mx = (x0 + x1) / 2;
      d += ` C ${mx},${y0} ${mx},${y1} ${x1},${y1}`;
    }
    return d;
  }, [series]);

  return (
    <svg className="pulse-strip" viewBox="0 0 400 40" preserveAspectRatio="none">
      <path d={path} fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
