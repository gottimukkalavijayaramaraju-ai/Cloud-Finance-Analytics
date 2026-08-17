import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { THEME, FONT_BODY, FONT_MONO } from "../theme.js";

export default function KpiCard({ icon: Icon, label, value, delta, deltaGood, accent }) {
  const up = delta >= 0;
  const positive = deltaGood ? up : !up;

  return (
    <div
      className="rounded-lg p-5 flex flex-col gap-3"
      style={{ background: THEME.panel, border: `1px solid ${THEME.hairline}` }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-[11px] tracking-[0.14em] uppercase"
          style={{ color: THEME.muted, fontFamily: FONT_BODY }}
        >
          {label}
        </span>
        <Icon size={16} style={{ color: accent }} strokeWidth={1.75} />
      </div>
      <div
        className="text-3xl tabular-nums"
        style={{ color: THEME.text, fontFamily: FONT_MONO, fontWeight: 500 }}
      >
        {value}
      </div>
      <div className="flex items-center gap-1 text-xs" style={{ fontFamily: FONT_MONO }}>
        {up ? (
          <ArrowUpRight size={13} style={{ color: positive ? THEME.cyan : THEME.coral }} />
        ) : (
          <ArrowDownRight size={13} style={{ color: positive ? THEME.cyan : THEME.coral }} />
        )}
        <span style={{ color: positive ? THEME.cyan : THEME.coral }}>{Math.abs(delta)}%</span>
        <span style={{ color: THEME.muted }} className="ml-1">
          vs prior period
        </span>
      </div>
    </div>
  );
}
