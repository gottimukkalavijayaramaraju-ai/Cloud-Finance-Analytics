/**
 * MOCK DATA LAYER
 * ----------------
 * Everything in this file simulates a cloud billing API response.
 * To go live, replace these functions with real calls to:
 *   - AWS:   Cost Explorer API (GetCostAndUsage)
 *   - GCP:   Cloud Billing Budget API / BigQuery billing export
 *   - Azure: Cost Management API (Query)
 * Keep the return shapes the same and the rest of the app (charts,
 * KPIs, tables) will keep working without changes.
 */

import { Cpu, Boxes, Database, Wifi, Server } from "lucide-react";

export const CATEGORIES = [
  { key: "Compute", icon: Cpu, budget: 42000 },
  { key: "Storage", icon: Boxes, budget: 18000 },
  { key: "Database", icon: Database, budget: 22000 },
  { key: "Networking", icon: Wifi, budget: 9000 },
  { key: "ML / AI", icon: Server, budget: 26000 },
];

export const DEPARTMENTS = [
  { name: "Engineering", budget: 48000 },
  { name: "Data Platform", budget: 31000 },
  { name: "Machine Learning", budget: 27000 },
  { name: "Product", budget: 12000 },
  { name: "Growth", budget: 8000 },
];

export const ANOMALIES = [
  { time: "09:14", service: "EC2 · us-east-1", provider: "aws", delta: 34, note: "Spot fleet scaled beyond forecast" },
  { time: "07:52", service: "BigQuery", provider: "gcp", delta: 21, note: "Unscheduled full-table scan job" },
  { time: "03:08", service: "Blob Storage", provider: "azure", delta: -12, note: "Lifecycle policy archived cold data" },
  { time: "Yesterday", service: "SageMaker", provider: "aws", delta: 47, note: "Training job left running 6h idle" },
  { time: "Yesterday", service: "Cloud Run", provider: "gcp", delta: 9, note: "Traffic spike from marketing campaign" },
];

// Deterministic pseudo-random generator so numbers are stable across renders.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(42);

export function buildTrend(days) {
  const out = [];
  const base = { aws: 2400, gcp: 1500, azure: 900 };
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const wobble = () => 1 + (rand() - 0.5) * 0.35;
    const drift = 1 + (days - i) * 0.004;
    out.push({
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      aws: Math.round(base.aws * wobble() * drift),
      gcp: Math.round(base.gcp * wobble() * drift),
      azure: Math.round(base.azure * wobble() * drift),
    });
  }
  return out;
}

export function buildCategorySpend() {
  return CATEGORIES.map((c) => ({
    name: c.key,
    spend: Math.round(c.budget * (0.55 + rand() * 0.6)),
    budget: c.budget,
  }));
}

export function buildDepartmentSpend() {
  return DEPARTMENTS.map((d) => {
    const spend = Math.round(d.budget * (0.5 + rand() * 0.65));
    const pct = Math.min(100, Math.round((spend / d.budget) * 100));
    return { ...d, spend, pct, over: pct >= 100 };
  });
}
