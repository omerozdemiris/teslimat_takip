import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

function AdminLayout() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Admin bilgisi ve token kontrolü
    const adminData = localStorage.getItem('admin');
    const adminToken = localStorage.getItem('admin_token');

    if (!adminData || !adminToken) {
      // Admin bilgisi veya token yoksa login sayfasına yönlendir
      localStorage.removeItem('admin');
      localStorage.removeItem('admin_token');
      navigate('/admin/login');
      return;
    }

    try {
      const parsedAdmin = JSON.parse(adminData);
      if (!parsedAdmin || !parsedAdmin.name) {
        // Admin bilgisi geçersizse temizle ve login'e yönlendir
        localStorage.removeItem('admin');
        localStorage.removeItem('admin_token');
        navigate('/admin/login');
        return;
      }
      setAdmin(parsedAdmin);
    } catch (error) {
      // JSON parse hatası durumunda temizle ve login'e yönlendir
      localStorage.removeItem('admin');
      localStorage.removeItem('admin_token');
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin');
    window.location.href = '/admin';
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const navigationItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/drivers', label: 'Taşımacılar', icon: '🚛' },
    { path: '/admin/categories', label: 'Kategoriler', icon: '📂' },
    { path: '/admin/products', label: 'Ürünler', icon: '📦' },
    { path: '/admin/deliveries', label: 'Teslimatlar', icon: '🚚' },
    { path: '/admin/delivery-history', label: 'Geçmiş Teslimatlar', icon: '📋' },
    { path: '/admin/scan', label: 'Mal Kabul', icon: '📱' },
  ];

  // Admin bilgisi yüklenene kadar loading göster
  if (!admin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Desktop Header */}
      <nav className="bg-white shadow-lg hidden lg:block">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/admin" className="text-xl font-bold text-gray-900">
                {admin.name}
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              {navigationItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-gray-600 hover:text-black px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-black px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Çıkış
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:hidden ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
        <div className="flex items-center justify-between h-16 px-6 border-b">
          <Link to="/admin" className="text-xl font-bold text-gray-900">
            {admin.name}
          </Link>
          <button
            onClick={closeSidebar}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors"
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-3 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 hover:text-red-700 transition-colors"
            >
              <span className="mr-3 text-lg">🚪</span>
              Çıkış
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Top Navigation */}
      <nav className="bg-white shadow-sm border-b lg:hidden">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={toggleSidebar}
                className="text-gray-500 hover:text-gray-700 focus:outline-none focus:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <Link to="/admin" className="ml-4 text-lg font-semibold text-gray-900">
                Admin Panel
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="p-4 max-w-7xl mx-auto lg:p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
