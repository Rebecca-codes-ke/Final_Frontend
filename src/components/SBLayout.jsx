// src/components/SBLayout.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function SBLayout({ brand = "Foxtrot UC", userLabel, links = [], topRight, children }) {
  return (
    <div className="sb-app">
      {/* Sidebar */}
      <aside className="sb-sidebar">
        <div className="sb-brand">{brand}</div>

        <div className="sb-section-label">CORE</div>
        <nav className="sb-nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={!!l.end}
              className={({ isActive }) => "sb-link" + (isActive ? " active" : "")}
            >
              <span className="sb-dot" />
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="sb-sidebar-footer">
          <div className="sb-muted">Logged in as:</div>
          <div className="sb-strong">{userLabel || "—"}</div>
        </div>
      </aside>

      {/* Main */}
      <div className="sb-main">
        {/* Topbar */}
        <header className="sb-topbar">
          <div className="sb-topbar-left">
            <button className="sb-icon-btn" type="button" aria-label="Menu">
              ☰
            </button>
            <div className="sb-top-title">Dashboard</div>
          </div>

          <div className="sb-topbar-right">
            <div className="sb-top-actions">{topRight}</div>
          </div>
        </header>

        <main className="sb-content">{children}</main>
      </div>
    </div>
  );
}
