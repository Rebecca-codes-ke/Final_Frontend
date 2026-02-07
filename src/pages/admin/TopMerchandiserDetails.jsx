import React, { useEffect, useState } from "react";
import client from "../../api/client";

export default function TopMerchandiserDetails() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await client.get("/admin/dashboard/");
        setData(res.data);
      } catch (e) {
        setErr(e?.response?.data?.detail || e?.message || "Failed to load top merchandiser details");
      }
    })();
  }, []);

  if (err) return <div style={{ color: "crimson" }}>{err}</div>;
  if (!data) return <div>Loading...</div>;

  const top = data.top_merchandiser || {};

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h2 style={{ margin: 0 }}>Top Merchandiser Summary</h2>

      <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 14, color: "#666" }}>Top Merchandiser (This Week)</div>
        <div style={{ fontSize: 28, fontWeight: 900 }}>{top.name || "-"}</div>

        <div style={{ marginTop: 10, display: "grid", gap: 6 }}>
          <div><b>Stores Visited:</b> {top.stores_visited ?? 0}</div>
          <div><b>Stores Converted:</b> {top.stores_converted ?? 0}</div>
          <div style={{ color: "#666" }}>Week: {data.week_start} → {data.week_end}</div>
        </div>
      </div>

      <div style={{ color: "#666" }}>
        Next: we can show the store list visited + converted for the merchandiser.
      </div>
    </div>
  );
}
