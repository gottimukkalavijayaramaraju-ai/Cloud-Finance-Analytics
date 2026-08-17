import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { THEME, FONT_MONO } from "../theme.js";
import { SectionLabel, CustomTooltip } from "./Atoms.jsx";

export default function ProviderDonut({ data }) {
  return (
    <div className="rounded-lg p-5 flex flex-col" style={{ background: THEME.panel, border: `1px solid ${THEME.hairline}` }}>
      <SectionLabel eyebrow="Share of spend" title="By provider" />
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3} stroke="none">
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-col gap-2 mt-2">
        {data.map((p) => (
          <div key={p.name} className="flex items-center justify-between text-xs" style={{ fontFamily: FONT_MONO }}>
            <span className="flex items-center gap-2" style={{ color: THEME.text }}>
              <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
              {p.name}
            </span>
            <span style={{ color: THEME.muted }}>${Math.round(p.value).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
