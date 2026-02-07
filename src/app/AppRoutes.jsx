import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";

import RequireAuth from "../auth/RequireAuth";
import RequireRole from "../auth/RequireRole";

import AdminLayout from "../pages/admin/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AddMerchandiser from "../pages/admin/AddMerchandiser";

import TotalSalesDetails from "../pages/admin/TotalSalesDetails";
import TopMerchandiserDetails from "../pages/admin/TopMerchandiserDetails";
import PaidOrdersDetails from "../pages/admin/PaidOrdersDetails";
import PendingOrdersDetails from "../pages/admin/PendingOrdersDetails";

import MerchLayout from "../pages/merch/MerchLayout";
import MerchDashboard from "../pages/merch/MerchDashboard";
import SalesEntry from "../pages/merch/SalesEntry";
import SalesRecords from "../pages/merch/SalesRecords";
import DailyReports from "../pages/merch/DailyReports";
import DailyReportHistory from "../features/reports/DailyReportHistory";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* ✅ Admin */}
      <Route element={<RequireRole allowed={["admin"]} adminOnlyUsernames={["Rebecca"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="add-merchandiser" element={<AddMerchandiser />} />

          <Route path="total-sales" element={<TotalSalesDetails />} />
          <Route path="top-merchandiser" element={<TopMerchandiserDetails />} />
          <Route path="paid-orders" element={<PaidOrdersDetails />} />
          <Route path="pending-orders" element={<PendingOrdersDetails />} />
        </Route>
      </Route>

      {/* ✅ Merch */}
      <Route element={<RequireAuth />}>
        <Route path="/merch" element={<MerchLayout />}>
          <Route index element={<MerchDashboard />} />
          <Route path="sales-entry" element={<SalesEntry />} />
          <Route path="sales-records" element={<SalesRecords />} />
          <Route path="daily-reports" element={<DailyReports />} />
          <Route path="daily-report-history" element={<DailyReportHistory />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
