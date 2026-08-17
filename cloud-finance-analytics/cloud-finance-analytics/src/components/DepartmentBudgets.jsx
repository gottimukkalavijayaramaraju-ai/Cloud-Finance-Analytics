import React from "react";
import { THEME, FONT_MONO } from "../theme.js";
import { SectionLabel } from "./Atoms.jsx";

export default function DepartmentBudgets({ departments }) {
  return (
    <div className="rounded-lg p-5" style={{ background: THEME.panel, border: `1px solid ${THEME.hairline}` }}>
      <SectionLabel eyebrow="Allocation" title="Budget utilization by department" />
      <div className="flex flex-col gap-4">
        {departments.map((d) => (
          <div key={d.name}>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span style={{ color: THEME.text }}>{d.name}</span>
              <span style={{ fontFamily: FONT_MONO, color: d.over ? THEME.coral : THEME.muted }}>
                ${d.spend.toLocaleString()} / ${d.budget.toLocaleString()}
              </span>
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: THEME.hairline }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${d.pct}%`, background: d.over ? THEME.coral : THEME.gold }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
