import React, { useMemo, useState } from "react";
import { THEME, FONT_MONO, PROVIDERS, RANGE_DAYS } from "./theme.js";
import { buildTrend, buildCategorySpend, buildDepartmentSpend, ANOMALIES } from "./mockData.js";

import Header from "./components/Header.jsx";
import LedgerTicker from "./components/LedgerTicker.jsx";
import KpiRow from "./components/KpiRow.jsx";
import TrendChart from "./components/TrendChart.jsx";
import ProviderDonut from "./components/ProviderDonut.jsx";
import CategoryChart from "./components/CategoryChart.jsx";
import DepartmentBudgets from "./components/DepartmentBudgets.jsx";
import AnomalyLog from "./components/AnomalyLog.jsx";

export default function App() {
  const [range, setRange] = useState("30D");
  const [activeProviders, setActiveProviders] = useState(PROVIDERS.map((p) => p.key));

  const trend = useMemo(() => buildTrend(RANGE_DAYS[range]), [range]);
  const categorySpend = useMemo(() => buildCategorySpend(), []);
  const departmentSpend = useMemo(() => buildDepartmentSpend(), []);

  const toggleProvider = (key) => {
    setActiveProviders((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const totals = useMemo(() => {
    const totalMtd = trend.reduce((sum, d) => sum + d.aws + d.gcp + d.azure, 0);
    const forecast = totalMtd * (30 / RANGE_DAYS[range]) * 1.03;
    const budgetTotal = departmentSpend.reduce((s, d) => s + d.budget, 0);
    const utilization = Math.min(100, Math.round((totalMtd / budgetTotal) * 100));
    return { totalMtd, forecast, utilization };
  }, [trend, range, departmentSpend]);

  const providerDonut = useMemo(() => {
    const sums = { aws: 0, gcp: 0, azure: 0 };
    trend.forEach((d) => {
      sums.aws += d.aws;
      sums.gcp += d.gcp;
      sums.azure += d.azure;
    });
    return PROVIDERS.map((p) => ({ name: p.label, value: sums[p.key], color: p.color }));
  }, [trend]);

  return (
    <div className="w-full min-h-screen" style={{ background: THEME.bg, fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}>
      <div className="max-w-6xl mx-auto rounded-xl overflow-hidden my-6" style={{ background: THEME.bg }}>
        <Header range={range} setRange={setRange} activeProviders={activeProviders} toggleProvider={toggleProvider} />
        <LedgerTicker items={ANOMALIES} />

        <div className="p-6 flex flex-col gap-8">
          <KpiRow totals={totals} anomalyCount={ANOMALIES.length} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <TrendChart trend={trend} range={range} activeProviders={activeProviders} />
            <ProviderDonut data={providerDonut} />
          </div>

          <CategoryChart data={categorySpend} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <DepartmentBudgets departments={departmentSpend} />
            <AnomalyLog anomalies={ANOMALIES} />
          </div>

          <div className="text-xs text-center pt-2" style={{ color: THEME.muted, fontFamily: FONT_MONO }}>
            Base project — mock data generated locally in src/mockData.js. Replace it with calls
            to your billing API (AWS Cost Explorer, GCP Billing, Azure Cost Management) to go live.
          </div>
        </div>
      </div>
    </div>
  );
}
