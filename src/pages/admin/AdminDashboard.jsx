import React, { useEffect, useState } from "react";
import client from "../../api/client";
import { formatKES } from "../../utils/money";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate(); // ✅ must be inside the component

  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await client.get("/admin/dashboard/");
        setData(res.data);
      } catch (e) {
        setErr(e?.response?.data?.detail || e?.message || "Failed to load admin dashboard");
      }
    })();
  }, []);

  if (err) return <div style={{ color: "crimson" }}>{err}</div>;

  const safe = data || {
    total_sales: 0,
    paid_orders: 0,
    pending_orders: 0,
    top_merchandiser: { name: "-", stores_visited: 0, stores_converted: 0 },
  };

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div>
        <div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1 }}>Dashboard</div>
        <div style={{ color: "#666", marginTop: 4 }}>Sales Analytics</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        <StatCard
          color="blue"
          title="Total Sales"
          value={formatKES(safe.total_sales)}
          action="View Details →"
          onAction={() => navigate("/admin/total-sales")}
        />

        <StatCard
          color="orange"
          title="Top Merchandiser"
          value={safe.top_merchandiser?.name || "-"}
          sub={`Visited: ${safe.top_merchandiser?.stores_visited || 0} | Converted: ${
            safe.top_merchandiser?.stores_converted || 0
          }`}
          action="View Details →"
          onAction={() => navigate("/admin/top-merchandiser")}
        />

        <StatCard
          color="green"
          title="Paid Orders"
          value={String(safe.paid_orders ?? 0)}
          action="View Details →"
          onAction={() => navigate("/admin/paid-orders")}
        />

        <StatCard
          color="red"
          title="Pending Orders"
          value={String(safe.pending_orders ?? 0)}
          action="View Details →"
          onAction={() => navigate("/admin/pending-orders")}
        />
      </div>
    </div>
  );
}

function StatCard({ color, title, value, sub, action, onAction }) {
  const theme = CARD_THEMES[color] || CARD_THEMES.blue;

  return (
    <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #e5e7eb", background: "#fff" }}>
      <div style={{ background: theme.bar, padding: "10px 12px", color: "#fff", fontWeight: 900 }}>
        {title}
      </div>

      <div style={{ padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <div style={{ display: "grid", gap: 4 }}>
          <div style={{ fontSize: 18, fontWeight: 900 }}>{value}</div>
          {sub ? <div style={{ fontSize: 12, color: "#444" }}>{sub}</div> : null}
        </div>

        <button
          onClick={onAction}
          style={{
            border: "1px solid #d1d5db",
            background: "#fff",
            padding: "8px 10px",
            borderRadius: 10,
            fontWeight: 800,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          {action}
        </button>
      </div>
    </div>
  );
}

const CARD_THEMES = {
  blue: { bar: "#2563eb" },
  orange: { bar: "#f59e0b" },
  green: { bar: "#16a34a" },
  red: { bar: "#dc2626" },
};
