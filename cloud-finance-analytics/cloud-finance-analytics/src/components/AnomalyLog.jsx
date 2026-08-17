import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { THEME, FONT_MONO } from "../theme.js";
import { SectionLabel } from "./Atoms.jsx";

export default function AnomalyLog({ anomalies }) {
  return (
    <div className="rounded-lg p-5" style={{ background: THEME.panel, border: `1px solid ${THEME.hairline}` }}>
      <SectionLabel eyebrow="Signals" title="Recent anomalies" />
      <div className="flex flex-col divide-y" style={{ borderColor: THEME.hairline }}>
        {anomalies.map((a, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-2.5"
            style={{ borderTop: i === 0 ? "none" : `1px solid ${THEME.hairline}` }}
          >
            <div className="flex flex-col">
              <span className="text-sm" style={{ color: THEME.text }}>
                {a.service}
              </span>
              <span className="text-xs" style={{ color: THEME.muted }}>
                {a.note}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs" style={{ fontFamily: FONT_MONO, color: THEME.muted }}>
                {a.time}
              </span>
              <span
                className="text-xs flex items-center gap-0.5"
                style={{ fontFamily: FONT_MONO, color: a.delta >= 0 ? THEME.coral : THEME.cyan }}
              >
                {a.delta >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {Math.abs(a.delta)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
