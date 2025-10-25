import React from "react";
import { Routes, Route } from "react-router-dom";
import FrontendRoutes from "../frontend/FrontendRoutes";
import AdminRoutes from "../admin/AdminRoutes";

function App() {
    return React.createElement(
        "div",
        { className: "min-h-screen bg-gray-50" },
        React.createElement(
            Routes,
            null,
            React.createElement(Route, {
                path: "/admin/*",
                element: React.createElement(AdminRoutes, null),
            }),
            React.createElement(Route, {
                path: "/*",
                element: React.createElement(FrontendRoutes, null),
            })
        )
    );
}

export default App;
