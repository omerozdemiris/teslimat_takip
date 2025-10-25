import React, { useState, useEffect } from 'react';
import axios from 'axios';

function DeliveryHistoryPage() {
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDelivery, setSelectedDelivery] = useState(null);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        fetchDeliveries();
    }, []);

    const fetchDeliveries = async () => {
        try {
            const token = localStorage.getItem('admin_token');
            const response = await axios.get('/api/admin/delivers/history', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDeliveries(response.data);
        } catch (error) {
            console.error('Teslimatlar yüklenemedi:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetails = (delivery) => {
        setSelectedDelivery(delivery);
        setShowDetails(true);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('tr-TR');
    };

    const getStatusBadge = (status) => {
        const statusMap = {
            1: { text: 'Tamamlandı', class: 'bg-green-100 text-green-800' },
            0: { text: 'Yolda', class: 'bg-yellow-100 text-yellow-800' }
        };

        const statusInfo = statusMap[status] || { text: 'Bilinmiyor', class: 'bg-gray-100 text-gray-800' };

        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.class}`}>
                {statusInfo.text}
            </span>
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-600">Yükleniyor...</div>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Geçmiş Teslimatlar</h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Tamamlanan Teslimatlar</h2>
                    <p className="text-sm text-gray-600 mt-1">
                        Toplam {deliveries.length} teslimat
                    </p>
                </div>

                {deliveries.length === 0 ? (
                    <div className="p-8 text-center">
                        <div className="text-gray-500 mb-4">
                            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Henüz teslimat yok</h3>
                        <p className="text-gray-500">Tamamlanan teslimatlar burada görünecek.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Teslimat ID
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Şoför
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Şirket
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Ürün Sayısı
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Durum
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Teslim Tarihi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        İşlemler
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {deliveries.map((delivery) => (
                                    <tr key={delivery.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            #{delivery.id}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {delivery.driver?.name || 'Bilinmiyor'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {delivery.driver?.company?.name || 'Bilinmiyor'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {delivery.delivered_products?.length || 0}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getStatusBadge(delivery.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {delivery.scanned_at ? formatDate(delivery.scanned_at) : '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => handleViewDetails(delivery)}
                                                className="text-blue-600 hover:text-blue-900 transition-colors"
                                            >
                                                Detayları Gör
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Detay Modal */}
            {showDetails && selectedDelivery && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-semibold text-gray-900">
                                    Teslimat Detayları - #{selectedDelivery.id}
                                </h3>
                                <button
                                    onClick={() => setShowDetails(false)}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="space-y-6">
                                {/* Genel Bilgiler */}
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <h4 className="font-semibold text-gray-900 mb-3">Genel Bilgiler</h4>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="font-medium text-gray-600">Şoför:</span>
                                            <p className="text-gray-900">{selectedDelivery.driver?.name || 'Bilinmiyor'}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-600">Şirket:</span>
                                            <p className="text-gray-900">{selectedDelivery.driver?.company?.name || 'Bilinmiyor'}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-600">Oluşturulma Tarihi:</span>
                                            <p className="text-gray-900">{formatDate(selectedDelivery.created_at)}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-600">Teslim Tarihi:</span>
                                            <p className="text-gray-900">{selectedDelivery.scanned_at ? formatDate(selectedDelivery.scanned_at) : 'Henüz teslim edilmedi'}</p>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-600">Durum:</span>
                                            <div className="mt-1">{getStatusBadge(selectedDelivery.status)}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Teslim Edilen Ürünler */}
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-3">Teslim Edilen Ürünler</h4>
                                    {selectedDelivery.delivered_products && selectedDelivery.delivered_products.length > 0 ? (
                                        <div className="space-y-3">
                                            {selectedDelivery.delivered_products.map((product, index) => (
                                                <div key={index} className="border rounded-lg p-4">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h5 className="font-medium text-gray-900">{product.product?.name || 'Bilinmiyor'}</h5>
                                                            <p className="text-sm text-gray-600">{product.product?.description || ''}</p>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-sm font-medium text-gray-900">{product.quantity} adet</p>
                                                            <p className="text-sm text-gray-600">{product.product?.price ? `${product.product.price} TL` : ''}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-gray-500 text-sm">Henüz teslim edilen ürün yok.</p>
                                    )}
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button
                                    onClick={() => setShowDetails(false)}
                                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                                >
                                    Kapat
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DeliveryHistoryPage;
