// "Ledger meets terminal" palette for a FinOps monitoring surface.
export const THEME = {
  bg: "#0E1424",
  bgDeep: "#0A0F1D",
  panel: "#151C31",
  panelSoft: "#1B233B",
  hairline: "#26304A",
  text: "#E8ECF4",
  muted: "#8892AB",
  gold: "#C9A227",
  cyan: "#4FD1C5",
  coral: "#E8735A",
  violet: "#8A7FE8",
};

export const FONT_DISPLAY = "ui-serif, Georgia, Cambria, 'Times New Roman', serif";
export const FONT_MONO = "ui-monospace, 'JetBrains Mono', 'SF Mono', Menlo, monospace";
export const FONT_BODY = "'Inter', ui-sans-serif, system-ui, sans-serif";

export const PROVIDERS = [
  { key: "aws", label: "AWS", color: THEME.gold },
  { key: "gcp", label: "GCP", color: THEME.cyan },
  { key: "azure", label: "Azure", color: THEME.violet },
];

export const RANGE_DAYS = { "7D": 7, "30D": 30, "90D": 90 };
