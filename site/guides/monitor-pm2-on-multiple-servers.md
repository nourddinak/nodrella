# Monitor PM2 apps on several servers

> See every PM2 process on all your VPSs in one dashboard, with logs, crash alerts and a Restart button. Self-hosted and free for personal use.

`pm2 monit` shows one server at a time, and only while you are logged in. This guide puts the PM2 apps of all your servers on one page and sends you an alert when one crashes.

You need one small VPS for the dashboard, with a domain that points at it, and root access to the servers that run PM2. They need Ubuntu 22.04 or Debian 12, or newer.

## 1. Install the dashboard

Change `ops.example.com` to your own domain, then run this on the small VPS:

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

It prints a setup code. Open your domain, enter the code and create your account. If you prefer containers, follow the [Docker guide](https://github.com/nourddinak/nodrella/blob/main/docs/docker.md) instead.

Use a different VPS from your apps. If both go down together, nothing is left to alert you.

## 2. Connect each server

In the dashboard, open **Servers**, then **Add server**. It shows a command with a token that works once, for one hour. Run it on the server with PM2:

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

The agent only connects out, so you do not open any port.

## 3. Pick your apps

After a few seconds your PM2 processes are listed under **Discoveries**. Press **Add** on the ones to watch.

The agent looks for PM2 in `/root/.pm2` and in every `/home/*/.pm2`, and also where nvm puts it. If an app is missing, run this on that server to see what was found:

```bash
sudo ops-agent inventory
```

## 4. What you get

- **Status and restarts.** An app that restarts 5 times in 10 minutes opens a crash loop incident. You can change both numbers under **Settings**, then **Incidents**.
- **Logs.** The output and error logs of every app, live, with 7 days of search.
- **CPU and memory** for each app, including its child processes.
- **Restart, reload, stop and start**, from the app's page. For PM2 apps, Restart runs `pm2 restart` as the user who owns the process.
- **Health checks.** Give an app an address such as `http://127.0.0.1:3000/health` and the agent asks it from inside the server.

Add a place to send alerts next: [get a Telegram message when a site goes down](../telegram-alert-when-website-is-down/).
