<!-- Generated from site/i18n/zh-CN.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <b>简体中文</b></p>

# Nodrella

**比客户更早知道服务宕机**

Nodrella 用一个由你自己托管的面板，监控所有服务器上的应用。它会自动发现应用，在出故障时通知你，并让你用手机就能重启。

[试用在线演示](https://nodrella.bridgeapi.top/demo/) · [网站](https://nodrella.bridgeapi.top/zh-CN/) · [版本发布](https://github.com/nourddinak/nodrella/releases) · [文档](../install.md)

[![Nodrella 总览：五台服务器及其应用、未解决的事件和资源占用](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## 安装一台服务器，每台 VPS 一条命令

**1. 安装中心服务器.** 把域名指向一台小型 VPS，然后运行这条命令。它会配置好面板、HTTPS 和每日备份。

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **运行前，请把 ops.example.com 换成你自己的域名。**

**2. 添加你的服务器.** 面板会给出一条带一次性令牌的命令。在每台 VPS 上运行，它就会自动连接。

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. 选择应用.** 使用 PM2、systemd、Docker 或 Caddy 运行的应用会被自动发现。选择要监控的即可。

个人使用免费。支持 Ubuntu 和 Debian。

## 服务器的一切动态，尽在一处

### 监控

- 每台服务器和每个应用的 CPU、内存、磁盘和网络
- 实时日志，支持 7 天全文搜索
- 每分钟从你的多台服务器检查网站
- SSL 证书、域名续期和未按时运行的定时任务

### 告警

- 推送、Telegram、Discord、WhatsApp、ntfy 和 webhook
- 值班轮换，无人响应时自动转给下一位
- 事件自动创建、自动关闭
- 磁盘写满前几天就会提醒

### 操作

- 一键启动、停止、重启和重新加载应用
- 每次 push 都从 GitHub 部署网站和 Docker 应用
- 每天把数据库和文件夹备份到你选择的存储
- 对 PostgreSQL、MySQL 和 SQLite 执行只读查询

### 安全

- 每天两次检查开放端口、缺失的更新和暴露的 .env 文件
- 显示 SSH 登录所在的国家/地区，出现新的会告警
- 每天检查应用依赖包中的已知漏洞
- 在所有服务器上封禁反复猜测 SSH 密码的地址

### 共享

- 使用自有域名的公开状态页，附可用率历史
- 团队账号，可限定能访问的服务器
- 只读 API 令牌，以及供 Grafana 使用的 Prometheus 指标
- 每月可用率报告

## 监控工具不该成为入侵的入口

- 服务器无需开放端口：代理只会主动向外连接。
- 浏览器里没有命令行：只能执行你预先定义的操作。
- 双重验证登录、argon2id 密码哈希和审计日志。
- 机密信息使用 AES-256 加密，每次更新都经过 SHA-256 校验。
- 数据保存在你自己服务器上的 SQLite 数据库中。

## 常见问题

**Nodrella 免费吗？**

个人及其他非商业用途免费，服务器数量不限。公司不得将其用于商业经营。

**它是开源的吗？**

源代码是公开可见的。你可以出于非商业目的阅读、修改和分享代码，但许可证不允许商业使用。

**运行它需要什么？**

一台运行 Ubuntu 22.04、Debian 12 或更高版本的小型 VPS，以及一个域名。被监控的服务器也需要同样的系统，支持 Intel、AMD 和 ARM。

**它能监控哪些应用？**

任何用 PM2、systemd 或 Docker 运行的程序、由 Caddy 提供的静态网站，以及任意网址。与编程语言无关。

**如果 Nodrella 服务器自己宕机了呢？**

你的应用会继续运行，代理会保留近期日志直到它恢复。期间你收不到告警，所以请把它放在与应用不同的 VPS 上。

**如何更新或卸载？**

在面板中点一下即可更新。一条命令即可卸载，不会影响你的应用。

## 一起把它做得更好

Nodrella 因使用者而不断进步。不会写代码也能帮忙。

- [反馈问题或提出想法](https://github.com/nourddinak/nodrella/issues/new)
- [修正或添加翻译](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [提交代码改动](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## 文档

完整文档为英文。

- [安装](../install.md)
- [使用 Docker 安装](../docker.md)
- [文档](../operations.md)
- [命令](../../COMMANDS.md)
- [许可证](../../LICENSE)
