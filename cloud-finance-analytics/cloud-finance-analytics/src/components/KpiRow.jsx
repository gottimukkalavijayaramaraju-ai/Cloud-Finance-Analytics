import React from "react";
import { DollarSign, TrendingUp, Boxes, AlertTriangle } from "lucide-react";
import { THEME } from "../theme.js";
import KpiCard from "./KpiCard.jsx";

export default function KpiRow({ totals, anomalyCount }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <KpiCard
        icon={DollarSign}
        label="Spend, current period"
        value={`$${Math.round(totals.totalMtd).toLocaleString()}`}
        delta={8}
        deltaGood={false}
        accent={THEME.gold}
      />
      <KpiCard
        icon={TrendingUp}
        label="Forecast, month end"
        value={`$${Math.round(totals.forecast).toLocaleString()}`}
        delta={4}
        deltaGood={false}
        accent={THEME.cyan}
      />
      <KpiCard
        icon={Boxes}
        label="Budget utilization"
        value={`${totals.utilization}%`}
        delta={totals.utilization > 90 ? 6 : -3}
        deltaGood={false}
        accent={THEME.violet}
      />
      <KpiCard
        icon={AlertTriangle}
        label="Anomalies detected"
        value={String(anomalyCount)}
        delta={12}
        deltaGood={false}
        accent={THEME.coral}
      />
    </div>
  );
}
