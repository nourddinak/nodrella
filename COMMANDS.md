# Fleetwatch server commands

`fleetwatch` runs, checks, fixes, updates and removes the Fleetwatch central server
(`ops-server`) on a Linux VPS with systemd. The installer puts it in
`/usr/local/bin/fleetwatch`, with bash completion.

- Commands marked **sudo: yes** change the system or read the settings file: run them
  with `sudo`. Without it they say so instead of failing halfway.
- Every command that deletes or replaces something asks first, and backs up first.
  Add `--yes` to answer yes in scripts.
- Settings are read from `/etc/ops-server.env`; the data lives in `/var/lib/ops-server`,
  backups in `/var/lib/ops-server/backups`.

This file is generated from the helper itself (`fleetwatch help --markdown`), so it
always lists exactly what `fleetwatch help` lists.

## Contents

- [Help](#help)
  - [`fleetwatch help [COMMAND]`](#fleetwatch-help-command)
  - [`fleetwatch completion`](#fleetwatch-completion)
- [Info](#info)
  - [`fleetwatch status`](#fleetwatch-status)
  - [`fleetwatch status --json`](#fleetwatch-status---json)
  - [`fleetwatch health`](#fleetwatch-health)
  - [`fleetwatch url`](#fleetwatch-url)
  - [`fleetwatch version`](#fleetwatch-version)
  - [`fleetwatch info`](#fleetwatch-info)
  - [`fleetwatch ports`](#fleetwatch-ports)
  - [`fleetwatch disk`](#fleetwatch-disk)
  - [`fleetwatch doctor`](#fleetwatch-doctor)
- [Service](#service)
  - [`fleetwatch start`](#fleetwatch-start)
  - [`fleetwatch stop`](#fleetwatch-stop)
  - [`fleetwatch restart`](#fleetwatch-restart)
  - [`fleetwatch enable`](#fleetwatch-enable)
  - [`fleetwatch disable`](#fleetwatch-disable)
  - [`fleetwatch logs [N]`](#fleetwatch-logs-n)
  - [`fleetwatch logs --since TIME`](#fleetwatch-logs---since-time)
  - [`fleetwatch logs --errors`](#fleetwatch-logs---errors)
  - [`fleetwatch logs --export FILE`](#fleetwatch-logs---export-file)
- [Config](#config)
  - [`fleetwatch config`](#fleetwatch-config)
  - [`fleetwatch config show`](#fleetwatch-config-show)
  - [`fleetwatch config get KEY`](#fleetwatch-config-get-key)
  - [`fleetwatch config set KEY VALUE`](#fleetwatch-config-set-key-value)
  - [`fleetwatch config unset KEY`](#fleetwatch-config-unset-key)
  - [`fleetwatch config check`](#fleetwatch-config-check)
- [Domain and network](#domain-and-network)
  - [`fleetwatch domain`](#fleetwatch-domain)
  - [`fleetwatch domain set NEW`](#fleetwatch-domain-set-new)
  - [`fleetwatch port`](#fleetwatch-port)
  - [`fleetwatch port set N`](#fleetwatch-port-set-n)
  - [`fleetwatch port random`](#fleetwatch-port-random)
  - [`fleetwatch https`](#fleetwatch-https)
  - [`fleetwatch firewall`](#fleetwatch-firewall)
- [Updates](#updates)
  - [`fleetwatch update [vX.Y.Z]`](#fleetwatch-update-vxyz)
  - [`fleetwatch update --check`](#fleetwatch-update---check)
  - [`fleetwatch releases [N]`](#fleetwatch-releases-n)
  - [`fleetwatch changelog [vX.Y.Z]`](#fleetwatch-changelog-vxyz)
  - [`fleetwatch rollback`](#fleetwatch-rollback)
  - [`fleetwatch autoupdate on|off`](#fleetwatch-autoupdate-onoff)
  - [`fleetwatch autoupdate status`](#fleetwatch-autoupdate-status)
- [Data](#data)
  - [`fleetwatch backup`](#fleetwatch-backup)
  - [`fleetwatch backups`](#fleetwatch-backups)
  - [`fleetwatch restore FILE`](#fleetwatch-restore-file)
  - [`fleetwatch backup prune [KEEP]`](#fleetwatch-backup-prune-keep)
  - [`fleetwatch backup schedule [TIME|off]`](#fleetwatch-backup-schedule-timeoff)
  - [`fleetwatch export FILE`](#fleetwatch-export-file)
  - [`fleetwatch import FILE`](#fleetwatch-import-file)
  - [`fleetwatch db`](#fleetwatch-db)
  - [`fleetwatch db check`](#fleetwatch-db-check)
  - [`fleetwatch db vacuum`](#fleetwatch-db-vacuum)
  - [`fleetwatch reset`](#fleetwatch-reset)
- [Users and admin](#users-and-admin)
  - [`fleetwatch setup-code`](#fleetwatch-setup-code)
  - [`fleetwatch create-admin USERNAME`](#fleetwatch-create-admin-username)
  - [`fleetwatch reset-password [USERNAME]`](#fleetwatch-reset-password-username)
  - [`fleetwatch reset-2fa [USERNAME]`](#fleetwatch-reset-2fa-username)
  - [`fleetwatch unlock [USERNAME]`](#fleetwatch-unlock-username)
  - [`fleetwatch users`](#fleetwatch-users)
  - [`fleetwatch sessions`](#fleetwatch-sessions)
  - [`fleetwatch logout-all`](#fleetwatch-logout-all)
  - [`fleetwatch audit [N]`](#fleetwatch-audit-n)
- [Maintenance](#maintenance)
  - [`fleetwatch cleanup`](#fleetwatch-cleanup)
  - [`fleetwatch fix-permissions`](#fleetwatch-fix-permissions)
  - [`fleetwatch repair`](#fleetwatch-repair)
  - [`fleetwatch self-update`](#fleetwatch-self-update)
  - [`fleetwatch support-bundle [FILE]`](#fleetwatch-support-bundle-file)
  - [`fleetwatch exec -- ARGS`](#fleetwatch-exec----args)
  - [`fleetwatch uninstall`](#fleetwatch-uninstall)
  - [`fleetwatch uninstall --purge`](#fleetwatch-uninstall---purge)

## Help

### `fleetwatch help [COMMAND]`

List every command, or show the details of one. Running fleetwatch with no command shows the same list.

- **sudo:** no
- **Options:**
  - `COMMAND`: the command to explain, e.g. `update` or `config set`

```bash
fleetwatch help
```

```bash
fleetwatch help backup
```

### `fleetwatch completion`

Print the bash completion script. The installer puts it in /etc/bash_completion.d/fleetwatch, so commands complete with Tab in new shells.

- **sudo:** no
- **Options:** none

```bash
fleetwatch completion | sudo tee /etc/bash_completion.d/fleetwatch >/dev/null
```

## Info

### `fleetwatch status`

Service state, health, URL, version, uptime, port and memory. Exits 0 when the server runs and answers its health check, 1 otherwise.

- **sudo:** no
- **Options:** none

```bash
fleetwatch status
```

### `fleetwatch status --json`

The same as status, as JSON for scripts.

- **sudo:** no
- **Options:** none

```bash
fleetwatch status --json
```

### `fleetwatch health`

Only the health check: exit code 0 when healthy, 1 when not. Asks the server's own /api/health on its local port. Quiet with --quiet, for cron jobs and monitors.

- **sudo:** no
- **Options:**
  - `--quiet`: print nothing, only set the exit code

```bash
fleetwatch health || echo "Fleetwatch is down"
```

### `fleetwatch url`

The dashboard's public URL.

- **sudo:** no
- **Options:** none

```bash
fleetwatch url
```

### `fleetwatch version`

The installed version, the newest release and this helper's version.

- **sudo:** no
- **Options:** none

```bash
fleetwatch version
```

### `fleetwatch info`

Paths, service user, port, domain, settings file, data size and backups. Without sudo it shows what it can read; with sudo it shows everything.

- **sudo:** no
- **Options:** none

```bash
sudo fleetwatch info
```

### `fleetwatch ports`

What Fleetwatch and Caddy listen on. Process names show only with sudo.

- **sudo:** no
- **Options:** none

```bash
sudo fleetwatch ports
```

### `fleetwatch disk`

Size of the data, backups and logs, and the free disk space.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch disk
```

### `fleetwatch doctor`

Check everything and print ✓ or ✗ with the fix for each problem. Checks the service, health, port, settings file (against the known settings), permissions, disk space, Caddy (validated as the caddy user), DNS, the HTTPS certificate and its days left, the firewall, the one-click update helper, the clock (2FA codes need it), recent backups and newer releases. Exits 1 when any check fails. Run it with sudo to get every check.

- **sudo:** no
- **Options:** none

```bash
sudo fleetwatch doctor
```

## Service

### `fleetwatch start`

Start the server and wait until it answers.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch start
```

### `fleetwatch stop`

Stop the server (agents buffer their logs until it is back).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch stop
```

### `fleetwatch restart`

Restart the server, wait up to 30 s for its health check and say OK or what to check.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch restart
```

### `fleetwatch enable`

Start the server on boot.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch enable
```

### `fleetwatch disable`

Do not start the server on boot (does not stop it now).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch disable
```

### `fleetwatch logs [N]`

Follow the server's log, showing the last N lines first (default 100). Needs sudo unless your user is in the adm or systemd-journal group. Stops following when the output is not a terminal.

- **sudo:** no
- **Options:**
  - `N`: how many earlier lines to show first
  - `--no-follow`: print and exit

```bash
fleetwatch logs 200
```

### `fleetwatch logs --since TIME`

The log from a point in time, without following.

- **sudo:** no
- **Options:**
  - `TIME`: anything journalctl understands: "1 hour ago", "today", "2026-12-08 09:00"

```bash
fleetwatch logs --since "1 hour ago"
```

### `fleetwatch logs --errors`

Only warnings and errors. Combines with N and --since.

- **sudo:** no
- **Options:** none

```bash
fleetwatch logs --errors --since today
```

### `fleetwatch logs --export FILE`

Save the whole log to FILE, secrets masked. Combines with --since. The file is created with mode 600.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch logs --export /root/fleetwatch.log --since "2 days ago"
```

## Config

### `fleetwatch config`

Open the settings file in $EDITOR, check it, then offer to restart. Edits a copy; a copy with mistakes is not saved.

- **sudo:** yes
- **Options:** none

```bash
sudo EDITOR=nano fleetwatch config
```

### `fleetwatch config show`

Every setting, secrets masked (****).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch config show
```

### `fleetwatch config get KEY`

One setting's value (secrets too: it prints exactly what is stored).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch config get OPS_PUBLIC_URL
```

### `fleetwatch config set KEY VALUE`

Check and save a setting, then restart the server. OPS_LISTEN goes through `port set` and OPS_PUBLIC_URL through `domain set`, so Caddy follows. Unknown keys need confirming.

- **sudo:** yes
- **Options:**
  - `KEY VALUE`: e.g. OPS_UPDATE_SOURCE off, FLEETWATCH_BACKUP_KEEP 30

```bash
sudo fleetwatch config set FLEETWATCH_BACKUP_KEEP 30
```

### `fleetwatch config unset KEY`

Remove a setting (required settings cannot be removed), then restart.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch config unset OPS_UPDATE_SOURCE
```

### `fleetwatch config check`

Missing, unknown and invalid settings, compared with the known settings. The known settings are listed in .env.example in the repository. Exits 1 when something is wrong.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch config check
```

## Domain and network

### `fleetwatch domain`

The dashboard's domain.

- **sudo:** no
- **Options:** none

```bash
fleetwatch domain
```

### `fleetwatch domain set NEW`

Move the dashboard to a new domain: OPS_PUBLIC_URL, the Caddy site and a safe Caddy reload. The old domain keeps working as an alias, because agents connect to the address they were installed with. Re-run the agent install command on each VPS, then drop the old domain with --only.

- **sudo:** yes
- **Options:**
  - `--only`: serve only NEW, without the old domain

```bash
sudo fleetwatch domain set ops.example.org
```

### `fleetwatch port`

The local port the server listens on.

- **sudo:** no
- **Options:** none

```bash
fleetwatch port
```

### `fleetwatch port set N`

Move the server to port N (checked free), update Caddy and restart. If the server or Caddy does not come up on the new port, the old port is put back.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch port set 24816
```

### `fleetwatch port random`

Move the server to a random free port between 20000 and 39999.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch port random
```

### `fleetwatch https`

The HTTPS certificate Caddy serves: issuer, expiry, days left.

- **sudo:** no
- **Options:** none

```bash
fleetwatch https
```

### `fleetwatch firewall`

Open ports 80 and 443 in ufw, firewalld or iptables. The server's own port stays on loopback and is never opened.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch firewall
```

## Updates

### `fleetwatch update [vX.Y.Z]`

Install the newest release, or the one given (also to downgrade). Downloads the release, checks its SHA-256 and that it reports the right version, backs up, keeps the current binary as ops-server.prev, swaps it in atomically and restarts. If the new version does not answer its health check within 30 s, the previous one is put back by itself. Also updates this helper.

- **sudo:** yes
- **Options:**
  - `vX.Y.Z`: the release to install
  - `--force`: reinstall the same version

```bash
sudo fleetwatch update
```

```bash
sudo fleetwatch update v0.9.160
```

### `fleetwatch update --check`

Is there a newer release? Changes nothing.

- **sudo:** no
- **Options:** none

```bash
fleetwatch update --check
```

### `fleetwatch releases [N]`

The newest N releases (default 10), the installed one marked.

- **sudo:** no
- **Options:** none

```bash
fleetwatch releases
```

### `fleetwatch changelog [vX.Y.Z]`

Release notes of the newest release, or of the one given.

- **sudo:** no
- **Options:** none

```bash
fleetwatch changelog v0.9.161
```

### `fleetwatch rollback`

Go back to the version that ran before the last update. Swaps ops-server and ops-server.prev, so a second rollback undoes the first.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch rollback
```

### `fleetwatch autoupdate on|off`

Turn scheduled updates on or off (a systemd timer, daily around 04:30). A release that failed and was rolled back is not tried again by the timer.

- **sudo:** yes
- **Options:**
  - `TIME`: with on: when to run, e.g. `autoupdate on 05:00`

```bash
sudo fleetwatch autoupdate on
```

### `fleetwatch autoupdate status`

Whether scheduled updates are on, and the next run.

- **sudo:** no
- **Options:** none

```bash
fleetwatch autoupdate status
```

## Data

### `fleetwatch backup`

Back up the data now, consistently while the server runs. Writes /var/lib/ops-server/backups/fleetwatch-backup-DATE.tar.gz (mode 600): the databases (copied with SQLite's VACUUM INTO), the secret key and the rest of the data directory. Settings are not in it; use export for that.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch backup
```

### `fleetwatch backups`

List the backups with their size and date.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch backups
```

### `fleetwatch restore FILE`

Restore a backup: asks first, backs up the current data, restores, restarts.

- **sudo:** yes
- **Options:**
  - `FILE`: a path, or a name from `fleetwatch backups`

```bash
sudo fleetwatch restore fleetwatch-backup-20261208-031500.tar.gz
```

### `fleetwatch backup prune [KEEP]`

Delete all but the newest KEEP backups (default FLEETWATCH_BACKUP_KEEP, else 14).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch backup prune 7
```

### `fleetwatch backup schedule [TIME|off]`

Show or change the daily automatic backup (default 03:15), or turn it off. Each automatic backup also prunes old ones down to FLEETWATCH_BACKUP_KEEP.

- **sudo:** yes
- **Options:**
  - `TIME`: HH:MM, or any systemd calendar expression, e.g. "Sun 02:00"

```bash
sudo fleetwatch backup schedule 02:30
```

### `fleetwatch export FILE`

A full, portable export: data and settings. The export holds secrets (the secret key, password hashes, notification credentials): keep it safe. Bring it to a new server with import.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch export /root/fleetwatch-export.tar.gz
```

### `fleetwatch import FILE`

Import an export (or a backup), also on a new server. Install Fleetwatch on the new server first. The local port and data directory are kept; the domain comes from the export, and Caddy follows.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch import /root/fleetwatch-export.tar.gz
```

### `fleetwatch db`

Open an SQLite shell on the database, as the service user. Needs the sqlite3 package. Changes are live: take a backup first.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch db
```

### `fleetwatch db check`

Integrity check of every database.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch db check
```

### `fleetwatch db vacuum`

Compact every database (safe while the server runs).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch db vacuum
```

### `fleetwatch reset`

Wipe all data and start over with the setup wizard (type the name to confirm; backs up first).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch reset
```

## Users and admin

### `fleetwatch setup-code`

Show the one-time setup code of a fresh install.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch setup-code
```

### `fleetwatch create-admin USERNAME`

Create the owner account from the console instead of the setup wizard.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch create-admin alice
```

### `fleetwatch reset-password [USERNAME]`

Set a new password for the owner (default) or a team member; signs them out.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch reset-password
```

### `fleetwatch reset-2fa [USERNAME]`

Turn off 2FA for the owner (default) or a team member; signs them out.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch reset-2fa bob
```

### `fleetwatch unlock [USERNAME]`

Re-enable a disabled team member, or without a name clear sign-in lockouts (restarts the server).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch unlock bob
```

### `fleetwatch users`

The owner and team members: role, 2FA, state, last sign-in.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch users
```

### `fleetwatch sessions`

Who is signed in, from where.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch sessions
```

### `fleetwatch logout-all`

Sign out every session.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch logout-all
```

### `fleetwatch audit [N]`

The N most recent security events (default 30).

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch audit 100
```

## Maintenance

### `fleetwatch cleanup`

Remove backups beyond the ones kept, the rollback binary and leftover temp files.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch cleanup
```

### `fleetwatch fix-permissions`

Reset owners and modes of the binary, data, backups, settings and Caddy site.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch fix-permissions
```

### `fleetwatch repair`

Re-run the safe parts of the installer: service, update helper, timers, Caddy site, completion.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch repair
```

### `fleetwatch self-update`

Update only this helper command, from the newest release.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch self-update
```

### `fleetwatch support-bundle [FILE]`

An archive with status, doctor, recent logs and settings, secrets masked. Look through it before sharing it. Default: /root/fleetwatch-support-DATE.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch support-bundle
```

### `fleetwatch exec -- ARGS`

Run ops-server's own CLI as the service user, with the settings loaded.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch exec -- version
```

### `fleetwatch uninstall`

Remove the server, its service, Caddy site and this helper; keep the data and settings.

- **sudo:** yes
- **Options:** none

```bash
sudo fleetwatch uninstall
```

### `fleetwatch uninstall --purge`

Remove everything, data and settings too (type the name to confirm). A last export is written to /root first, unless --no-backup is given.

- **sudo:** yes
- **Options:**
  - `--no-backup`: do not write the last export

```bash
sudo fleetwatch uninstall --purge
```
