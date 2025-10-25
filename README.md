# Depo Takip Sistemi

Laravel backend ve React frontend ile geliştirilmiş depo takip sistemi.

## Özellikler

- **Şoför Kayıt Sistemi**: Şoförler şirketlere başvuru yapabilir
- **Admin Onay Sistemi**: Adminler şoför başvurularını onaylayabilir
- **Teslimat Yönetimi**: Şoförler ürün seçip teslimat oluşturabilir
- **QR Kod Sistemi**: Teslimatlar QR kod ile takip edilir
- **Mal Kabul**: Adminler QR kod tarayarak teslimatları onaylar
- **Responsive Tasarım**: Mobil uyumlu arayüz

## Kurulum

1. Projeyi klonlayın
2. Composer bağımlılıklarını yükleyin:
   ```bash
   composer install
   ```

3. NPM bağımlılıklarını yükleyin:
   ```bash
   npm install
   ```

4. `.env` dosyasını oluşturun ve veritabanı ayarlarını yapın

5. Veritabanını oluşturun ve migration'ları çalıştırın:
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

6. Vite development server'ı başlatın:
   ```bash
   npm run dev
   ```

7. Laravel server'ı başlatın:
   ```bash
   php artisan serve
   ```

## Test Kullanıcıları

### Admin Kullanıcıları
- **Email**: admin1@abclojistik.com
- **Şifre**: 123456

- **Email**: admin2@xyznakliyat.com  
- **Şifre**: 123456

## Kullanım

### Şoför Tarafı
1. Ana sayfadan "Kayıt Ol" butonuna tıklayın
2. Bilgilerinizi doldurun ve şirket seçin
3. Başvurunuz onaylandıktan sonra giriş yapın
4. Ürünleri seçin ve teslimat oluşturun
5. QR kodu depoya ulaştığınızda admin'e gösterin

### Admin Tarafı
1. `/admin` sayfasına gidin
2. Admin bilgilerinizle giriş yapın
3. Şoför başvurularını onaylayın
4. Ürün ve kategori yönetimi yapın
5. Mal Kabul sayfasında QR kod tarayın

## Teknolojiler

- **Backend**: Laravel 10
- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Authentication**: Laravel Sanctum
- **QR Code**: @yudiel/react-qr-scanner, qrcode
- **Build Tool**: Vite

## API Endpoints

### Şoför API'leri
- `POST /api/driver/register` - Şoför kayıt
- `POST /api/driver/login` - Şoför giriş
- `GET /api/driver/products` - Ürün listesi
- `POST /api/driver/delivery` - Teslimat oluştur

### Admin API'leri
- `POST /api/login` - Admin giriş
- `GET /admin/dashboard` - Dashboard verileri
- `GET /admin/drivers` - Şoför listesi
- `GET /admin/products` - Ürün listesi
- `POST /admin/applies/{id}/approve` - Başvuru onayla
- `POST /admin/delivers/scan` - QR kod tarama

## Veritabanı Yapısı

- **companies**: Şirket bilgileri
- **users**: Admin kullanıcıları
- **drivers**: Şoför bilgileri
- **applies**: Şoför başvuruları
- **categories**: Ürün kategorileri
- **products**: Ürün bilgileri
- **delivers**: Teslimat kayıtları
- **delivered_products**: Teslimat ürün detayları