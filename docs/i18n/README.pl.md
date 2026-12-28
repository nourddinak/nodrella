<!-- Generated from site/i18n/pl.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <b>Polski</b> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Fleetwatch

**Dowiedz się o awarii przed klientami**

Fleetwatch pilnuje aplikacji na wszystkich Twoich serwerach z jednego panelu, który hostujesz samodzielnie. Znajduje je, ostrzega o awarii i pozwala zrestartować aplikację z telefonu.

[Strona](https://nourddinak.github.io/fleetwatch/pl/) · [Wydania](https://github.com/nourddinak/fleetwatch/releases) · [Dokumentacja](../install.md)

![Przegląd Fleetwatch: pięć serwerów, ich aplikacje, otwarte incydenty i zużycie zasobów](../../site/img/overview.webp)

## Jeden serwer do instalacji, jedno polecenie na VPS

**1. Zainstaluj serwer centralny.** Skieruj domenę na mały VPS i uruchom to polecenie. Skonfiguruje panel, HTTPS i codzienne kopie zapasowe.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/fleetwatch/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Przed uruchomieniem zmień ops.example.com na własną domenę.**

**2. Dodaj serwery.** Panel poda Ci polecenie z jednorazowym tokenem. Uruchom je na każdym VPS, a połączy się sam.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Wybierz aplikacje.** Aplikacje działające z PM2, systemd, Dockerem lub Caddy są znajdowane za Ciebie. Wybierz, które obserwować.

Za darmo w domu i w pracy. Działa na Ubuntu i Debianie.

## Wszystko, co robią Twoje serwery, w jednym miejscu

### Monitoring

- Procesor, RAM, dysk i sieć każdego serwera i każdej aplikacji
- Logi na żywo i 7 dni wyszukiwania pełnotekstowego
- Sprawdzanie stron co minutę z kilku Twoich serwerów
- Certyfikaty SSL, odnowienia domen i zadania cron, które się nie uruchomiły

### Alerty

- Push, Telegram, Discord, WhatsApp, ntfy i webhooki
- Dyżury, które przechodzą dalej, gdy nikt nie odpowiada
- Incydenty, które same się otwierają i zamykają
- Ostrzeżenie na kilka dni przed zapełnieniem dysku

### Sterowanie

- Uruchamianie, zatrzymywanie, restart i przeładowanie aplikacji jednym kliknięciem
- Strony i aplikacje Docker wdrażane z GitHuba przy każdym pushu
- Codzienne kopie baz danych i folderów do wybranego magazynu
- Zapytania tylko do odczytu w PostgreSQL, MySQL i SQLite

### Bezpieczeństwo

- Dwa razy dziennie kontrola otwartych portów, brakujących aktualizacji i odsłoniętych plików .env
- Logowania SSH z krajem pochodzenia i alert o nowych
- Codzienne sprawdzanie pakietów aplikacji pod kątem znanych luk
- Powtarzane próby zgadywania SSH blokowane na wszystkich serwerach

### Udostępnianie

- Publiczne strony statusu we własnej domenie, z historią dostępności
- Konta dla zespołu, ograniczone do wybranych serwerów
- Tokeny API tylko do odczytu i metryki Prometheus dla Grafany
- Miesięczne raporty dostępności

## Monitoring nie powinien być furtką dla włamywaczy

- Nie trzeba otwierać portów na serwerach: agenci tylko łączą się na zewnątrz.
- Brak terminala w przeglądarce: można uruchamiać tylko akcje zdefiniowane przez Ciebie.
- Logowanie dwuskładnikowe, hasła argon2id i dziennik audytu.
- Sekrety szyfrowane AES-256, a każda aktualizacja sprawdzana przez SHA-256.
- Dane pozostają w bazie SQLite na Twoim własnym serwerze.

## Pytania

**Czy Fleetwatch jest darmowy?**

Tak. Możesz go używać za darmo, w domu i w pracy, na dowolnej liczbie serwerów. Nie wolno sprzedawać ani udostępniać kopii.

**Czy to open source?**

Kod źródłowy jest dostępny. Możesz go czytać, zmieniać na własny użytek i zgłaszać ulepszenia na GitHubie, ale licencja nie pozwala publikować własnej wersji.

**Czego potrzebuję?**

Małego VPS z Ubuntu 22.04 lub Debianem 12, albo nowszym, oraz domeny. Monitorowane serwery wymagają tych samych systemów, na procesorach Intel, AMD lub ARM.

**Jakie aplikacje może monitorować?**

Wszystko, co działa z PM2, systemd lub Dockerem, strony statyczne serwowane przez Caddy i dowolny adres WWW. Język programowania nie ma znaczenia.

**Co, jeśli padnie serwer Fleetwatch?**

Aplikacje działają dalej, a agenci przechowują ostatnie logi do jego powrotu. W tym czasie nie dostajesz alertów, więc umieść go na innym VPS niż aplikacje.

**Jak go zaktualizować lub usunąć?**

Aktualizacja to jedno kliknięcie w panelu. Usunięcie to jedno polecenie, a aplikacje pozostają nietknięte.

## Pomóż go ulepszać

Fleetwatch rozwija się dzięki osobom, które go używają. Nie trzeba programować, żeby pomóc.

- [Zgłoś problem lub zaproponuj pomysł](https://github.com/nourddinak/fleetwatch/issues/new)
- [Popraw lub dodaj tłumaczenie](https://github.com/nourddinak/fleetwatch/tree/main/site/i18n)
- [Prześlij zmianę w kodzie](https://github.com/nourddinak/fleetwatch/blob/main/CONTRIBUTING.md)

## Dokumentacja

Pełna dokumentacja jest po angielsku.

- [Instalacja](../install.md)
- [Dokumentacja](../operations.md)
- [Polecenia](../../COMMANDS.md)
- [Licencja](../../LICENSE)
