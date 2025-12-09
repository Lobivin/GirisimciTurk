## Docker ile Uygulamayı Çalıştırma

Docker sadece backend tarafından `docker-compose up --build` komutlarını işleme alacaktır. Her iki projeyi aynı anda ayağa kaldırmak için lütfen backend tarafından işlem yapınız.

### 3. Uygulamaya Erişim
- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend**: [http://localhost:8080](http://localhost:8080)
- **Database**: PostgreSQL 5432 portunda çalışmaktadır.

## Rotalar
Admin Tarafında Update ve Delete işlemleri "View All" kısımları içersinde yapılmıştır.  
Uygulama aşağıdaki rotalara sahiptir:

### **Genel**
- **Giriş Yap**: `/login`
- **Kayıt Ol**: `/register`
- **Admin Kayıt**: `/registeradmin`
- **Kontrol Paneli**: `/dashboard` (Yalnızca `ROLE_ADMIN`, `ROLE_USER` için)

### **Kategoriler**
- **Kategori Oluştur**: `/create-category` (Yalnızca `ROLE_ADMIN` için)
- **Kategorileri Görüntüle**: `/categories` (`ROLE_ADMIN`, `ROLE_USER` için)
- **Kategori Güncelle**: `/update-category/:id` (Yalnızca `ROLE_ADMIN` için)
- **Kategori Sil**: `/delete-category/:id` (Yalnızca `ROLE_ADMIN` için)

### **İçerikler (Contents)**
- **İçerik Oluştur**: `/create-content` (Yalnızca `ROLE_ADMIN` için)
- **İçerikleri Görüntüle**: `/contents` (`ROLE_ADMIN`, `ROLE_USER` için)
- **İçerik Güncelle**: `/update-content/:id` (Yalnızca `ROLE_ADMIN` için)
- **İçerik Sil**: `/delete-content/:id` (Yalnızca `ROLE_ADMIN` için)

### **Yorumlar (Comments)**
- **Yorum Ekle**: `/create-comment` (`ROLE_ADMIN`, `ROLE_USER` için)
- **Belirli İçeriğe Ait Yorumlar**: `/comments/content/:contentId` (`ROLE_ADMIN`, `ROLE_USER` için)
- **Yorum Güncelle**: `/update-comment/:id` (`ROLE_ADMIN`, `ROLE_USER` için)
- **Yorum Sil**: `/delete-comment/:id` (`ROLE_ADMIN`, `ROLE_USER` için)

### **Satın Alma İşlemleri (Purchases)**
- **İçerik Satın Al (Manuel)**: `/purchase-content` (`ROLE_ADMIN`, `ROLE_USER` için)
    - Kullanıcı manuel olarak içerik satın alabilir.

- **Satın Alma İşlemini Başlat (PayTR)**: `/purchases/paytr` (`ROLE_ADMIN`, `ROLE_USER` için)
    - Bu rota ile **PayTR işlemi başlatılır**, kullanıcıdan gerekli bilgileri alarak bir ödeme tokenı oluşturur ve işlemi başlatır.

- **Satın Aldıklarım**: `/my-purchases` (`ROLE_ADMIN`, `ROLE_USER` için)
    - Kullanıcının satın aldığı tüm içerikleri listeler.

- **Satın Alınan İçerikler Güncelleme**: `/update-purchase/:id` (`ROLE_ADMIN`, `ROLE_USER` için)
- **Satın Alınan İçerikler Silme**: `/delete-purchase/:id` (`ROLE_ADMIN`, `ROLE_USER` için)

### **Ek Rotalar**
- **Yetkisiz Erişim**: `/unauthorized`
- **Bulunmayan Sayfa**: `*`