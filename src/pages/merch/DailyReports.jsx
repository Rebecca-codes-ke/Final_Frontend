// src/pages/merch/DailyReports.jsx
import React from "react";
import DailyReportForm from "../../features/reports/DailyReportForm";

export default function DailyReports() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2 style={{ margin: 0 }}>Daily Reports</h2>
      <div style={{ color: "#666" }}>
        Submit your daily report here. View submitted reports in Reports History.
      </div>

      <DailyReportForm />
    </div>
  );
}
