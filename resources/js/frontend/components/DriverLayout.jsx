import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

function DriverLayout() {
    const navigate = useNavigate();
    const [driver, setDriver] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const driverData = localStorage.getItem('driver');
        const driverToken = localStorage.getItem('driver_token');

        if (!driverData || !driverToken) {
            localStorage.removeItem('driver');
            localStorage.removeItem('driver_token');
            navigate('/login');
            return;
        }

        try {
            const parsedDriver = JSON.parse(driverData);
            if (!parsedDriver || !parsedDriver.name) {
                localStorage.removeItem('driver');
                localStorage.removeItem('driver_token');
                navigate('/login');
                return;
            }
            setDriver(parsedDriver);
        } catch (error) {
            localStorage.removeItem('driver');
            localStorage.removeItem('driver_token');
            navigate('/login');
        }
    }, [navigate]);

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    const navigationItems = [
        { path: '/driver/delivery', label: 'Teslimat Yönetimi', icon: '🚚' },
        { path: '/driver/delivery-history', label: 'Geçmiş Teslimatlar', icon: '📋' },
    ];

    // Driver bilgisi yüklenene kadar loading göster
    if (!driver) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-gray-600">Yükleniyor...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile Sidebar */}
            <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
                <div className="fixed inset-0 bg-black bg-opacity-50" onClick={closeSidebar}></div>
                <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg">
                    <div className="p-6">
                        <div className="flex items-center justify-between mb-8">
                            <Link to="/driver/delivery" className="text-xl font-bold text-gray-900">
                                {driver.name} {driver.surname}
                            </Link>
                            <button
                                onClick={closeSidebar}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <nav className="space-y-2">
                            {navigationItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={closeSidebar}
                                    className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <span className="text-xl mr-3">{item.icon}</span>
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <button
                                onClick={() => {
                                    localStorage.removeItem('driver');
                                    localStorage.removeItem('driver_token');
                                    navigate('/');
                                }}
                                className="flex items-center w-full px-4 py-3 text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                            >
                                <span className="text-xl mr-3">🚪</span>
                                Çıkış Yap
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop Header */}
            <div className="hidden lg:block bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <Link to="/driver/delivery" className="text-xl font-bold text-gray-900">
                                {driver.name} {driver.surname}
                            </Link>
                        </div>

                        <nav className="flex space-x-8">
                            {navigationItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className="flex items-center px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
                                >
                                    <span className="text-lg mr-2">{item.icon}</span>
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <button
                            onClick={() => {
                                localStorage.removeItem('driver');
                                localStorage.removeItem('driver_token');
                                navigate('/');
                            }}
                            className="flex items-center px-3 py-2 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                        >
                            <span className="text-lg mr-2">🚪</span>
                            Çıkış
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Header */}
            <div className="lg:hidden bg-white shadow-sm border-b border-gray-200">
                <div className="px-4 py-3">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="text-gray-600 hover:text-gray-900"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <Link to="/driver/delivery" className="text-lg font-semibold text-gray-900">
                            {driver.name} {driver.surname}
                        </Link>
                        <div className="w-6"></div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="lg:pt-0">
                <Outlet />
            </main>
        </div>
    );
}

export default DriverLayout;
