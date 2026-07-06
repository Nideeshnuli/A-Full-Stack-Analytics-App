import React from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function TrafficChart({ data }) {
  return (
    <div className="card" style={{ height: 300 }}>
      <div className="card-title">Traffic — last {data.length} days</div>
      <ResponsiveContainer width="100%" height="88%">
        <AreaChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3fd6c4" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#3fd6c4" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="ss" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f2a93b" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#f2a93b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: "#7c8798", fontSize: 11, fontFamily: "JetBrains Mono" }}
            tickFormatter={(d) => d.slice(5)}
            axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#7c8798", fontSize: 11, fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "#0b1220",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              fontFamily: "Inter",
              fontSize: 12,
            }}
            labelStyle={{ color: "#7c8798" }}
          />
          <Area type="monotone" dataKey="pageViews" name="Page views" stroke="#3fd6c4" fill="url(#pv)" strokeWidth={2} />
          <Area type="monotone" dataKey="sessions" name="Sessions" stroke="#f2a93b" fill="url(#ss)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
