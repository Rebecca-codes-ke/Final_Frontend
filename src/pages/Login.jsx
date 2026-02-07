import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // signup toggle + form
  const [showSignup, setShowSignup] = useState(false);
  const [signup, setSignup] = useState({ username: "", password: "" });
  const [signupMsg, setSignupMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const u = await login(form);
      const from = location.state?.from;
      if (from) return navigate(from, { replace: true });

      const isAdmin = String(u?.role).toLowerCase() === "admin";
      navigate(isAdmin ? "/admin" : "/merch", { replace: true });
    } catch (error) {
      setErr(error?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  function onSignup(e) {
  e.preventDefault();
  setSignupMsg("");

  if (!signup.username.trim()) return setSignupMsg("Username is required.");
  if (!signup.password.trim()) return setSignupMsg("Password is required.");

  setSignupMsg("Request submitted. Admin will create the account.");

  // reset form
  setSignup({ username: "", password: "" });

  // auto-close signup and return to login
  setTimeout(() => {
    setShowSignup(false);
    setSignupMsg("");
  }, 1200);
}

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 24,
        background: "#f8f9fc",
      }}
    >
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div
          style={{
            background: "#fff",
            border: "1px solid #e3e6f0",
            borderRadius: 12,
            padding: 20,
          }}
        >
          <h2 style={{ marginTop: 0 }}>Merchandising System</h2>
          <p style={{ marginTop: -8, color: "#5a5c69" }}>
            Admin & Merchandisers sign in here.
          </p>

          {err && (
            <div
              style={{
                background: "#ffe8e8",
                border: "1px solid #ffb3b3",
                padding: 10,
                borderRadius: 10,
                marginBottom: 12,
              }}
            >
              {err}
            </div>
          )}

          {/* LOGIN FORM */}
          <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
            <div style={{ display: "grid", gap: 6 }}>
              <label>Username</label>
              <input
                value={form.username}
                onChange={(e) =>
                  setForm((p) => ({ ...p, username: e.target.value }))
                }
                autoComplete="username"
                required
                style={{
                  padding: 10,
                  borderRadius: 10,
                  border: "1px solid #e3e6f0",
                }}
              />
            </div>

            <div style={{ display: "grid", gap: 6 }}>
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm((p) => ({ ...p, password: e.target.value }))
                }
                autoComplete="current-password"
                required
                style={{
                  padding: 10,
                  borderRadius: 10,
                  border: "1px solid #e3e6f0",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: 12,
                borderRadius: 12,
                border: "none",
                cursor: "pointer",
                fontWeight: 800,
                background: "#1f6feb",
                color: "#fff",
              }}
            >
              {loading ? "Signing in..." : "Login"}
            </button>

            <div style={{ fontSize: 12, color: "#5a5c69" }}>
              Merchandisers only see their own reports.
            </div>
          </form>

          {/* TOGGLE SIGNUP */}
          <button
            onClick={() => setShowSignup((s) => !s)}
            style={{
              marginTop: 16,
              width: "100%",
              background: "transparent",
              border: "none",
              color: "#1f6feb",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {showSignup ? "Hide request form" : "Request an account"}
          </button>

          {/* SIGNUP FORM */}
          {showSignup && (
            <form
              onSubmit={onSignup}
              style={{ marginTop: 12, display: "grid", gap: 10 }}
            >
              {signupMsg && (
                <div
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: "1px solid #e3e6f0",
                  }}
                >
                  {signupMsg}
                </div>
              )}

              <input
                placeholder="Username"
                value={signup.username}
                onChange={(e) =>
                  setSignup((p) => ({ ...p, username: e.target.value }))
                }
                style={{
                  padding: 10,
                  borderRadius: 10,
                  border: "1px solid #e3e6f0",
                }}
              />

              <input
                type="password"
                placeholder="Create password"
                value={signup.password}
                onChange={(e) =>
                  setSignup((p) => ({ ...p, password: e.target.value }))
                }
                style={{
                  padding: 10,
                  borderRadius: 10,
                  border: "1px solid #e3e6f0",
                }}
              />

              <button
                type="submit"
                style={{
                  padding: 10,
                  borderRadius: 10,
                  border: "1px solid #e3e6f0",
                  background: "#fff",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                Submit request
              </button>

              <div style={{ fontSize: 12, color: "#5a5c69" }}>
                Admin approval required.
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
