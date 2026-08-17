import React from "react";
import { THEME, FONT_DISPLAY, FONT_MONO, FONT_BODY } from "../theme.js";

export function SectionLabel({ eyebrow, title }) {
  return (
    <div className="mb-4">
      <div
        className="text-[11px] tracking-[0.16em] uppercase mb-1"
        style={{ color: THEME.gold, fontFamily: FONT_BODY }}
      >
        {eyebrow}
      </div>
      <div style={{ color: THEME.text, fontFamily: FONT_DISPLAY, fontSize: 19 }}>{title}</div>
    </div>
  );
}

export function CustomTooltip({ active, payload, label, mono = true, prefix = "$" }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      className="rounded-md px-3 py-2 text-xs"
      style={{
        background: THEME.bgDeep,
        border: `1px solid ${THEME.hairline}`,
        fontFamily: mono ? FONT_MONO : FONT_BODY,
        color: THEME.text,
      }}
    >
      <div style={{ color: THEME.muted, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || p.fill }}>
          {p.name}: {prefix}
          {Number(p.value).toLocaleString()}
        </div>
      ))}
    </div>
  );
}
