import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import DriverLayout from "./components/DriverLayout";
import HomePage from "./pages/HomePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DeliveryPage from "./pages/DeliveryPage";
import DriverDeliveryHistoryPage from "./pages/DriverDeliveryHistoryPage";

function ProtectedDriverRoute() {
    const token = localStorage.getItem("driver_token");
    const driverData = localStorage.getItem("driver");

    if (!token || !driverData) {
        localStorage.removeItem("driver_token");
        localStorage.removeItem("driver");
        return <Navigate to="/login" replace />;
    }

    try {
        const parsedDriver = JSON.parse(driverData);
        if (!parsedDriver || !parsedDriver.name) {
            localStorage.removeItem("driver_token");
            localStorage.removeItem("driver");
            return <Navigate to="/login" replace />;
        }
    } catch (error) {
        localStorage.removeItem("driver_token");
        localStorage.removeItem("driver");
        return <Navigate to="/login" replace />;
    }

    return (
        <DriverLayout>
            <Outlet />
        </DriverLayout>
    );
}

function FrontendRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/driver/*" element={<ProtectedDriverRoute />}>
                <Route index element={<Navigate to="/driver/delivery" replace />} />
                <Route path="delivery" element={<DeliveryPage />} />
                <Route path="delivery-history" element={<DriverDeliveryHistoryPage />} />
            </Route>
        </Routes>
    );
}

export default FrontendRoutes;
