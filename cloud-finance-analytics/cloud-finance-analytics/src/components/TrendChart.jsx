import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { THEME, FONT_MONO, PROVIDERS, RANGE_DAYS } from "../theme.js";
import { SectionLabel, CustomTooltip } from "./Atoms.jsx";

export default function TrendChart({ trend, range, activeProviders }) {
  return (
    <div className="lg:col-span-2 rounded-lg p-5" style={{ background: THEME.panel, border: `1px solid ${THEME.hairline}` }}>
      <SectionLabel eyebrow="Spend over time" title="Daily cost by provider" />
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={trend}>
          <defs>
            {PROVIDERS.map((p) => (
              <linearGradient key={p.key} id={`grad-${p.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={p.color} stopOpacity={0.5} />
                <stop offset="100%" stopColor={p.color} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid stroke={THEME.hairline} vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: THEME.muted, fontSize: 11, fontFamily: FONT_MONO }}
            axisLine={{ stroke: THEME.hairline }}
            tickLine={false}
            interval={Math.ceil(RANGE_DAYS[range] / 8)}
          />
          <YAxis
            tick={{ fill: THEME.muted, fontSize: 11, fontFamily: FONT_MONO }}
            axisLine={false}
            tickLine={false}
            width={48}
            tickFormatter={(v) => `$${v / 1000}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          {PROVIDERS.filter((p) => activeProviders.includes(p.key)).map((p) => (
            <Area
              key={p.key}
              type="monotone"
              dataKey={p.key}
              name={p.label}
              stackId="1"
              stroke={p.color}
              fill={`url(#grad-${p.key})`}
              strokeWidth={1.5}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
