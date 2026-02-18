# Printer Management System - Frontend

Bu proje, yazıcı yönetim sistemi için React tabanlı frontend uygulamasıdır.

## Özellikler

- **Kullanıcı Kimlik Doğrulama**: JWT token tabanlı giriş/kayıt sistemi
- **Rol Tabanlı Erişim**: Admin ve User rolleri
- **Yazıcı Yönetimi**: Yazıcı envanteri ve durum takibi
- **Atama Yönetimi**: Kullanıcılara ve departmanlara yazıcı atama
- **Bakım Takibi**: Yazıcı bakım planlaması ve takibi
- **Yedek Parça Yönetimi**: Yedek parça envanteri
- **Kullanıcı Yönetimi**: Sistem kullanıcılarının yönetimi (Admin)

## Kurulum

1. **Bağımlılıkları yükleyin:**
```bash
cd frontend
npm install
```

2. **Uygulamayı başlatın:**
```bash
npm run dev
```

Uygulama `http://localhost:5173` adresinde çalışacaktır.

## Kullanım

### Public Sayfalar
- **Ana Sayfa**: Sistem tanıtımı ve özellikler
- **Giriş**: Kullanıcı girişi
- **Kayıt**: Yeni kullanıcı kaydı

### Protected Sayfalar (Giriş Gerektirir)
- **Dashboard**: Genel bakış ve istatistikler
- **Printers**: Yazıcı yönetimi
- **Assignments**: Atama yönetimi
- **Maintenance**: Bakım takibi
- **Spare Parts**: Yedek parça yönetimi
- **Users**: Kullanıcı yönetimi (Sadece Admin)

## Teknolojiler

- **React 18**: UI framework
- **React Router**: Sayfa yönlendirme
- **Tailwind CSS**: Styling
- **Lucide React**: İkonlar
- **React Hook Form**: Form yönetimi
- **React Hot Toast**: Bildirimler
- **Axios**: HTTP istekleri
- **JWT Decode**: Token çözümleme

## Backend Bağlantısı

Frontend, backend API'sine `http://localhost:5000/api` adresinden bağlanır. Backend'in çalışır durumda olduğundan emin olun.

## Admin Kullanıcısı

Sistemde varsayılan olarak admin kullanıcısı bulunmaktadır. Bu kullanıcı kayıt ekranından oluşturulamaz, sadece veritabanında manuel olarak eklenebilir.

## Geliştirme

### Yeni Sayfa Ekleme
1. `src/pages/` klasörüne yeni sayfa dosyası ekleyin
2. `src/App.jsx` dosyasında route tanımlayın
3. Gerekirse layout bileşenlerini güncelleyin

### API Entegrasyonu
1. `src/services/api.js` dosyasında yeni endpoint'ler ekleyin
2. Sayfa bileşenlerinde API çağrılarını yapın

### Styling
- Tailwind CSS kullanılmaktadır
- Özel CSS sınıfları `src/index.css` dosyasında tanımlanmıştır
- Component'ler responsive tasarıma sahiptir

## Yapı

```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   └── ProtectedRoute.jsx
│   │   └── layouts/
│   │       ├── PublicLayout.jsx
│   │       └── PrivateLayout.jsx
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Printers.jsx
│   │   ├── Assignments.jsx
│   │   ├── Maintenance.jsx
│   │   ├── SpareParts.jsx
│   │   └── Users.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır. 