import React, { useState } from "react";
import client from "../../api/client";

export default function AddMerchandiser() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");

  async function onCreate(e) {
    e.preventDefault();
    setMsg("");

    if (!form.username.trim()) return setMsg("Username is required.");
    if (!form.password.trim()) return setMsg("Password is required.");

    try {
      await client.post("/users/register/", {
        username: form.username,
        password: form.password,
      });

      setMsg("✅ Merchandiser account created successfully.");
      setForm({ username: "", password: "" });
    } catch (err) {
      const errorMsg =
        err?.response?.data?.detail ||
        err?.response?.data?.username?.[0] ||
        err?.message ||
        "Failed to create merchandiser.";

      setMsg(`❌ ${errorMsg}`);
    }
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h1 style={{ margin: 0, fontSize: 34 }}>Add Merchandiser</h1>
        <div style={{ color: "var(--sb-text)" }}>Admin</div>
      </div>

      <div style={{ background: "#fff", border: "1px solid var(--sb-border)", borderRadius: 12, padding: 16 }}>
        <div style={{ fontWeight: 800, marginBottom: 10 }}>Create merchandiser account</div>

        {msg ? (
          <div style={{ padding: 10, borderRadius: 10, border: "1px solid var(--sb-border)", marginBottom: 12 }}>
            {msg}
          </div>
        ) : null}

        <form onSubmit={onCreate} style={{ display: "grid", gap: 12, maxWidth: 520 }}>
          <div style={{ display: "grid", gap: 6 }}>
            <label>Username</label>
            <input
              value={form.username}
              onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
              style={{ padding: 10, borderRadius: 10, border: "1px solid var(--sb-border)" }}
              placeholder="e.g. Joy"
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              style={{ padding: 10, borderRadius: 10, border: "1px solid var(--sb-border)" }}
              placeholder="Set temporary password"
            />
          </div>

          <button
            type="submit"
            style={{
              padding: 12,
              borderRadius: 12,
              border: "none",
              background: "#1f6feb",
              color: "#fff",
              fontWeight: 800,
              cursor: "pointer",
              width: 220,
            }}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
