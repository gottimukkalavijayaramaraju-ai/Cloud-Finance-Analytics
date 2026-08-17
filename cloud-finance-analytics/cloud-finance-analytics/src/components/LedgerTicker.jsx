import React from "react";
import { THEME, FONT_MONO } from "../theme.js";

export default function LedgerTicker({ items }) {
  const tickerItems = [...items, ...items];

  return (
    <div
      className="overflow-hidden py-2 px-6"
      style={{ background: THEME.bgDeep, borderBottom: `1px solid ${THEME.hairline}` }}
    >
      <div className="flex whitespace-nowrap ledger-tape" style={{ width: "fit-content" }}>
        {tickerItems.map((a, i) => (
          <span
            key={i}
            className="text-xs mr-10 flex items-center gap-1.5"
            style={{ fontFamily: FONT_MONO, color: THEME.muted }}
          >
            <span style={{ color: THEME.muted }}>{a.time}</span>
            <span style={{ color: THEME.text }}>{a.service}</span>
            <span style={{ color: a.delta >= 0 ? THEME.coral : THEME.cyan }}>
              {a.delta >= 0 ? "+" : ""}
              {a.delta}%
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
