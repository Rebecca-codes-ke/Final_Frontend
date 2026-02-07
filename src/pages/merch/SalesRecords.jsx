// frontend/src/pages/sales/SalesRecords.jsx
import React, { useEffect, useMemo, useState } from "react";
import { salesApi } from "../../api/salesApi";
import { formatKES } from "../../utils/money";

export default function SalesRecords() {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  const [savingId, setSavingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const data = await salesApi.list();
      const list = Array.isArray(data) ? data : data.results || [];
      setRows(list);
    } catch (e) {
      setErr(e?.message || "Failed to load sales.");
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(saleId, nextStatus) {
    setSavingId(saleId);
    try {
      // your salesApi.update() is PATCH already ✅
      await salesApi.update(saleId, { payment_status: nextStatus });
      await load();
    } catch (e) {
      alert(e?.message || "Failed to update status.");
    } finally {
      setSavingId(null);
    }
  }

  async function deleteSale(sale) {
    const ok = window.confirm(`Delete sale #${sale.id}?`);
    if (!ok) return;

    setDeletingId(sale.id);
    try {
      await salesApi.remove(sale.id);
      await load();
    } catch (e) {
      alert(e?.message || "Failed to delete sale.");
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const sortedRows = useMemo(() => {
    return [...rows].sort((a, b) => {
      const ad = a.created_at ? new Date(a.created_at).getTime() : 0;
      const bd = b.created_at ? new Date(b.created_at).getTime() : 0;
      if (bd !== ad) return bd - ad;
      return (b.id || 0) - (a.id || 0);
    });
  }, [rows]);

  if (loading) return <div>Loading…</div>;
  if (err) return <div style={{ color: "crimson" }}>{err}</div>;

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h2 style={{ margin: 0 }}>Recorded Sales</h2>
          <div style={{ color: "#6b7280", fontSize: 13 }}>Newest sales appear first</div>
        </div>
        <button onClick={load} style={{ padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb" }}>
          Refresh
        </button>
      </div>

      <div style={{ border: "1px solid #e5e7eb", borderRadius: 14, overflow: "hidden", background: "#fff" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
            <thead style={{ background: "#f9fafb" }}>
              <tr>
                <th style={th}>Date</th>
                <th style={th}>Store</th>
                <th style={th}>Product</th>
                <th style={{ ...th, textAlign: "right" }}>Qty</th>
                <th style={{ ...th, textAlign: "right" }}>Unit Price</th>
                <th style={{ ...th, textAlign: "right" }}>Total</th>
                <th style={th}>Status</th>
                <th style={th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sortedRows.map((s) => {
                const status = (s.payment_status || "pending").toLowerCase();
                const isSaving = savingId === s.id;
                const isDeleting = deletingId === s.id;

                return (
                  <tr key={s.id} style={{ borderTop: "1px solid #f1f5f9" }}>
                    <td style={td}>{s.date || "-"}</td>

                    <td style={td}>
                      <div style={{ fontWeight: 800 }}>{s.store_name || `Store #${s.store}`}</div>
                      <div style={{ color: "#6b7280", fontSize: 12 }}>Sale #{s.id}</div>
                    </td>

                    <td style={td}>
                      <div style={{ fontWeight: 700 }}>{s.product_name || `Product #${s.product}`}</div>
                    </td>

                    <td style={{ ...td, textAlign: "right", fontWeight: 700 }}>{Number(s.quantity || 0)}</td>
                    <td style={{ ...td, textAlign: "right" }}>{formatKES(s.unit_price || 0)}</td>
                    <td style={{ ...td, textAlign: "right", fontWeight: 900 }}>{formatKES(s.total_amount || 0)}</td>

                    <td style={td}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <select
                          value={status}
                          onChange={(e) => updateStatus(s.id, e.target.value)}
                          disabled={isSaving || isDeleting}
                          style={{
                            padding: "7px 10px",
                            borderRadius: 10,
                            border: "1px solid #e5e7eb",
                            fontWeight: 800,
                            background: "#fff",
                            cursor: isSaving || isDeleting ? "not-allowed" : "pointer",
                          }}
                        >
                          <option value="pending">pending</option>
                          <option value="paid">paid</option>
                        </select>
                        {isSaving ? <span style={{ fontSize: 12, color: "#6b7280" }}>Saving…</span> : null}
                      </div>
                    </td>

                    <td style={td}>
                      <button
                        onClick={() => deleteSale(s)}
                        disabled={isSaving || isDeleting}
                        style={{
                          padding: "8px 10px",
                          borderRadius: 10,
                          border: "1px solid #fecaca",
                          background: "#fff",
                          fontWeight: 900,
                          cursor: isSaving || isDeleting ? "not-allowed" : "pointer",
                        }}
                      >
                        {isDeleting ? "Deleting…" : "Delete"}
                      </button>
                    </td>
                  </tr>
                );
              })}

              {sortedRows.length === 0 ? (
                <tr>
                  <td style={td} colSpan={8}>
                    No sales recorded yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const th = { textAlign: "left", padding: 12, fontSize: 12, color: "#374151", letterSpacing: 0.3 };
const td = { padding: 12, fontSize: 14, verticalAlign: "top" };
