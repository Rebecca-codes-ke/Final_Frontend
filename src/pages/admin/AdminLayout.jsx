// import { Outlet, useNavigate } from "react-router-dom";
// import { useAuth } from "../../auth/AuthProvider";

// export default function AdminLayout() {
//   const { user, logout } = useAuth();
//   const nav = useNavigate();

//   return (
//     <div>
//       <div style={{ padding: 12, borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between" }}>
//         <strong>Admin Panel</strong>
//         <div>
//           <span style={{ marginRight: 10 }}>Logged in: {user?.username}</span>
//           <button onClick={() => { logout(); nav("/login", { replace: true }); }}>
//             Logout
//           </button>
//         </div>
//       </div>
//       <div style={{ padding: 16 }}>
//         <Outlet />
//       </div>
//     </div>
//   );
// }

import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";
import SBLayout from "../../components/SBLayout";

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const links = [
    { to: "/admin", label: "Dashboard", end: true },
    { to: "/admin/add-merchandiser", label: "Add Merchandiser" },
  ];

  return (
    <SBLayout
      brand="Foxtrot UC Admin"
      userLabel={user?.username}
      links={links}
      topRight={
        <>
          <span style={{ color: "var(--sb-text)", fontSize: 14 }}>Hi, {user?.username}</span>
          <button
            onClick={() => {
              logout();
              nav("/login", { replace: true });
            }}
            style={{
              padding: "8px 12px",
              borderRadius: 10,
              border: "1px solid var(--sb-border)",
              background: "#fff",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            Logout
          </button>
        </>
      }
    >
      <Outlet />
    </SBLayout>
  );
}
