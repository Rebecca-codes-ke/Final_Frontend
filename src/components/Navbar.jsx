import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div
      style={{
        borderBottom: "1px solid #eee",
        padding: "12px 16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: "system-ui",
      }}
    >
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <strong>Merchandising</strong>
        <Link to="/" style={{ textDecoration: "none" }}>Home</Link>
        {user?.role === "admin" ? (
          <Link to="/admin" style={{ textDecoration: "none" }}>Admin</Link>
        ) : (
          <Link to="/merch" style={{ textDecoration: "none" }}>My Dashboard</Link>
        )}
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {user ? <span style={{ color: "#555" }}>Hi, {user.username}</span> : null}
        {user ? (
          <button
            onClick={() => {
              logout();
              navigate("/", { replace: true });
            }}
            style={{ padding: "8px 10px", borderRadius: 10, border: "1px solid #ddd", cursor: "pointer" }}
          >
            Logout
          </button>
        ) : null}
      </div>
    </div>
  );
}
