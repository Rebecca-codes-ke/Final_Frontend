// src/pages/merch/ReportsHistory.jsx
import React, { useCallback, useEffect, useRef, useState } from "react";
import client from "../../api/client";
import DailyReportHistory from "../../features/reports/DailyReportHistory";

export default function ReportsHistory() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  // avoid dev StrictMode double-load
  const didLoadRef = useRef(false);

  const loadReports = useCallback(async () => {
    try {
      setMsg("");
      setLoading(true);

      const res = await client.get("/daily/");
      const list = res?.data?.results ?? res?.data ?? [];
      setReports(Array.isArray(list) ? list : []);
    } catch (e) {
      console.error("Reports history load error:", e);
      setMsg(
        e?.response?.data?.detail ||
          (e?.message ? `Failed to load reports: ${e.message}` : "Failed to load reports.")
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (didLoadRef.current) return;
    didLoadRef.current = true;
    loadReports();
  }, [loadReports]);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h2 style={{ margin: 0 }}>Reports History</h2>
          <div style={{ color: "#666" }}>All submitted daily reports appear here.</div>
        </div>

        <button
          onClick={loadReports}
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #e5e7eb",
            background: "#fff",
            fontWeight: 900,
            cursor: "pointer",
          }}
        >
          Refresh
        </button>
      </div>

      {msg ? <div style={{ color: "crimson", whiteSpace: "pre-wrap" }}>{msg}</div> : null}

      <DailyReportHistory loading={loading} reports={reports} />
    </div>
  );
}
