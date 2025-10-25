import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import QRCode from 'qrcode';

function DeliveryPage() {
  const [products, setProducts] = useState([]);
  const [deliveryProducts, setDeliveryProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [driver, setDriver] = useState(null);
  const [deliveries, setDeliveries] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('driver_token');
    const driverData = localStorage.getItem('driver');

    if (!token || !driverData) {
      navigate('/login');
      return;
    }

    setDriver(JSON.parse(driverData));
    fetchProducts();
    fetchDeliveries();
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('driver_token');
      const response = await axios.get('/api/driver/products', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(response.data);
    } catch (error) {
      console.error('Ürünler yüklenemedi:', error);
    }
  };

  const fetchDeliveries = async () => {
    try {
      const token = localStorage.getItem('driver_token');
      const response = await axios.get('/api/driver/deliveries', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDeliveries(response.data);
    } catch (error) {
      console.error('Teslimatlar yüklenemedi:', error);
    }
  };

  const addProduct = (product) => {
    const existingIndex = deliveryProducts.findIndex(p => p.product_id === product.id);

    if (existingIndex >= 0) {
      const updated = [...deliveryProducts];
      updated[existingIndex].quantity += 1;
      setDeliveryProducts(updated);
    } else {
      setDeliveryProducts([...deliveryProducts, {
        product_id: product.id,
        product_name: product.name,
        quantity: 1
      }]);
    }
  };

  const removeProduct = (productId) => {
    setDeliveryProducts(deliveryProducts.filter(p => p.product_id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeProduct(productId);
      return;
    }

    setDeliveryProducts(deliveryProducts.map(p =>
      p.product_id === productId ? { ...p, quantity } : p
    ));
  };

  const createDelivery = async () => {
    if (deliveryProducts.length === 0) {
      alert('En az bir ürün seçmelisiniz');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('driver_token');
      await axios.post('/api/driver/delivery', {
        products: deliveryProducts
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Teslimat başarıyla oluşturuldu! Yola çıkış yaptınız.');
      setDeliveryProducts([]);
      fetchDeliveries();
    } catch (error) {
      alert('Teslimat oluşturulamadı: ' + (error.response?.data?.message || 'Bir hata oluştu'));
    } finally {
      setLoading(false);
    }
  };

  const generateQRCode = async (delivery) => {
    try {
      const token = localStorage.getItem('driver_token');
      const response = await axios.get(`/api/driver/delivery/${delivery.id}/complete`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const qrCodeDataURL = await QRCode.toDataURL(JSON.stringify(response.data));
      setQrCode(qrCodeDataURL);
      setShowQR(true);
    } catch (error) {
      alert('QR kod oluşturulamadı');
    }
  };

  if (!driver) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">Yükleniyor...</div>
    </div>;
  }

  return (
    <div className="p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Teslimat Yönetimi</h1>
          <div className="text-sm text-gray-600 mb-4">
            Hoş geldiniz, {driver.name} {driver.surname}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Ürün Seçimi */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Mevcut Ürünler</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {products.map(product => (
                <div key={product.id} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-sm text-gray-600">Stok: {product.stock}</div>
                  </div>
                  <button
                    onClick={() => addProduct(product)}
                    className="bg-black text-white px-3 py-1 rounded text-sm hover:bg-gray-800"
                  >
                    Ekle
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Teslimat Oluşturma */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Yeni Teslimat</h2>
            {deliveryProducts.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Henüz ürün eklenmedi</p>
            ) : (
              <div className="space-y-2">
                {deliveryProducts.map(item => (
                  <div key={item.product_id} className="flex justify-between items-center p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{item.product_name}</div>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.product_id, parseInt(e.target.value))}
                        className="w-16 px-2 py-1 border rounded text-sm"
                      />
                    </div>
                    <button
                      onClick={() => removeProduct(item.product_id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Sil
                    </button>
                  </div>
                ))}

                <button
                  onClick={createDelivery}
                  disabled={loading}
                  className="w-full bg-black text-white py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium disabled:opacity-50 mt-4"
                >
                  {loading ? 'Oluşturuluyor...' : 'Yola Çık'}
                </button>
              </div>
            )}
          </div>

          {/* Teslimatlarım */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Teslimatlarım</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {deliveries.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Henüz teslimat yok</p>
              ) : (
                deliveries.map(delivery => (
                  <div key={delivery.id} className="border rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-medium">Teslimat #{delivery.id}</div>
                        <div className="text-sm text-gray-600">
                          {new Date(delivery.created_at).toLocaleDateString('tr-TR')}
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${delivery.status === 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }`}>
                        {delivery.status === 0 ? 'Yolda' : 'Tamamlandı'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      Ürün Sayısı: {delivery.total_product_count}
                    </div>
                    {delivery.status === 0 && (
                      <button
                        onClick={() => generateQRCode(delivery)}
                        className="w-full bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors text-sm"
                      >
                        Teslimatı Tamamla
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* QR Kod Modal */}
        {showQR && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-semibold mb-4 text-center">Teslimat QR Kodu</h3>
              <div className="text-center mb-4">
                <img src={qrCode} alt="QR Code" className="mx-auto" />
              </div>
              <p className="text-sm text-gray-600 text-center mb-4">
                Bu QR kodu depoya ulaştığınızda admin'e gösterin
              </p>
              <button
                onClick={() => setShowQR(false)}
                className="w-full bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200"
              >
                Kapat
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DeliveryPage;
