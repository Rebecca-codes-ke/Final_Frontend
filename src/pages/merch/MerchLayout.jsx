// import React from "react";
// import { Outlet, useNavigate } from "react-router-dom";
// import { useAuth } from "../../auth/AuthProvider";
// import SBLayout from "../../components/SBLayout";

// export default function MerchLayout() {
//   const { user, logout } = useAuth();
//   const nav = useNavigate();

//   const links = [
//     { to: "/merch", label: "Dashboard", end: true },
//     { to: "/merch/sales-entry", label: "Record Sale" },
//     { to: "/merch/sales-records", label: "Recorded Sales" },
//     { to: "/merch/delivery", label: "Stores for Delivery" },

//     { to: "/merch/daily-reports", label: "Daily Reports" },
//     { to: "/merch/daily-reports-history", label: "Daily Reports History" },
//   ];

//   return (
//     <SBLayout
//       brand="Foxtrot UC Merch"
//       userLabel={user?.username}
//       links={links}
//       topRight={
//         <>
//           <span style={{ color: "var(--sb-text)", fontSize: 14 }}>Hi, {user?.username}</span>
//           <button
//             onClick={() => {
//               logout();
//               nav("/login", { replace: true });
//             }}
//             style={{
//               padding: "8px 12px",
//               borderRadius: 10,
//               border: "1px solid var(--sb-border)",
//               background: "#fff",
//               cursor: "pointer",
//               fontWeight: 700,
//             }}
//           >
//             Logout
//           </button>
//         </>
//       }
//     >
//       <Outlet />
//     </SBLayout>
//   );
// }

// src/pages/merch/MerchLayout.jsx
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";
import SBLayout from "../../components/SBLayout";

export default function MerchLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const links = [
    { to: "/merch", label: "Dashboard", end: true },
    { to: "/merch/sales-entry", label: "Record Sale" },
    { to: "/merch/sales-records", label: " Total Sales" },

    // ✅ NEW
    { to: "/merch/daily-reports", label: "Daily Reports" },
    { to: "/merch/daily-report-history", label: "Reports History" },
  ];

  return (
    <SBLayout
      brand="Foxtrot UC Merch"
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
