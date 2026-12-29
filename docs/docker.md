# Run the central server with Docker

For people who prefer containers. The [normal installer](install.md) does more for you (daily backups, one-click updates, the `nodrella` command), so use that one if you have no preference.

You need a Linux server (amd64 or arm64) with Docker and its Compose plugin, a domain that points at it, and ports 80 and 443 open and unused. Docker Desktop on Windows or macOS is not supported.

## Install

```bash
mkdir nodrella && cd nodrella
curl -fsSLO https://raw.githubusercontent.com/nourddinak/nodrella/main/compose.yml
echo "DOMAIN=ops.example.com" > .env
docker compose up -d
```

> [!IMPORTANT]
> Change `ops.example.com` to **your own domain** before you run it.

This starts two containers: the Nodrella server, and Caddy, which gets the HTTPS certificate.

Then read the one-time setup code, open your domain and create your account:

```bash
docker compose logs nodrella | grep setup
```

## Add your servers

Same as always: **Servers → Add server**, and run the command it shows on each VPS. The agent is a systemd service, not a container, because it has to see and restart the apps on that VPS.

## Update

```bash
docker compose pull && docker compose up -d
```

The dashboard tells you when a new version is out, but cannot update itself in Docker. Agents still update from the dashboard. To stay on one version, change `latest` in `compose.yml` to a [release number](https://github.com/nourddinak/nodrella/releases) without the `v`.

## Back up

The database and the secret key are in the `nodrella_data` volume. This copies both to the current folder:

```bash
docker compose exec nodrella ops-server backup /data/backup.db
docker compose cp nodrella:/data/backup.db ./nodrella-backup.db
docker compose cp nodrella:/data/secret.key ./secret.key
docker compose exec nodrella rm /data/backup.db
```

Keep `secret.key` somewhere safe and private: without it, 2FA and the saved notification tokens cannot be read.

## Locked out

```bash
docker compose exec nodrella ops-server reset-admin
```

## You already have a web server on this machine

Start only Nodrella, and point your proxy at `127.0.0.1:8090`:

```bash
docker compose up -d nodrella
```

The proxy must run on the same machine and send `X-Forwarded-For` and `X-Forwarded-Proto`. If port 8090 is taken, add `OPS_LISTEN: 127.0.0.1:8091` under `environment` in `compose.yml` and use that port.

## Why the host network?

The containers use `network_mode: host`. Nodrella listens only on `127.0.0.1` and believes a visitor's address only when a proxy on the same machine reports it. On a normal Docker network every visitor would seem to have the same address, and one person's wrong passwords would lock out everyone.

## What is different from the normal install

- No `nodrella` command, automatic daily backups or one-click dashboard updates.
- Status pages on their own domain need a proxy you set up yourself: Nodrella cannot edit Caddy's settings here.
- WhatsApp voice notes are off, because the image does not include ffmpeg.

## Remove

```bash
docker compose down        # keeps your data
docker compose down -v     # deletes your data too
```
