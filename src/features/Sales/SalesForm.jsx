// frontend/src/pages/sales/SalesForm.jsx
import React, { useEffect, useMemo, useState } from "react";
import client from "../../api/client";


function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function SalesForm({ onCreated }) {
  const [stores, setStores] = useState([]);
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    date: todayISO(),
    store: "",   // keep as string in UI, convert to number when submitting
    product: "", // keep as string in UI, convert to number when submitting
    quantity: 1,
  });

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const selectedProduct = useMemo(() => {
    return products.find((p) => String(p.id) === String(form.product));
  }, [products, form.product]);

  // Adjust to your backend product fields
  const unitPrice = Number(
    selectedProduct?.price ?? selectedProduct?.selling_price ?? 0
  );

  const total = useMemo(() => {
    const qty = Number(form.quantity || 0);
    const price = Number(unitPrice || 0);
    const t = qty * price;
    return Number.isFinite(t) ? t : 0;
  }, [form.quantity, unitPrice]);

  // Load stores
  useEffect(() => {
    (async () => {
      try {
        const res = await client.get("/stores/");
        setStores(Array.isArray(res.data) ? res.data : res.data?.results || []);
      } catch (e) {
        setMsg(
          e?.response?.data
            ? JSON.stringify(e.response.data, null, 2)
            : "Failed to load stores."
        );
      }
    })();
  }, []);

  // Load products
  useEffect(() => {
    (async () => {
      try {
        const res = await client.get("/products/");
        setProducts(Array.isArray(res.data) ? res.data : res.data?.results || []);
      } catch (e) {
        setMsg(
          e?.response?.data
            ? JSON.stringify(e.response.data, null, 2)
            : "Failed to load products."
        );
      }
    })();
  }, []);

  async function submit(e) {
    e.preventDefault();
    setMsg("");

    // ✅ force required fields
    const date = form.date || todayISO();
    const storeId = Number(form.store);
    const productId = Number(form.product);
    const qty = Number(form.quantity);

    if (!date) return setMsg("Date is required.");
    if (!storeId) return setMsg("Please select a store.");
    if (!productId) return setMsg("Please select a product.");
    if (!qty || qty < 1) return setMsg("Quantity must be at least 1.");
    if (!unitPrice) return setMsg("Product has no price set on backend.");

    setLoading(true);

    try {
      const payload = {
  date: new Date().toISOString().slice(0, 10), // ✅ required
  store: Number(storeId),
  product: Number(productId), // ✅ MUST be ID, not name
  quantity: Number(quantity),
};

    console.log("SENDING PAYLOAD TO /sales/:", payload, {
     types: {
    date: typeof payload.date,
    store: typeof payload.store,
    product: typeof payload.product,
    quantity: typeof payload.quantity,
    },
  });

      await client.post("/sales/", payload);

      setMsg("✅ Sale recorded.");
      setForm({ date: todayISO(), store: "", product: "", quantity: 1 });
      onCreated?.();
    } catch (e2) {
      const data = e2?.response?.data;
      setMsg(data ? JSON.stringify(data, null, 2) : (e2?.message || "Request failed."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
      <h3 style={{ marginTop: 0 }}>Record Sale</h3>

      <form onSubmit={submit} style={{ display: "grid", gap: 10 }}>
        <label>Date</label>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
          required
          style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
        />


      <label htmlFor="store">Store</label>
      <select
          id="store"
          name="store"
          value={form.store}
          onChange={(e) => setForm((p) => ({ ...p, store: e.target.value }))}
          required
          style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
>
          <option value="">Select store</option>
          {stores.map((s) => (
            <option key={s.id} value={String(s.id)}>
              {s.name} {s.contact_number ? `(${s.contact_number})` : "(no contact)"}
        </option>
      ))}
      </select>

        <label>Product</label>
        <select
          value={form.product}
          onChange={(e) => setForm((p) => ({ ...p, product: e.target.value }))}
          required
          style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
        >
          <option value="">Select product</option>
          {products.map((p) => (
            <option key={p.id} value={String(p.id)}>
              {p.name || p.title || p.sku || `Product #${p.id}`}
            </option>
          ))}
        </select>

        <label>Quantity</label>
        <input
          type="number"
          min={1}
          value={form.quantity}
          onChange={(e) => setForm((p) => ({ ...p, quantity: e.target.value }))}
          required
          style={{ padding: 10, borderRadius: 10, border: "1px solid #ccc" }}
        />

        <div style={{ fontWeight: 800 }}>
          Unit Price: Ksh {Number(unitPrice || 0).toLocaleString()} <br />
          Total: Ksh {Number(total || 0).toLocaleString()}
        </div>

        <button
          disabled={loading}
          style={{
            padding: 12,
            borderRadius: 10,
            border: "none",
            fontWeight: 800,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Saving..." : "Save Sale"}
        </button>

        {msg ? <div style={{ color: "#555", whiteSpace: "pre-wrap" }}>{msg}</div> : null}
      </form>
    </div>
  );
}
