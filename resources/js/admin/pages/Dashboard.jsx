import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_categories: 0,
    total_products: 0,
    pending_applies: 0,
    pending_delivers: 0,
    completed_delivers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Admin token kontrolü
    const adminToken = localStorage.getItem('admin_token');
    const adminData = localStorage.getItem('admin');

    if (!adminToken || !adminData) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin');
      navigate('/admin/login');
      return;
    }

    try {
      const parsedAdmin = JSON.parse(adminData);
      if (!parsedAdmin || !parsedAdmin.name) {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin');
        navigate('/admin/login');
        return;
      }
    } catch (error) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin');
      navigate('/admin/login');
      return;
    }

    fetchStats();
  }, [navigate]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const response = await axios.get('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (error) {
      console.error('İstatistikler yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="overflow-x-hidden">
      <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 lg:mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6 mb-6 lg:mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Kategoriler</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total_categories}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Ürünler</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total_products}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Bekleyen Başvurular</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pending_applies}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Yoldaki Teslimatlar</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.pending_delivers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Tamamlanan Teslimatlar</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.completed_delivers}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-4 lg:p-6">
        <h2 className="text-lg lg:text-xl font-semibold mb-4">Hızlı İşlemler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a href="/admin/products" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <h3 className="font-medium text-gray-900">Ürün Ekle</h3>
            <p className="text-sm text-gray-600">Yeni ürün ekleyin</p>
          </a>
          <a href="/admin/drivers" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <h3 className="font-medium text-gray-900">Başvuruları İncele</h3>
            <p className="text-sm text-gray-600">Şoför başvurularını kontrol edin</p>
          </a>
          <a href="/admin/scan" className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <h3 className="font-medium text-gray-900">Mal Kabul</h3>
            <p className="text-sm text-gray-600">QR kod ile teslimat onaylayın</p>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
