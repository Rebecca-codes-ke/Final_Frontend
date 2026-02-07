import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export default function RequireRole({ allowed = [], adminOnlyUsernames = [] }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  const roleOk = allowed.length === 0 || allowed.includes(user.role);

  // If adminOnlyUsernames is provided, restrict admin access to those usernames
  const nameOk =
    adminOnlyUsernames.length === 0 ||
    adminOnlyUsernames.map((x) => x.toLowerCase()).includes(String(user.username).toLowerCase());

  if (!roleOk || !nameOk) return <Navigate to="/unauthorized" replace />;

  return <Outlet />;
}
