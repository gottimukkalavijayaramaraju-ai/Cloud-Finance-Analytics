import React from "react";
import { Cloud } from "lucide-react";
import { THEME, FONT_DISPLAY, FONT_MONO, PROVIDERS, RANGE_DAYS } from "../theme.js";

export default function Header({ range, setRange, activeProviders, toggleProvider }) {
  return (
    <div
      className="flex flex-wrap items-center justify-between gap-4 px-6 py-5"
      style={{ borderBottom: `1px solid ${THEME.hairline}` }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-md flex items-center justify-center"
          style={{ background: THEME.panelSoft, border: `1px solid ${THEME.hairline}` }}
        >
          <Cloud size={18} style={{ color: THEME.cyan }} strokeWidth={1.75} />
        </div>
        <div>
          <div className="text-[11px] tracking-[0.16em] uppercase" style={{ color: THEME.muted }}>
            FinOps Ledger
          </div>
          <div style={{ color: THEME.text, fontFamily: FONT_DISPLAY, fontSize: 22 }}>
            Cloud Finance Analytics
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {PROVIDERS.map((p) => {
            const active = activeProviders.includes(p.key);
            return (
              <button
                key={p.key}
                onClick={() => toggleProvider(p.key)}
                className="provider-chip text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-opacity"
                style={{
                  border: `1px solid ${active ? p.color : THEME.hairline}`,
                  color: active ? THEME.text : THEME.muted,
                  background: active ? THEME.panelSoft : "transparent",
                  fontFamily: FONT_MONO,
                  opacity: active ? 1 : 0.55,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center rounded-md overflow-hidden" style={{ border: `1px solid ${THEME.hairline}` }}>
          {Object.keys(RANGE_DAYS).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className="range-btn text-xs px-3 py-1.5"
              style={{
                fontFamily: FONT_MONO,
                background: range === r ? THEME.panelSoft : "transparent",
                color: range === r ? THEME.cyan : THEME.muted,
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
