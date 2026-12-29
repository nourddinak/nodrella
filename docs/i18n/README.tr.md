<!-- Generated from site/i18n/tr.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**Kesintiyi müşterilerinizden önce öğrenin**

Nodrella, tüm sunucularınızdaki uygulamaları kendi barındırdığınız tek bir panelden izler. Onları bulur, biri bozulduğunda sizi uyarır ve telefonunuzdan yeniden başlatmanızı sağlar.

[Canlı demoyu deneyin](https://nodrella.bridgeapi.top/demo/) · [Web sitesi](https://nodrella.bridgeapi.top/tr/) · [Sürümler](https://github.com/nourddinak/nodrella/releases) · [Belgeler](../install.md)

[![Nodrella genel bakış: beş sunucu, uygulamaları, açık olaylar ve kaynak kullanımı](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## Kurulacak tek sunucu, VPS başına tek komut

**1. Merkezi sunucuyu kurun.** Bir alan adını küçük bir VPS’e yönlendirin ve bunu çalıştırın. Paneli, HTTPS’i ve günlük yedekleri kurar.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Çalıştırmadan önce ops.example.com yerine kendi alan adınızı yazın.**

**2. Sunucularınızı ekleyin.** Panel size tek kullanımlık belirteç içeren bir komut verir. Her VPS’te çalıştırın, kendiliğinden bağlanır.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Uygulamalarınızı seçin.** PM2, systemd, Docker veya Caddy ile çalışan uygulamalar sizin için bulunur. İzlenecek olanları seçin.

Kişisel kullanım için ücretsiz. Ubuntu ve Debian üzerinde çalışır.

## Sunucularınızın yaptığı her şey tek yerde

### İzleme

- Her sunucu ve uygulama için CPU, RAM, disk ve ağ
- Canlı loglar ve 7 günlük tam metin arama
- Birden çok sunucunuzdan her dakika site kontrolü
- SSL sertifikaları, alan adı yenilemeleri ve çalışmayan cron işleri

### Uyarılar

- Anlık bildirim, Telegram, Discord, WhatsApp, ntfy ve webhook
- Yanıt gelmediğinde sıradakine geçen nöbet düzeni
- Kendiliğinden açılan ve kapanan olaylar
- Disk dolmadan günler önce uyarı

### Yönetim

- Uygulamaları tek tıkla başlatın, durdurun, yeniden başlatın ve yükleyin
- Her push’ta GitHub’dan yayınlanan siteler ve Docker uygulamaları
- Veritabanı ve klasörlerin seçtiğiniz depolamaya günlük yedeği
- PostgreSQL, MySQL ve SQLite üzerinde salt okunur sorgular

### Güvenlik

- Açık portlar, eksik güncellemeler ve açıkta kalan .env dosyaları için günde iki kontrol
- Ülkesiyle birlikte SSH girişleri ve yeni olanlar için uyarı
- Uygulama paketlerinizde bilinen açıklar için günlük tarama
- Tekrarlanan SSH denemeleri tüm sunucularda engellenir

### Paylaşım

- Kendi alan adınızda, çalışma süresi geçmişli herkese açık durum sayfaları
- Seçtiğiniz sunucularla sınırlı ekip hesapları
- Salt okunur API belirteçleri ve Grafana için Prometheus metrikleri
- Aylık çalışma süresi raporları

## İzleme aracınız bir giriş kapısı olmamalı

- Sunucularınızda açık port gerekmez: ajanlar yalnızca dışarıya bağlanır.
- Tarayıcıda terminal yoktur: yalnızca sizin tanımladığınız işlemler çalıştırılabilir.
- İki adımlı giriş, argon2id parolalar ve denetim kaydı.
- Gizli bilgiler AES-256 ile şifrelenir, her güncelleme SHA-256 ile doğrulanır.
- Verileriniz kendi sunucunuzdaki bir SQLite veritabanında kalır.

## Sorular

**Nodrella ücretsiz mi?**

Evet, kişisel ve ticari olmayan kullanım için, istediğiniz kadar sunucuda ücretsizdir. Şirketler onu işleri için kullanamaz.

**Açık kaynak mı?**

Kaynak kodu erişilebilir. Ticari olmayan amaçlarla okuyabilir, değiştirebilir ve paylaşabilirsiniz; ancak lisans ticari kullanıma izin vermez.

**Çalıştırmak için ne gerekir?**

Ubuntu 22.04 veya Debian 12 ya da daha yeni sürümlü küçük bir VPS ve bir alan adı. İzlenen sunucularda da aynı sistemler gerekir; Intel, AMD veya ARM olabilir.

**Hangi uygulamaları izleyebilir?**

PM2, systemd veya Docker ile çalışan her şeyi, Caddy’nin sunduğu statik siteleri ve her web adresini. Programlama dili fark etmez.

**Nodrella sunucusu çökerse ne olur?**

Uygulamalarınız çalışmaya devam eder ve ajanlar o dönene kadar son logları saklar. Bu sırada uyarı almazsınız, bu yüzden onu uygulamalarınızdan ayrı bir VPS’e kurun.

**Nasıl güncellenir veya kaldırılır?**

Güncelleme panelde tek tık sürer. Kaldırma tek komuttur ve uygulamalarınıza dokunulmaz.

## Geliştirmeye yardım edin

Nodrella, onu kullananlarla büyür. Yardım etmek için kod yazmanız gerekmez.

- [Sorun bildirin veya fikir önerin](https://github.com/nourddinak/nodrella/issues/new)
- [Bir çeviriyi düzeltin veya ekleyin](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [Kod değişikliği gönderin](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## Belgeler

Belgelerin tamamı İngilizcedir.

- [Kurulum](../install.md)
- [Docker ile kurun](../docker.md)
- [Belgeler](../operations.md)
- [Komutlar](../../COMMANDS.md)
- [Lisans](../../LICENSE)
