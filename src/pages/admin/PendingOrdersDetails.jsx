import React, { useEffect, useState } from "react";
import client from "../../api/client";

export default function PendingOrdersDetails() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await client.get("/admin/dashboard/");
        setData(res.data);
      } catch (e) {
        setErr(e?.response?.data?.detail || e?.message || "Failed to load pending orders summary");
      }
    })();
  }, []);

  if (err) return <div style={{ color: "crimson" }}>{err}</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2 style={{ margin: 0 }}>Pending Orders Summary</h2>

      <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 14, color: "#666" }}>Pending Orders</div>
        <div style={{ fontSize: 28, fontWeight: 900 }}>{data.pending_orders ?? 0}</div>
        <div style={{ color: "#666", marginTop: 6 }}>
          Week: {data.week_start} → {data.week_end}
        </div>
      </div>

      <div style={{ color: "#666" }}>
        Note: This requires a payment_status/order_status field in backend to be accurate.
      </div>
    </div>
  );
}
