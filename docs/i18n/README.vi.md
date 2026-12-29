<!-- Generated from site/i18n/vi.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <b>Tiếng Việt</b> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**Biết sự cố trước khách hàng của bạn**

Nodrella theo dõi ứng dụng trên tất cả máy chủ từ một bảng điều khiển do bạn tự vận hành. Nó tự tìm ứng dụng, báo cho bạn khi có lỗi và cho phép khởi động lại ngay từ điện thoại.

[Dùng thử bản demo trực tiếp](https://nodrella.bridgeapi.top/demo/) · [Trang web](https://nodrella.bridgeapi.top/vi/) · [Bản phát hành](https://github.com/nourddinak/nodrella/releases) · [Tài liệu](../install.md)

[![Tổng quan Nodrella: năm máy chủ, các ứng dụng, sự cố đang mở và mức dùng tài nguyên](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## Cài một máy chủ, mỗi VPS một lệnh

**1. Cài máy chủ trung tâm.** Trỏ tên miền đến một VPS nhỏ rồi chạy lệnh này. Nó thiết lập bảng điều khiển, HTTPS và sao lưu hằng ngày.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Hãy đổi ops.example.com thành tên miền của bạn trước khi chạy.**

**2. Thêm máy chủ của bạn.** Bảng điều khiển cung cấp một lệnh kèm token dùng một lần. Chạy lệnh đó trên từng VPS và nó sẽ tự kết nối.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Chọn ứng dụng.** Ứng dụng chạy bằng PM2, systemd, Docker hoặc Caddy được tự động tìm thấy. Hãy chọn những ứng dụng cần theo dõi.

Miễn phí cho mục đích cá nhân. Chạy trên Ubuntu và Debian.

## Mọi hoạt động của máy chủ, ở cùng một nơi

### Giám sát

- CPU, RAM, ổ đĩa và mạng của từng máy chủ và ứng dụng
- Log trực tiếp, tìm kiếm toàn văn trong 7 ngày
- Kiểm tra trang web mỗi phút từ nhiều máy chủ của bạn
- Chứng chỉ SSL, gia hạn tên miền và tác vụ cron không chạy

### Cảnh báo

- Thông báo đẩy, Telegram, Discord, WhatsApp, ntfy và webhook
- Lịch trực tự chuyển người khi không ai trả lời
- Sự cố tự mở và tự đóng
- Cảnh báo nhiều ngày trước khi ổ đĩa đầy

### Điều khiển

- Khởi động, dừng, khởi động lại và tải lại ứng dụng bằng một cú nhấp
- Triển khai trang web và ứng dụng Docker từ GitHub mỗi lần push
- Sao lưu cơ sở dữ liệu và thư mục hằng ngày vào nơi lưu trữ bạn chọn
- Truy vấn chỉ đọc trên PostgreSQL, MySQL và SQLite

### Bảo mật

- Kiểm tra hai lần mỗi ngày: cổng mở, bản cập nhật còn thiếu và tệp .env bị lộ
- Đăng nhập SSH kèm quốc gia, và cảnh báo khi có quốc gia mới
- Kiểm tra lỗ hổng đã biết trong các gói của ứng dụng mỗi ngày
- Chặn địa chỉ dò mật khẩu SSH nhiều lần trên mọi máy chủ

### Chia sẻ

- Trang trạng thái công khai trên tên miền của bạn, có lịch sử hoạt động
- Tài khoản cho nhóm, giới hạn ở các máy chủ bạn chọn
- Token API chỉ đọc và số liệu Prometheus cho Grafana
- Báo cáo thời gian hoạt động hằng tháng

## Công cụ giám sát không nên là lối xâm nhập

- Không cần mở cổng trên máy chủ: tác nhân chỉ kết nối ra ngoài.
- Không có dòng lệnh trong trình duyệt: chỉ chạy được những thao tác bạn đã định nghĩa.
- Đăng nhập hai lớp, mật khẩu argon2id và nhật ký kiểm tra.
- Thông tin bí mật được mã hóa bằng AES-256, mọi bản cập nhật đều được kiểm tra bằng SHA-256.
- Dữ liệu nằm trong cơ sở dữ liệu SQLite trên máy chủ của chính bạn.

## Câu hỏi

**Nodrella có miễn phí không?**

Có, cho mục đích cá nhân và phi thương mại, trên bao nhiêu máy chủ tùy thích. Các công ty không được dùng cho việc kinh doanh của mình.

**Đây có phải mã nguồn mở không?**

Mã nguồn được công khai. Bạn có thể đọc, sửa và chia sẻ cho mục đích phi thương mại, nhưng giấy phép không cho phép sử dụng thương mại.

**Tôi cần gì để chạy?**

Một VPS nhỏ chạy Ubuntu 22.04 hoặc Debian 12 trở lên và một tên miền. Các máy chủ được giám sát cần hệ điều hành tương tự, trên Intel, AMD hoặc ARM.

**Có thể giám sát những ứng dụng nào?**

Mọi thứ chạy bằng PM2, systemd hoặc Docker, trang tĩnh do Caddy phục vụ và bất kỳ địa chỉ web nào. Ngôn ngữ lập trình không quan trọng.

**Nếu máy chủ Nodrella bị sập thì sao?**

Ứng dụng của bạn vẫn chạy, và tác nhân giữ các log gần đây cho đến khi máy chủ trở lại. Trong lúc đó bạn không nhận được cảnh báo, vì vậy hãy đặt nó trên VPS khác với ứng dụng.

**Cập nhật hoặc gỡ bỏ thế nào?**

Cập nhật bằng một cú nhấp trong bảng điều khiển. Gỡ bỏ bằng một lệnh, ứng dụng của bạn không bị ảnh hưởng.

## Cùng cải thiện Nodrella

Nodrella phát triển nhờ những người sử dụng nó. Bạn không cần viết mã để giúp đỡ.

- [Báo lỗi hoặc đề xuất ý tưởng](https://github.com/nourddinak/nodrella/issues/new)
- [Sửa hoặc thêm bản dịch](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [Gửi thay đổi mã nguồn](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## Tài liệu

Tài liệu đầy đủ có bằng tiếng Anh.

- [Cài đặt](../install.md)
- [Cài đặt bằng Docker](../docker.md)
- [Tài liệu](../operations.md)
- [Lệnh](../../COMMANDS.md)
- [Giấy phép](../../LICENSE)
