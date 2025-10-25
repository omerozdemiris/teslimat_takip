import React, { useState, useEffect } from 'react';
import axios from 'axios';

function DriversPage() {
  const [drivers, setDrivers] = useState([]);
  const [applies, setApplies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const [driversRes, appliesRes] = await Promise.all([
        axios.get('/api/admin/drivers', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/admin/applies', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setDrivers(driversRes.data);
      setApplies(appliesRes.data);
    } catch (error) {
      console.error('Veriler yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (applyId) => {
    try {
      const token = localStorage.getItem('admin_token');
      await axios.post(`/api/admin/applies/${applyId}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (error) {
      alert('Onaylama işlemi başarısız');
    }
  };

  const handleReject = async (applyId) => {
    try {
      const token = localStorage.getItem('admin_token');
      await axios.post(`/api/admin/applies/${applyId}/reject`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (error) {
      alert('Reddetme işlemi başarısız');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Yükleniyor...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Taşımacılar</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Başvuru Listesi</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Şoför</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Telefon</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plaka</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {applies.map(apply => (
                <tr key={apply.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {apply.driver.name} {apply.driver.surname}
                    </div>
                    <div className="text-sm text-gray-500">{apply.driver.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {apply.driver.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {apply.driver.license_plate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${apply.status === 0 ? 'bg-yellow-100 text-yellow-800' :
                      apply.status === 1 ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                      {apply.status === 0 ? 'Beklemede' : apply.status === 1 ? 'Onaylandı' : 'Reddedildi'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {apply.status === 0 && (
                      <div className="space-x-2">
                        <button
                          onClick={() => handleApprove(apply.id)}
                          className="text-green-600 hover:text-green-900"
                        >
                          Onayla
                        </button>
                        <button
                          onClick={() => handleReject(apply.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Reddet
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DriversPage;
