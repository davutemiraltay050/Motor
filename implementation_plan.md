# Motoweb Implementation Plan (SQLite Edition)

Bu proje, motosiklet kullanıcıları ve alıcıları için bir bilgi platformu olan "Motoweb"i baştan yaratmayı amaçlamaktadır. Proje, teslimat ve kurulum kolaylığı açısından **SQLite**, **Express.js**, **React (Vite)** ve **Node.js** kullanılarak baştan geliştirilecektir. Modern, şık ve duyarlı (responsive) bir kullanıcı arayüzü ile premium bir his sağlanacaktır.

## User Review Required
> [!IMPORTANT]
> Proje mimarisini `frontend` (Vite + React) ve `backend` (Express + SQLite) olarak iki ayrı klasör altında yeniden kurguluyorum. Önceki planda MongoDB kullanılması planlanmıştı, bunu kullanıcı talebi doğrultusunda **SQLite** olarak değiştiriyorum.
> Tasarım için özel CSS (Vanilla CSS) kullanarak modern ve premium bir görünüm (Dark mode, cam efekti - glassmorphism, pürüzsüz animasyonlar vb.) sağlayacağım.

## Open Questions
- Başlangıçta veritabanına eklemek üzere örnek motosiklet verilerine ihtiyacınız var mı, yoksa benim varsayılan birkaç popüler modeli (örn: Yamaha MT-07, Honda CBR600RR, Kawasaki Ninja 400) örnek olarak eklememi ister misiniz?

## Proposed Changes

Mevcut projeyi tamamen temizleyip yeni mimariye göre şu adımları izleyeceğiz:

### Backend (Node.js & Express & SQLite)

#### [NEW] `backend/database/db.js`
SQLite veritabanı bağlantısı ve tabloların (Motorcycles, Users, Reviews) oluşturulması.

#### [NEW] `backend/models/...`
Veritabanı sorgularını yürütecek veri erişim nesneleri (DAO) oluşturulacak.

#### [NEW] `backend/routes/motorcycleRoutes.js`
Motosiklet listeleme, detay görüntüleme, arama ve filtreleme uç noktaları.

#### [NEW] `backend/routes/userRoutes.js`
Kullanıcı kaydı, girişi ve JWT tabanlı kimlik doğrulama.

#### [NEW] `backend/routes/reviewRoutes.js`
Motosikletlere yorum ekleme ve listeleme uç noktaları.

#### [NEW] `backend/server.js`
Express uygulaması konfigürasyonu ve route'ların bağlanması.

### Frontend (React & Vite)

#### [NEW] `frontend/src/App.jsx`
Ana uygulama bileşeni ve React Router yapısı.

#### [NEW] `frontend/src/pages/Home.jsx`
Ana sayfa, öne çıkan motosikletler ve arama/filtreleme formu.

#### [NEW] `frontend/src/pages/MotorcycleList.jsx`
Tüm motosikletlerin filtrelenebilir listesi.

#### [NEW] `frontend/src/pages/MotorcycleDetail.jsx`
Motosikletin detaylı teknik özellikleri ve kullanıcı yorumları.

#### [NEW] `frontend/src/pages/Compare.jsx`
Karşılaştırma modülü. Seçilen motosikletleri yan yana tablo/kart şeklinde gösterir.

#### [NEW] `frontend/src/pages/Login.jsx` & `frontend/src/pages/Register.jsx`
Kullanıcı giriş ve kayıt sayfaları.

#### [NEW] `frontend/src/pages/AdminDashboard.jsx`
Admin paneli. Yeni motosiklet ekleme formu (sadece admin yetkisi olanlar görebilir).

#### [NEW] `frontend/src/styles/index.css`
Tüm uygulamanın genel, modern, premium tasarım sistemini barındıran ana CSS dosyası.

## Verification Plan

### Automated Tests
- Backend API uç noktalarının manuel veya Postman/Thunder Client ile test edilmesi.
- Frontend'de arama, filtreleme ve karşılaştırma fonksiyonlarının entegrasyonu ve State kontrollerinin yapılması.

### Manual Verification
- Bir kullanıcı (admin olmayan) olarak kayıt olup yorum yapma senaryosunun test edilmesi.
- Admin olarak giriş yapıp yeni bir motosiklet ekleme işleminin test edilmesi.
- Karşılaştırma modülünde 2 veya daha fazla motosiklet seçilip yan yana teknik özelliklerin doğru hizalandığının görsel onayı.
- Tüm uygulamanın SQLite üzerinden sorunsuz okuma/yazma yaptığının doğrulanması.
