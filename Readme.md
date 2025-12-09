Temel Özellikler
Kullanıcı Yönetimi: Kayıt olma, giriş yapma, roller bazında yetkilendirme.
İçerik Yönetimi: İçerik oluşturma, düzenleme, listeleme, silme.
Kategori Yönetimi: Kategoriler oluşturma ve düzenleme.
Satın Alma İşlemleri: İçerik satın alma ve satın alma geçmişi görüntüleme.
Yorum Yönetimi: Yorum ekleme, düzenleme, silme.
JWT Kimlik Doğrulama: API güvenliği için JWT kullanımı.


Kullanılan Teknolojiler
Java ve Spring Boot: Backend geliştirme.
Spring Security: Güvenlik ve yetkilendirme.
Hibernate: Veritabanı işlemleri.
H2 / MySQL: Veritabanı desteği.
Lombok ve Maven: Kodlama ve bağımlılık yönetimi.
API Endpointleri


Kullanıcı Yönetimi
POST /auth/register – Kullanıcı kaydı.
POST /auth/login – Kullanıcı girişi.

İçerik Yönetimi
POST /contents – İçerik oluşturma (Admin).
GET /contents – Tüm içerikleri listeleme.
PUT /contents/{id} – İçerik güncelleme (Admin).
DELETE /contents/{id} – İçerik silme (Admin).

Kategori Yönetimi
POST /contentcategories – Kategori oluşturma (Admin).
GET /contentcategories – Kategorileri listeleme.
PUT /contentcategories/{id} – Kategori güncelleme (Admin).
DELETE /contentcategories/{id} – Kategori silme (Admin).

Satın Alma İşlemleri
POST /purchases – İçerik satın alma.
GET /purchases – Satın alma geçmişi.
PUT /purchases/{id} – Satın alma güncelleme.
DELETE /purchases/{id} – Satın alma silme.

Yorum Yönetimi
POST /comments – Yorum ekleme.
GET /comments/content/{contentId} – İçeriğe ait yorumları listeleme.
PUT /comments/{id} – Yorum güncelleme.
DELETE /comments/{id} – Yorum silme.

Bağımlılıkları Yükleyin:

mvn clean install

Docker ile Uygulamayı Ayağa Kaldırın:

Proje, docker-compose kullanılarak kolayca başlatılabilir. Bunun için aşağıdaki komutları çalıştırabilirsiniz:

docker-compose up --build

Bu işlem, PostgreSQL veritabanını ve Spring Boot uygulamasını ayağa kaldıracaktır.

Veritabanı ve Backend:

PostgreSQL veritabanına erişim için: localhost:5432

Backend API'sine erişim için: http://localhost:8080

NOT: Docker sadece bacend tarafından ayağa kalkacaktır docker-compose up --build 
