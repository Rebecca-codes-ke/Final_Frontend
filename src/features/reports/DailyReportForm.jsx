// src/features/reports/DailyReportForm.jsx
import React, { useMemo, useState } from "react";
import client from "../../api/client";

const emptyRow = () => ({
  store_name: "",
  contact_name: "",
  contact_phone: "",
  remarks: "",
});

export default function DailyReportForm({ onSubmitted }) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [area, setArea] = useState("");
  const [generalFeedback, setGeneralFeedback] = useState("");
  const [newStoresRows, setNewStoresRows] = useState([emptyRow()]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const addRow = () => {
    setNewStoresRows((prev) => (prev.length >= 10 ? prev : [...prev, emptyRow()]));
  };

  const removeRow = (idx) => {
    setNewStoresRows((prev) => (prev.length === 1 ? prev : prev.filter((_, i) => i !== idx)));
  };

  const updateRow = (idx, key, value) => {
    setNewStoresRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: value } : r)));
  };

  const cleanedRows = useMemo(() => {
    return newStoresRows
      .map((r) => ({
        store_name: r.store_name.trim(),
        contact_name: r.contact_name.trim(),
        contact_phone: r.contact_phone.trim(),
        remarks: r.remarks.trim(),
      }))
      .filter((r) => r.store_name.length > 0);
  }, [newStoresRows]);

  const remarksText = useMemo(() => {
    const parts = [];
    parts.push(`Area / Places Visited:\n${area.trim()}`);

    if (cleanedRows.length > 0) {
      const rowsBlock = cleanedRows
        .map((r, idx) => {
          const contactLine =
            r.contact_name || r.contact_phone
              ? `${r.contact_name || "-"} (${r.contact_phone || "-"})`
              : "-";
          const storeRemarks = r.remarks ? r.remarks : "-";
          return (
            `#${idx + 1} Store: ${r.store_name}\n` +
            `Contact: ${contactLine}\n` +
            `Remarks: ${storeRemarks}`
          );
        })
        .join("\n\n");

      parts.push(`New Stores Visited:\n${rowsBlock}`);
    }

    if (generalFeedback.trim()) {
      parts.push(`General Feedback:\n${generalFeedback.trim()}`);
    }

    return parts.join("\n\n");
  }, [area, cleanedRows, generalFeedback]);

  const canSubmit = useMemo(() => area.trim().length > 0, [area]);

  async function submit(e) {
    e.preventDefault();
    setMsg("");

    if (!canSubmit) {
      setMsg("Please fill in Area / Places Visited.");
      return;
    }

    setLoading(true);
    try {
      await client.post("/daily/", {
        date,
        stores_visited: [],
        remarks: remarksText,
      });

      setMsg("Daily report submitted.");
      setArea("");
      setGeneralFeedback("");
      setNewStoresRows([emptyRow()]);
      onSubmitted?.();
    } catch (e2) {
      const data = e2?.response?.data;
      setMsg(data?.detail || (data ? JSON.stringify(data) : "Failed to submit report."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>Daily Report</h3>

      <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "grid", gap: 6 }}>
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
          />
        </div>

        <textarea
          placeholder="Area / Places Visited (e.g. Kangemi, Westlands — include shops visited)"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          rows={3}
          required
          style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
        />

        <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center" }}>
            <div style={{ fontWeight: 900 }}>New Stores Visited (max 10)</div>

            <button
              type="button"
              onClick={addRow}
              disabled={newStoresRows.length >= 10}
              style={{
                padding: "8px 10px",
                borderRadius: 10,
                border: "1px solid #ddd",
                background: "#fff",
                fontWeight: 800,
                cursor: newStoresRows.length >= 10 ? "not-allowed" : "pointer",
                opacity: newStoresRows.length >= 10 ? 0.6 : 1,
              }}
            >
              + Add Store
            </button>
          </div>

          <div style={{ color: "#666", fontSize: 13, marginTop: 6 }}>
            Fill a row only if you visited a store that is not in the system yet.
          </div>

          <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
            {newStoresRows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  border: "1px solid #eaeaea",
                  borderRadius: 12,
                  padding: 10,
                  display: "grid",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontWeight: 900 }}>Store #{idx + 1}</div>

                  <button
                    type="button"
                    onClick={() => removeRow(idx)}
                    disabled={newStoresRows.length === 1}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 10,
                      border: "1px solid #ddd",
                      background: "#fff",
                      fontWeight: 900,
                      cursor: newStoresRows.length === 1 ? "not-allowed" : "pointer",
                      opacity: newStoresRows.length === 1 ? 0.6 : 1,
                    }}
                  >
                    Remove
                  </button>
                </div>

                <input
                  placeholder="Store name"
                  value={row.store_name}
                  onChange={(e) => updateRow(idx, "store_name", e.target.value)}
                  style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
                />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <input
                    placeholder="Contact name"
                    value={row.contact_name}
                    onChange={(e) => updateRow(idx, "contact_name", e.target.value)}
                    style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
                  />
                  <input
                    placeholder="Contact phone"
                    value={row.contact_phone}
                    onChange={(e) => updateRow(idx, "contact_phone", e.target.value)}
                    style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
                  />
                </div>

                <textarea
                  placeholder="Store remarks / feedback"
                  value={row.remarks}
                  onChange={(e) => updateRow(idx, "remarks", e.target.value)}
                  rows={3}
                  style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
                />
              </div>
            ))}
          </div>
        </div>

        <textarea
          placeholder="General Feedback (optional)"
          value={generalFeedback}
          onChange={(e) => setGeneralFeedback(e.target.value)}
          rows={3}
          style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
        />

        <button
          disabled={loading || !canSubmit}
          style={{
            padding: 12,
            borderRadius: 10,
            border: "none",
            fontWeight: 900,
            cursor: loading || !canSubmit ? "not-allowed" : "pointer",
            opacity: loading || !canSubmit ? 0.6 : 1,
          }}
        >
          {loading ? "Submitting..." : "Submit Report"}
        </button>

        {msg ? <div style={{ color: msg.toLowerCase().includes("fail") ? "crimson" : "#555" }}>{msg}</div> : null}
      </form>
    </div>
  );
}
