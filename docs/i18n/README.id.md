<!-- Generated from site/i18n/id.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <b>Indonesia</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**Tahu ada gangguan sebelum pelanggan Anda**

Nodrella memantau aplikasi di semua server Anda dari satu dasbor yang Anda hosting sendiri. Ia menemukan aplikasi, memberi tahu saat ada yang rusak, dan memungkinkan Anda memulai ulang dari ponsel.

[Coba demo langsung](https://nodrella.bridgeapi.top/demo/) · [Situs web](https://nodrella.bridgeapi.top/id/) · [Rilis](https://github.com/nourddinak/nodrella/releases) · [Dokumentasi](../install.md)

[![Ringkasan Nodrella: lima server, aplikasinya, insiden terbuka, dan pemakaian sumber daya](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## Satu server untuk dipasang, satu perintah per VPS

**1. Pasang server pusat.** Arahkan domain ke VPS kecil lalu jalankan ini. Perintah ini menyiapkan dasbor, HTTPS, dan cadangan harian.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Ganti ops.example.com dengan domain Anda sendiri sebelum menjalankannya.**

**2. Tambahkan server Anda.** Dasbor memberi perintah dengan token sekali pakai. Jalankan di setiap VPS dan ia terhubung sendiri.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Pilih aplikasi Anda.** Aplikasi yang berjalan dengan PM2, systemd, Docker, atau Caddy ditemukan untuk Anda. Pilih yang ingin dipantau.

Gratis untuk pemakaian pribadi. Berjalan di Ubuntu dan Debian.

## Semua yang dilakukan server Anda, di satu tempat

### Pemantauan

- CPU, RAM, disk, dan jaringan untuk setiap server dan aplikasi
- Log langsung, dengan pencarian teks penuh selama 7 hari
- Pemeriksaan situs setiap menit dari beberapa server Anda
- Sertifikat SSL, perpanjangan domain, dan tugas cron yang tidak berjalan

### Peringatan

- Push, Telegram, Discord, WhatsApp, ntfy, dan webhook
- Jadwal jaga yang beralih saat tidak ada yang menjawab
- Insiden yang terbuka dan tertutup sendiri
- Peringatan beberapa hari sebelum disk penuh

### Kendali

- Jalankan, hentikan, mulai ulang, dan muat ulang aplikasi dengan sekali klik
- Situs dan aplikasi Docker diterapkan dari GitHub pada setiap push
- Cadangan harian database dan folder ke penyimpanan pilihan Anda
- Kueri hanya-baca di PostgreSQL, MySQL, dan SQLite

### Keamanan

- Pemeriksaan dua kali sehari untuk port terbuka, pembaruan yang belum terpasang, dan berkas .env yang terekspos
- Login SSH beserta negaranya, dan peringatan untuk yang baru
- Paket aplikasi diperiksa setiap hari terhadap kerentanan yang dikenal
- Penebak SSH berulang diblokir di semua server

### Berbagi

- Halaman status publik di domain Anda, dengan riwayat ketersediaan
- Akun tim, dibatasi pada server yang Anda pilih
- Token API hanya-baca, dan metrik Prometheus untuk Grafana
- Laporan ketersediaan bulanan

## Alat pemantau tidak boleh menjadi celah masuk

- Tidak perlu membuka port di server Anda: agen hanya membuat koneksi keluar.
- Tidak ada shell di browser: orang hanya bisa menjalankan tindakan yang Anda tentukan.
- Login dua faktor, kata sandi argon2id, dan log audit.
- Rahasia dienkripsi dengan AES-256, dan setiap pembaruan diperiksa dengan SHA-256.
- Data Anda tetap berada di database SQLite di server Anda sendiri.

## Pertanyaan

**Apakah Nodrella gratis?**

Ya, untuk pemakaian pribadi dan nonkomersial, di server sebanyak yang Anda mau. Perusahaan tidak boleh memakainya untuk bisnis.

**Apakah ini open source?**

Kode sumbernya tersedia. Anda boleh membaca, mengubah, dan membagikannya untuk tujuan nonkomersial, tetapi lisensinya tidak mengizinkan pemakaian komersial.

**Apa yang saya butuhkan?**

VPS kecil dengan Ubuntu 22.04 atau Debian 12 atau yang lebih baru, dan nama domain. Server yang dipantau memerlukan sistem yang sama, di Intel, AMD, atau ARM.

**Aplikasi apa saja yang bisa dipantau?**

Apa pun yang berjalan dengan PM2, systemd, atau Docker, situs statis yang disajikan Caddy, dan alamat web mana pun. Bahasa pemrograman tidak berpengaruh.

**Bagaimana jika server Nodrella mati?**

Aplikasi Anda tetap berjalan, dan agen menyimpan log terbaru sampai server itu kembali. Selama itu Anda tidak menerima peringatan, jadi tempatkan di VPS yang berbeda dari aplikasi Anda.

**Bagaimana cara memperbarui atau menghapusnya?**

Pembaruan cukup sekali klik di dasbor. Penghapusan cukup satu perintah, dan aplikasi Anda tidak disentuh.

## Bantu menjadikannya lebih baik

Nodrella berkembang bersama para penggunanya. Anda tidak perlu menulis kode untuk membantu.

- [Laporkan masalah atau usulkan ide](https://github.com/nourddinak/nodrella/issues/new)
- [Perbaiki atau tambahkan terjemahan](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [Kirim perubahan kode](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## Dokumentasi

Dokumentasi lengkap tersedia dalam bahasa Inggris.

- [Pasang](../install.md)
- [Instal dengan Docker](../docker.md)
- [Dokumentasi](../operations.md)
- [Perintah](../../COMMANDS.md)
- [Lisensi](../../LICENSE)
