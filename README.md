<p align="center">
  <b>English</b> ·
  <a href="docs/i18n/README.ar.md">العربية</a> ·
  <a href="docs/i18n/README.de.md">Deutsch</a> ·
  <a href="docs/i18n/README.es.md">Español</a> ·
  <a href="docs/i18n/README.fr.md">Français</a> ·
  <a href="docs/i18n/README.hi.md">हिन्दी</a> ·
  <a href="docs/i18n/README.id.md">Indonesia</a> ·
  <a href="docs/i18n/README.it.md">Italiano</a> ·
  <a href="docs/i18n/README.ja.md">日本語</a> ·
  <a href="docs/i18n/README.ko.md">한국어</a> ·
  <a href="docs/i18n/README.pl.md">Polski</a> ·
  <a href="docs/i18n/README.pt-BR.md">Português</a> ·
  <a href="docs/i18n/README.ru.md">Русский</a> ·
  <a href="docs/i18n/README.tr.md">Türkçe</a> ·
  <a href="docs/i18n/README.vi.md">Tiếng Việt</a> ·
  <a href="docs/i18n/README.zh-CN.md">简体中文</a>
</p>

<h1 align="center">
  <img src="web/public/icon-192.png" width="72" alt=""><br>
  Nodrella
</h1>

<p align="center">
  <b>Know it's down before your customers do.</b><br>
  Self-hosted monitoring and control for the apps on all your VPSs, in one dashboard.
</p>

<p align="center">
  <a href="https://github.com/nourddinak/nodrella/actions/workflows/ci.yml"><img src="https://github.com/nourddinak/nodrella/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <a href="https://github.com/nourddinak/nodrella/releases/latest"><img src="https://img.shields.io/github/v/release/nourddinak/nodrella?label=release&color=15803d" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-free%20for%20non--commercial%20use-0c0c0c" alt="License: free for non-commercial use, source-available"></a>
</p>

<p align="center">
  <a href="https://nodrella.bridgeapi.top/demo/"><b>Live demo</b></a> ·
  <a href="https://nodrella.bridgeapi.top/">Website</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="docs/install.md">Install guide</a> ·
  <a href="docs/operations.md">Operations</a> ·
  <a href="COMMANDS.md">Commands</a> ·
  <a href="https://github.com/nourddinak/nodrella/releases">Releases</a>
</p>

[![checkout-api is in a crash loop: its logs show why, one click restarts it, and the incident closes](site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

<p align="center"><a href="https://nodrella.bridgeapi.top/demo/">Try it yourself in the live demo</a>. No sign-up, and nothing to install.</p>

Nodrella finds the apps running on your servers, watches them, wakes the right person when one breaks, and lets them fix it from a phone. You host it yourself: one small server for the dashboard and a light agent on each VPS.

- **One command to install**, one more for each VPS you add.
- **No open ports on your servers.** The agents only connect out.
- **Your data stays with you**, in SQLite on your own server.
- **Free** for personal and non-commercial use.

## Quick start

You need a small VPS with Ubuntu 22.04+ or Debian 12+ and a domain that points at it.

**1. Install the central server:**

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> [!IMPORTANT]
> Change `ops.example.com` to **your own domain** before you run it. It is only an example, and the installer stops if you leave it in.

It downloads the latest release, checks its SHA-256, sets up HTTPS with Caddy and daily backups, and prints a one-time setup code. Caddy sites you already have are left alone.

**2. Open `https://ops.example.com`**, enter the setup code and create your account.

**3. Add your servers.** Go to Servers → Add server and run the command it shows on each VPS:

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

Your apps show up under Discoveries a few seconds later. Pick the ones to watch.

**Prefer Docker?** The central server also runs from [`compose.yml`](compose.yml). See the [Docker guide](docs/docker.md).

## What it does

### Monitoring

- **Finds your apps by itself:** PM2 processes, systemd services, Docker containers, static sites served by Caddy, project folders, ports, git info and domains.
- **Metrics:** CPU, RAM, disk and network, per server and per app.
- **Logs:** live tail and 7 days of full-text search, across every server.
- **Uptime:** website checks every minute, from the dashboard and from your other servers, so you see when a site is down only from some places.
- **Domains:** certificate and domain registration expiry, with alerts 14 days ahead.
- **Cron jobs:** crontabs and systemd timers are found for you, with an alert when one fails or does not run on time.
- **Disk rescue:** see what fills a disk, clean the safe parts in one click, and get warned days before it is full.

![Logs from every server, live and searchable](site/img/logs.webp)

### Alerts and on-call

- **Incidents open and close by themselves** for downtime, crash loops, failing checks, high resource use, repeated errors and text you choose in the logs.
- **Channels:** push to phone or desktop, Telegram, Discord, WhatsApp, ntfy, or a signed webhook.
- **On-call:** a weekly rotation with cover, swaps and days off. If nobody acknowledges, the next person is paged.
- **Voice calls (optional):** with your WhatsApp and Gemini API key connected, an AI voice explains the incident when you pick up, and can restart an app once you confirm.
- **Maintenance mode:** pause alerts while you deploy, and get a summary if something is still broken afterwards.
- **Postmortems:** a timeline built from the incident, deploys, alerts and actions.
- **Phone app (coming soon):** an Android app that rings for alerts and on-call pages.

### Control

- **Start, stop, restart and reload** apps, plus commands you define for each app.
- **Deploy from GitHub:** static sites and Docker apps, again on every push, with HTTPS through Caddy.
- **Backups:** databases and folders, every day, to storage you choose.
- **Databases:** browse PostgreSQL, MySQL and SQLite with read-only queries.
- **Docker:** every container with its ports, and private registries.

### Security of your servers

- **Twice-daily checks**, each with a fix: SSH password login, missing security updates, failed login bursts, open ports, readable `.env` files, and sites leaking `.git` or `.env`.
- **SSH logins** with their country, and alerts for new countries and keys.
- **Block repeat SSH guessers** on every server at once.
- **Known vulnerabilities** in your apps' packages, checked daily against OSV.dev.

### Sharing

- **Public status pages** (`/status`, `/status/<name>` or their own domains) with your logo and colours, 30 to 90 days of history, notices, email and webhook subscribers, a badge, and optional password.
- **Team accounts:** operators, viewers and clients, limited to some servers if you want.
- **API tokens and Prometheus:** read-only tokens for scripts and Grafana, and `/metrics`.

<p align="center"><img src="site/img/status.webp" width="560" alt="A public status page with 90 days of uptime history"></p>

## Guides

- [Nodrella, Uptime Kuma or Beszel?](https://nodrella.bridgeapi.top/guides/nodrella-vs-uptime-kuma-vs-beszel/) What each one does, and when to pick another tool.
- [Monitor PM2 apps on several servers](https://nodrella.bridgeapi.top/guides/monitor-pm2-on-multiple-servers/)
- [Get a Telegram message when your website is down](https://nodrella.bridgeapi.top/guides/telegram-alert-when-website-is-down/)

## How it works

```mermaid
flowchart LR
  you["You, on a phone or laptop"] -- HTTPS --> server["Central server<br>dashboard, SQLite, alerts"]
  a1["Agent on VPS 1"] -- WSS --> server
  a2["Agent on VPS 2"] -- WSS --> server
  a3["Agent on VPS 3"] -- WSS --> server
  server --> alerts["Push, Telegram, Discord,<br>WhatsApp, ntfy, webhook"]
```

- **`ops-server`** is a single Go binary with the dashboard and SQLite built in.
- **`ops-agent`** is a small systemd service on each VPS. It connects out over WSS and keeps recent logs while the server is away.

Put the central server on a different VPS from your apps: if both go down together, nothing is left to alert you.

## Is it safe?

- There is no browser shell. People can only run built-in actions and the commands you defined.
- Passwords use argon2id, with optional two-factor sign-in, lockout and an audit log.
- Secrets are encrypted with AES-256-GCM, and updates are checked with SHA-256.
- The agent runs as root, because it has to see every user's apps. Whoever controls the central server can restart your apps, so turn on 2FA. The [security model](docs/operations.md#security-model) has the details, including how to refuse custom commands on a VPS.

## Manage, update, remove

The installer adds a `nodrella` command on the central server:

```bash
nodrella status            # is it running?
sudo nodrella doctor       # find and explain problems
sudo nodrella backup       # back up now
sudo nodrella update       # update, and roll back if it does not start
```

See every command in [COMMANDS.md](COMMANDS.md).

- **Update:** click **Update now** when the dashboard shows a new release. Agents can update in the same click.
- **Remove an agent** (run on that VPS; your apps are not touched):

  ```bash
  curl -fsSL https://ops.example.com/uninstall.sh | sudo bash
  ```

- **Remove the central server** (add `--purge` to delete its data too):

  ```bash
  curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --uninstall
  ```

## Questions

<details>
<summary><b>Is it free? Is it open source?</b></summary>

It is free for personal and other non-commercial use, on as many servers as you like. Companies may not use it for their business. That makes it source-available, not open source: you can read, change and share the code, but not commercially. See [License](#license).
</details>

<details>
<summary><b>Which apps can it monitor?</b></summary>

Anything that runs with PM2, systemd or Docker, static sites served by Caddy, and any website address. The programming language does not matter.
</details>

<details>
<summary><b>What happens if the Nodrella server goes down?</b></summary>

Your apps keep running, and the agents hold on to recent logs until it is back. You get no alerts in the meantime.
</details>

<details>
<summary><b>Can I use my own reverse proxy, or Cloudflare?</b></summary>

Yes to both. Install with `--no-caddy` to use your own proxy on the same host. Cloudflare's proxy works without changes. See the [install guide](docs/install.md#2-caddy).
</details>

## Building from source

You need Go 1.26+ and Node.js 20+.

```powershell
./scripts/build.ps1 -Version 1.0.0            # pwsh works on Linux and macOS too
```

The script builds the UI, the Linux agents (amd64 and arm64) that are embedded into the server, and `ops-server` for this machine and for Linux, into `bin/`. `-Release` also writes `bin/SHA256SUMS`.

For development:

```powershell
cd web; npm ci; npm run build; cd ..
go test ./...
cd web; npm run dev          # UI on Vite, proxies /api and /ws to an ops-server on :8090
```

| Path | What |
|---|---|
| `cmd/server`, `cmd/agent` | entry points |
| `internal/server/…` | API, auth, fleet hub, apps, logs, metrics, commands, incidents, notifications |
| `internal/agent/…` | discovery, process managers, log tailing, commands, health checks, storage, self-update |
| `internal/proto` | the agent ↔ server protocol (JSON envelopes over WebSocket) |
| `web/` | React dashboard, embedded into `ops-server` |
| `scripts/` | build script, server installer and the `nodrella` command |
| `deploy/` | the Caddy site file the installer uses, embedded into `ops-server` |
| `site/` | the website and the translated READMEs: edit `site/i18n/`, then run `node site/build.mjs` |

## Contributing

Everyone is welcome, and you do not need to write code to help:

- **Found a bug or have an idea?** [Open an issue](https://github.com/nourddinak/nodrella/issues/new).
- **Speak another language?** Fix or add a translation in [`site/i18n/`](site/i18n).
- **Want to change the code?** [CONTRIBUTING.md](CONTRIBUTING.md) explains how to send a pull request. Every change is reviewed before it is merged.
- **Like it?** A star helps others find it.

Thanks to [everyone who has contributed](https://github.com/nourddinak/nodrella/graphs/contributors).

**Security issues:** report them privately through GitHub's "Report a vulnerability" button on this repository, not in public issues.

## License

Source-available under the [PolyForm Noncommercial License 1.0.0](LICENSE): you may use, change and share Nodrella for free for any non-commercial purpose. Charities, schools and public institutions may use it too. Companies may not use it for their business, and nobody may sell it.
