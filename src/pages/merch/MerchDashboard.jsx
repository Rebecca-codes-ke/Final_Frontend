import React, { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { formatKES } from "../../utils/money";

const demoMine = [
  { date: "2026-01-25", sales: 12000 },
  { date: "2026-01-26", sales: 15000 },
  { date: "2026-01-27", sales: 9000 },
];

function allowanceFor(range) {
  if (range === "daily") return 500;
  if (range === "weekly") return 2500;
  if (range === "monthly") return 2500 * 4;
  if (range === "yearly") return 2500 * 52;
  return 0;
}

export default function MerchDashboard() {
  const [range, setRange] = useState("daily");

  const data = useMemo(() => demoMine, [range]);

  const totalSales = data.reduce((s, r) => s + (Number(r.sales) || 0), 0);
  const allowance = allowanceFor(range);
  const roi = allowance ? totalSales / allowance : 0;

  // extra chart (same data, just different view)
  const barData = useMemo(
    () => data.map((d) => ({ name: d.date, total: Number(d.sales) || 0 })),
    [data]
  );

  // placeholders until backend gives real values
  const paidSales = 0;
  const pendingSales = totalSales;

  return (
    <div className="sb-content">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12 }}>
        <div>
          <h1 className="sb-page-title" style={{ fontSize: 34 }}>Dashboard</h1>
          <div className="sb-page-subtitle">My Sales Overview</div>
        </div>

        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="sb-input"
          style={{ width: 170, borderRadius: 10 }}
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>

      {/* Colorful stat cards (SB-Admin style) */}
      <div className="sb-grid-4">
        <div className="sb-stat">
          <div className="sb-stat-head sb-bg-primary">Allowance ({range})</div>
          <div className="sb-stat-foot">
            <span>{formatKES(allowance)}</span>
            <span>View Details →</span>
          </div>
        </div>

        <div className="sb-stat">
          <div className="sb-stat-head sb-bg-success">Total Sales ({range})</div>
          <div className="sb-stat-foot">
            <span>{formatKES(totalSales)}</span>
            <span>View Details →</span>
          </div>
        </div>

        <div className="sb-stat">
          <div className="sb-stat-head sb-bg-warning">ROI (Sales ÷ Allowance)</div>
          <div className="sb-stat-foot">
            <span>{allowance ? roi.toFixed(2) : "—"}</span>
            <span>View Details →</span>
          </div>
        </div>

        <div className="sb-stat">
          <div className="sb-stat-head sb-bg-danger">Pending Sales</div>
          <div className="sb-stat-foot">
            <span>{formatKES(pendingSales)}</span>
            <span>View Details →</span>
          </div>
        </div>
      </div>

      {/* Charts row (2 charts like SB-Admin) */}
      <div className="sb-grid-2">
        <div className="sb-card">
          <div className="sb-card-h">Sales Trend</div>
          <div className="sb-card-b" style={{ height: 330 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="sb-card">
          <div className="sb-card-h">Sales Breakdown</div>
          <div className="sb-card-b" style={{ height: 330 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Table like SB-Admin */}
      <div className="sb-card">
        <div className="sb-card-h">Quick Summary</div>
        <div className="sb-card-b">
          <table className="sb-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Sales (KES)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d) => (
                <tr key={d.date}>
                  <td>{d.date}</td>
                  <td>{Number(d.sales || 0).toLocaleString()}</td>
                </tr>
              ))}
              <tr>
                <td style={{ fontWeight: 900 }}>TOTAL</td>
                <td style={{ fontWeight: 900 }}>{totalSales.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <div style={{ marginTop: 10, color: "var(--sb-muted)", fontSize: 12 }}>
            *Paid/Pending cards will become real when we connect to your sales records endpoint.
          </div>
        </div>
      </div>
    </div>
  );
}
