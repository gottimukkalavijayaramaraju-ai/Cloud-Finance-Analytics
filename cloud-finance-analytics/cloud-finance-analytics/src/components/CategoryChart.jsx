import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { THEME, FONT_MONO } from "../theme.js";
import { SectionLabel, CustomTooltip } from "./Atoms.jsx";

export default function CategoryChart({ data }) {
  return (
    <div className="rounded-lg p-5" style={{ background: THEME.panel, border: `1px solid ${THEME.hairline}` }}>
      <SectionLabel eyebrow="Cost centers" title="Spend vs. budget by category" />
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} barGap={6}>
          <CartesianGrid stroke={THEME.hairline} vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: THEME.muted, fontSize: 11, fontFamily: FONT_MONO }}
            axisLine={{ stroke: THEME.hairline }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: THEME.muted, fontSize: 11, fontFamily: FONT_MONO }}
            axisLine={false}
            tickLine={false}
            width={48}
            tickFormatter={(v) => `$${v / 1000}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontFamily: FONT_MONO, fontSize: 11, color: THEME.muted }} />
          <Bar dataKey="spend" name="Actual" fill={THEME.cyan} radius={[3, 3, 0, 0]} />
          <Bar dataKey="budget" name="Budget" fill={THEME.hairline} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
