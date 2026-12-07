# Harcama Takip — PHP ve MySQL

Web sürümü, mobil uygulamadaki kategori ve harcama alanlarını korur: Market, Yemek, Ulaşım, Fatura, Eğlence, Diğer; Diğer kategorisinde ek açıklama; tarih, not ve kuruş hassasiyetinde tutar.

## Kurulum

1. PHP 8.1+ ve MySQL 8+ kurulu bir sunucuya `web` klasörünü kopyalayın. PHP'de `pdo_mysql` ve `mbstring` etkin olmalı.
2. MySQL'de `database.sql` dosyasını içe aktarın.
3. Sunucuda `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS` ortam değişkenlerini ayarlayın. Varsayılanlar yerel geliştirme içindir (`127.0.0.1`, `harcama_takip`, `root`, boş parola).
4. Web sunucusunun belge kökünü `web` klasörüne yönlendirin. Yerel deneme için depo kökünden `php -S 127.0.0.1:8000 -t web` komutu kullanılabilir.
5. `http://127.0.0.1:8000` adresini açıp hesap oluşturun.

Hesap parolaları PHP `password_hash` ile saklanır; SQL işlemleri parametreli sorgularla yürütülür ve her harcama kullanıcı hesabına bağlıdır. Dağıtıma almadan önce HTTPS kullanın, veritabanı kullanıcısına yalnızca gereken izinleri verin ve yedekleme planı oluşturun.

## Özellikler

- Aylık gösterge paneli, önceki aya göre değişim, bütçe ve kalan tutar
- Kategori dağılım grafiği ve kategori özeti
- Harcama ekleme, düzenleme, silme, metin arama ve kategori filtresi
- Aylık bütçe belirleme ve CSV dışa aktarma
- Mobil uyumlu arayüz, hesap oluşturma ve güvenli oturum açma
