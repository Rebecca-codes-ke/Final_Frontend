import React, { useEffect, useState } from "react";
import client from "../../api/client";
import { formatKES } from "../../utils/money";

export default function TotalSalesDetails() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        // OPTION A: if you later create /admin/sales/ endpoint
        // const res = await client.get("/admin/sales/");
        // setData(res.data);

        // OPTION B: reuse dashboard summary for now
        const res = await client.get("/admin/dashboard/");
        setData(res.data);
      } catch (e) {
        setErr(e?.response?.data?.detail || e?.message || "Failed to load total sales details");
      }
    })();
  }, []);

  if (err) return <div style={{ color: "crimson" }}>{err}</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2 style={{ margin: 0 }}>Total Sales Summary</h2>

      <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 14, color: "#666" }}>Total Sales (All Merchandisers)</div>
        <div style={{ fontSize: 28, fontWeight: 900 }}>{formatKES(data.total_sales || 0)}</div>
        <div style={{ color: "#666", marginTop: 6 }}>
          Week: {data.week_start} → {data.week_end}
        </div>
      </div>

      <div style={{ color: "#666" }}>
        Next: we can add a table grouped by merchandiser + store.
      </div>
    </div>
  );
}
