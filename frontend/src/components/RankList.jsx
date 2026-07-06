import React from "react";

export default function RankList({ title, items, nameKey, valueKey }) {
  const max = Math.max(...items.map((i) => i[valueKey]), 1);
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <ul className="rank-list">
        {items.length === 0 && <div style={{ color: "var(--muted)", fontSize: 13 }}>No data yet</div>}
        {items.map((item) => (
          <li className="rank-row" key={item[nameKey]}>
            <span className="rank-name">{item[nameKey]}</span>
            <span className="rank-bar-track">
              <span
                className="rank-bar-fill"
                style={{ width: `${(item[valueKey] / max) * 100}%` }}
              />
            </span>
            <span className="rank-count">{item[valueKey]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
