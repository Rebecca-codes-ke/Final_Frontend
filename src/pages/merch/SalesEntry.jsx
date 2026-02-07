import React, { useEffect, useMemo, useState } from "react";
import client from "../../api/client";
import { formatKES } from "../../utils/money";
import { salesApi } from "../../api/salesApi";
import { storesApi } from "../../api/storesApi";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function emptyLine() {
  return { product_id: "", qty: "", price: "", product_label: "" };
}

export default function SalesEntry() {
  const [storeText, setStoreText] = useState("");
  const [stores, setStores] = useState([]);

  const [date, setDate] = useState(todayISO());

  const [products, setProducts] = useState([]);
  const [lines, setLines] = useState([emptyLine()]);

  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  // load stores
  async function refreshStores() {
    const data = await storesApi.list();
    const rows = Array.isArray(data) ? data : data.results || [];
    setStores(rows);
    return rows;
  }

  useEffect(() => {
    (async () => {
      try {
        await refreshStores();
      } catch (e) {
        setMsg(e.message || "Failed to load stores.");
      }
    })();
  }, []);

  // load products
  useEffect(() => {
    (async () => {
      try {
        const res = await client.get("/products/");
        const rows = Array.isArray(res.data) ? res.data : res.data?.results || [];
        setProducts(rows);
      } catch (e) {
        setMsg("Failed to load products.");
      }
    })();
  }, []);

  const selectedStore = useMemo(() => {
    const t = storeText.trim().toLowerCase();
    if (!t) return null;

    // match by name only or "Name (contact)" label
    return (
      stores.find((s) => String(s.name || "").toLowerCase() === t) ||
      stores.find((s) => `${s.name} (${s.contact_number || "no contact"})`.toLowerCase() === t) ||
      null
    );
  }, [storeText, stores]);

  const total = useMemo(() => {
    return lines.reduce((sum, l) => {
      const qty = Number(l.qty) || 0;
      const price = Number(l.price) || 0;
      return sum + qty * price;
    }, 0);
  }, [lines]);

  function updateLine(i, patch) {
    setLines((prev) => prev.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  }

  // ✅ Create store if not exists
  async function getOrCreateStoreId() {
    const name = storeText.trim();
    if (!name) throw new Error("Please enter a store name.");

    // If store exists already, use it
    if (selectedStore?.id) return selectedStore.id;

    // Otherwise create it
    try {
      // ✅ Adjust payload based on your Store model fields
      // If your backend requires contact_number, set it "" or add a separate input.
      const created = await storesApi.create({
        name,
        contact_number: "", // remove if not needed
      });

      const newStore = created?.data || created; // depending on your storesApi wrapper
      const newId = newStore?.id;

      if (!newId) {
        // fallback refresh and find
        const rows = await refreshStores();
        const found = rows.find((s) => String(s.name || "").toLowerCase() === name.toLowerCase());
        if (found?.id) return found.id;
        throw new Error("Store created but could not be found. Refresh and try again.");
      }

      // refresh list so next time it appears in suggestions
      await refreshStores();
      return newId;
    } catch (e) {
      // common: 403 permission, 400 validation error
      const detail =
        e?.response?.data?.detail ||
        (typeof e?.response?.data === "object" ? JSON.stringify(e.response.data) : "") ||
        e.message;

      throw new Error(detail || "Failed to create store.");
    }
  }

  async function onSave() {
    setMsg("");

    if (!date) return setMsg("Please select a date.");

    for (const l of lines) {
      const productPk = parseInt(l.product_id, 10);
      if (!productPk) return setMsg("Choose product for each line (pick from suggestions).");
      if (!l.qty || Number(l.qty) < 1) return setMsg("Quantity must be at least 1.");
    }

    setSaving(true);
    try {
      const storeId = await getOrCreateStoreId();

      for (const l of lines) {
        const productPk = parseInt(l.product_id, 10);

        await salesApi.create({
          date,
          store: parseInt(storeId, 10),
          product: productPk,
          quantity: parseInt(l.qty, 10),
        });
      }

      setMsg(" Sale saved successfully.");
      setStoreText("");
      setDate(todayISO());
      setLines([emptyLine()]);
    } catch (e) {
      setMsg(e.message || "Failed to save sale.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 900 }}>
      <h2 style={{ margin: 0 }}>Record Sale</h2>

      {msg ? (
        <div style={{ padding: 10, border: "1px solid #ddd", borderRadius: 10, whiteSpace: "pre-wrap" }}>
          {msg}
        </div>
      ) : null}

      <div style={{ display: "grid", gap: 8 }}>
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ padding: 10 }} required />
      </div>

      {/* Store: type anything + suggestions */}
      <div style={{ display: "grid", gap: 8 }}>
        <label>Store</label>

        <input
          list="stores_list"
          value={storeText}
          onChange={(e) => setStoreText(e.target.value)}
          style={{ padding: 10 }}
          placeholder="Type store name e.g. Quinns Liquor"
        />

        <datalist id="stores_list">
          {stores.map((s) => (
            <option key={s.id} value={s.name} />
          ))}
        </datalist>

        <div style={{ fontSize: 12, color: "#666" }}>
          {selectedStore?.id ? " Existing store selected." : "🆕 New store will be created on Save if it doesn't exist."}
        </div>
      </div>

      <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 10 }}>Products</div>

        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr auto",
              gap: 10,
              marginBottom: 10,
            }}
          >
            {/* ✅ Product search */}
            <div style={{ display: "grid", gap: 6 }}>
              <input
                list={`products_list_${i}`}
                value={l.product_label || ""}
                onChange={(e) => {
                  const val = e.target.value;

                  const match = products.find((p) => {
                    const label = `${p.name || p.title || p.sku || `Product #${p.id}`} — #${p.id}`;
                    return label === val;
                  });

                  if (match) {
                    updateLine(i, {
                      product_id: String(match.id),
                      product_label: `${match.name || match.title || match.sku || `Product #${match.id}`} — #${match.id}`,
                    });
                  } else {
                    updateLine(i, { product_id: "", product_label: val });
                  }
                }}
                style={{ padding: 10 }}
                placeholder="Type product name..."
              />

              <datalist id={`products_list_${i}`}>
                {products.map((p) => {
                  const label = `${p.name || p.title || p.sku || `Product #${p.id}`} — #${p.id}`;
                  return <option key={p.id} value={label} />;
                })}
              </datalist>
            </div>

            <input
              type="number"
              value={l.qty === "" ? "" : l.qty}
              onChange={(e) => updateLine(i, { qty: e.target.value })}
              style={{ padding: 10 }}
              placeholder="Qty"
              min="1"
            />

            <input
              type="number"
              value={l.price === "" ? "" : l.price}
              onChange={(e) => updateLine(i, { price: e.target.value })}
              style={{ padding: 10 }}
              placeholder="Amount (optional)"
              min="0"
            />

            <button onClick={() => setLines((p) => p.filter((_, idx) => idx !== i))} disabled={lines.length === 1}>
              Remove
            </button>
          </div>
        ))}

        <button onClick={() => setLines((p) => [...p, emptyLine()])} style={{ marginTop: 8 }}>
          + Add Product
        </button>

        <div style={{ marginTop: 16, fontWeight: 800, fontSize: 18 }}>
          Total: {formatKES(total)}
        </div>
      </div>

      <button onClick={onSave} disabled={saving} style={{ padding: 12, fontWeight: 800 }}>
        {saving ? "Saving..." : "Save Sale"}
      </button>
    </div>
  );
}
