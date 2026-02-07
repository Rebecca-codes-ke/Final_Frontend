import React, { useMemo } from "react";

export default function StoresFromSales({ sales = [] }) {
  const stores = useMemo(() => {
    const map = new Map();
    for (const s of sales) {
      const name = (s.store_name || "").trim();
      if (!name) continue;
      if (!map.has(name)) map.set(name, []);
      map.get(name).push(s);
    }
    return Array.from(map.entries()).map(([store, items]) => ({
      store,
      total: items.reduce((sum, x) => sum + Number(x.amount || 0), 0),
      lastNote: items[0]?.delivery_notes || "",
      count: items.length,
    }));
  }, [sales]);

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>Stores for Delivery (from your sales)</h3>
      {stores.length === 0 ? (
        <div style={{ color: "#666" }}>No sales recorded yet.</div>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {stores.map((s) => (
            <div key={s.store} style={{ border: "1px solid #eee", borderRadius: 10, padding: 10 }}>
              <div style={{ fontWeight: 800 }}>{s.store}</div>
              <div style={{ color: "#555", marginTop: 4 }}>
                Orders: {s.count} • Total: {Number(s.total).toLocaleString("en-KE")} KES
              </div>
              {s.lastNote ? <div style={{ color: "#777", marginTop: 4 }}>Note: {s.lastNote}</div> : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
