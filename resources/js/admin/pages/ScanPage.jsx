import React, { useState } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import axios from 'axios';

function ScanPage() {
  const [scanning, setScanning] = useState(false);
  const [message, setMessage] = useState('');
  const [scannedData, setScannedData] = useState(null);
  const [deliveryDetails, setDeliveryDetails] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleScan = async (detectedCodes) => {
    if (detectedCodes && detectedCodes.length > 0) {
      try {
        const qrData = JSON.parse(detectedCodes[0].rawValue);
        setScannedData(qrData);

        const token = localStorage.getItem('admin_token');
        const response = await axios.post('/api/admin/delivers/scan', {
          deliver_id: qrData.deliver_id
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setDeliveryDetails(response.data.delivery);
        setMessage('Teslimat başarıyla onaylandı!');
        setScanning(false);
        setShowSuccessModal(true);
      } catch (error) {
        setMessage('QR kod okunamadı veya teslimat onaylanamadı');
        console.error('QR kod hatası:', error);
      }
    }
  };

  const handleError = (error) => {
    console.error('QR tarayıcı hatası:', error);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Mal Kabul</h1>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold mb-2">QR Kod Tarayıcı</h2>
          <p className="text-gray-600">Şoförün gösterdiği QR kodu tarayın</p>
        </div>

        {message && (
          <div className={`mb-4 p-3 rounded-lg ${message.includes('başarıyla') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}


        {scannedData && !showSuccessModal && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">Taranan Veriler:</h3>
            <div className="text-sm text-gray-600">
              <p><strong>Teslimat ID:</strong> {scannedData.deliver_id}</p>
              <p><strong>Ürün Sayısı:</strong> {scannedData.products?.length}</p>
              <p><strong>Tarih:</strong> {new Date(scannedData.created_at).toLocaleString('tr-TR')}</p>
            </div>
          </div>
        )}

        <div className="text-center">
          {!scanning ? (
            <button
              onClick={() => setScanning(true)}
              className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
            >
              QR Kod Taramaya Başla
            </button>
          ) : (
            <div className="space-y-4">
              <div className="max-w-md mx-auto">
                <Scanner
                  onScan={handleScan}
                  onError={handleError}
                  styles={{ container: { width: '100%' } }}
                />
              </div>
              <button
                onClick={() => setScanning(false)}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Taramayı Durdur
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Kamera izni verin ve QR kodu kameraya gösterin</p>
        </div>
      </div>

      {/* Başarı Modal */}
      {showSuccessModal && deliveryDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-semibold text-green-600">
                  ✅ Teslimat Onaylandı!
                </h3>
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    setScannedData(null);
                    setDeliveryDetails(null);
                    setMessage('');
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Teslimat Bilgileri */}
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Teslimat Bilgileri</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-600">Teslimat ID:</span>
                      <p className="text-gray-900 font-mono">#{deliveryDetails.id}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Onay Tarihi:</span>
                      <p className="text-gray-900">{new Date(deliveryDetails.scanned_at).toLocaleString('tr-TR')}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Yola Çıkış Tarihi:</span>
                      <p className="text-gray-900">{new Date(deliveryDetails.created_at).toLocaleString('tr-TR')}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Durum:</span>
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        Tamamlandı
                      </span>
                    </div>
                  </div>
                </div>

                {/* Şoför Bilgileri */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Şoför Bilgileri</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-600">Ad Soyad:</span>
                      <p className="text-gray-900">{deliveryDetails.driver?.name} {deliveryDetails.driver?.surname}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Plaka:</span>
                      <p className="text-gray-900 font-mono text-lg font-bold">{deliveryDetails.driver?.license_plate}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Telefon:</span>
                      <p className="text-gray-900">{deliveryDetails.driver?.phone}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-600">Şirket:</span>
                      <p className="text-gray-900">{deliveryDetails.driver?.company?.name}</p>
                    </div>
                  </div>
                </div>

                {/* Teslim Edilen Ürünler */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Teslim Edilen Ürünler</h4>
                  {deliveryDetails.delivered_products && deliveryDetails.delivered_products.length > 0 ? (
                    <div className="space-y-3">
                      {deliveryDetails.delivered_products.map((product, index) => (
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
                    <p className="text-gray-500 text-sm">Ürün bilgisi bulunamadı.</p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    setScannedData(null);
                    setDeliveryDetails(null);
                    setMessage('');
                  }}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Tamam
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default ScanPage;
