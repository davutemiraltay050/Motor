# Motoweb - Proje Özeti ve Kılavuzu

Proje taleplerinize uygun olarak baştan sona **SQLite**, **Express.js**, ve **React (Vite)** kullanılarak sıfırdan geliştirilmiş, modern ve premium bir tasarıma sahip olarak tamamlanmıştır.

## Gerçekleştirilen Geliştirmeler

### 1. Klasör Yapısı (Modüler ve Temiz)
Proje GitHub'a yüklenmeye hazır şekilde iki ana klasöre ayrıldı:
- **`backend/`**: Node.js, Express ve SQLite altyapısı.
- **`frontend/`**: React, Vite ve Vanilla CSS tabanlı kullanıcı arayüzü.

### 2. Backend (Express & SQLite)
- Dışarıdan kurulum gerektirmeyen **SQLite** veritabanı kuruldu (`backend/database/motoweb.sqlite`).
- Gerekli tablolar (Kullanıcılar, Motosikletler, Yorumlar) oluşturuldu ve **5 adet popüler motosiklet verisi ile 1 admin hesabı (admin@motoweb.com / admin123)** başlangıç (seed) olarak eklendi.
- `JWT` (JSON Web Token) tabanlı güvenli kimlik doğrulama uç noktaları (`/api/auth`) yapıldı.
- Motosiklet CRUD ve gelişmiş filtreleme rotaları (`/api/motorcycles`) hazırlandı.
- Yorum ve puanlama API'si (`/api/reviews`) oluşturuldu.

### 3. Frontend (React & Vite)
- Modern, **Glassmorphism (cam efekti)** ve karanlık mod (dark mode) tasarım dili kullanılarak `index.css` üzerinden çok şık bir arayüz kodlandı.
- **Sayfalar:**
  - **Ana Sayfa:** Karşılama ve hızlı yönlendirme.
  - **Motosiklet Listeleme:** Marka, cc, ve fiyat bazlı gelişmiş filtreleme modülü eklendi.
  - **Detay Sayfası:** Motorun teknik özellikleri ile sadece giriş yapan kullanıcıların yorum yapabildiği modül.
  - **Karşılaştırma (Compare):** Kritik özellik olarak talep edilen; iki motorun yan yana teknik özelliklerinin karşılaştırıldığı dinamik ekran.
  - **Auth:** Kullanıcı giriş ve kayıt sayfaları.
  - **Admin Paneli:** Sadece yöneticilerin erişebildiği yeni motor ekleme ekranı.

## Projeyi Çalıştırma Rehberi

> [!TIP]
> Projenin iki klasörü (backend ve frontend) için iki ayrı terminal (komut satırı) açmanız gerekmektedir.

**1. Backend'i Başlatmak İçin:**
```bash
cd backend
npm install
node server.js
```
*(Sunucu 5000 portunda çalışmaya başlayacaktır.)*

**2. Frontend'i Başlatmak İçin:**
```bash
cd frontend
npm install
npm run dev
```
*(Uygulamaya tarayıcınızdan http://localhost:5173 adresinden erişebilirsiniz.)*

## Admin Bilgileri
Sistemi test etmek ve motosiklet eklemek için hazır yönetici (admin) hesabını kullanabilirsiniz:
- **E-posta:** admin@motoweb.com
- **Şifre:** admin123
