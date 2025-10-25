import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import AdminLayout from "./components/AdminLayout";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import DriversPage from "./pages/DriversPage";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";
import DeliveriesPage from "./pages/DeliveriesPage";
import DeliveryHistoryPage from "./pages/DeliveryHistoryPage";
import ScanPage from "./pages/ScanPage";

function ProtectedAdminRoute() {
    const token = localStorage.getItem("admin_token");
    const adminData = localStorage.getItem("admin");

    if (!token || !adminData) {
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin");
        return <Navigate to="/admin/login" replace />;
    }

    try {
        const parsedAdmin = JSON.parse(adminData);
        if (!parsedAdmin || !parsedAdmin.name) {
            localStorage.removeItem("admin_token");
            localStorage.removeItem("admin");
            return <Navigate to="/admin/login" replace />;
        }
    } catch (error) {
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin");
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <AdminLayout>
            <Outlet />
        </AdminLayout>
    );
}

function AdminRoutes() {
    return (
        <Routes>
            <Route path="login" element={<AdminLogin />} />
            <Route path="/*" element={<ProtectedAdminRoute />}>
                <Route index element={<Dashboard />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="drivers" element={<DriversPage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="categories" element={<CategoriesPage />} />
                <Route path="deliveries" element={<DeliveriesPage />} />
                <Route path="delivery-history" element={<DeliveryHistoryPage />} />
                <Route path="scan" element={<ScanPage />} />
            </Route>
        </Routes>
    );
}

export default AdminRoutes;
