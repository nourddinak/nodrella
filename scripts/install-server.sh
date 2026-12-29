#!/usr/bin/env bash
# Nodrella central server installer for Ubuntu/Debian with systemd.
#
# Install or upgrade (re-run the same command to upgrade; data and settings are kept):
#   curl -fsSL https://github.com/nourddinak/nodrella/releases/latest/download/install.sh | sudo bash -s -- --domain ops.example.com
#
# Options:
#   --domain NAME    public domain; installs Caddy (if missing) and serves HTTPS on it
#   --no-caddy       do not install or configure Caddy (bring your own reverse proxy)
#   --version vX.Y.Z install that release instead of the latest
#   --port N         listen on port N (default: the saved port, or a random free one)
#   --uninstall      remove the server; keeps the database unless --purge is given
#   --purge          with --uninstall: also delete the database, secret key and config
#
# Afterwards the `nodrella` command manages the server: nodrella help.
# NODRELLA_DOWNLOAD_URL overrides where release files come from (mirrors, testing).

# Everything runs from main(), so a partially downloaded script never runs.
main() {
	set -euo pipefail
	local REPO="nourddinak/nodrella"
	local DOMAIN="" VERSION="latest" CADDY=1 UNINSTALL=0 PURGE=0 PORT=""
	local DATA=/var/lib/ops-server ENVFILE=/etc/ops-server.env BIN=/usr/local/bin/ops-server HELPER=/usr/local/bin/nodrella
	local CADDYFILE=/etc/caddy/Caddyfile SITE=/etc/caddy/fleetwatch.caddy # only for installs from before the helper existed

	die() {
		echo "✗ $*" >&2
		exit 1
	}
	say() { echo "==> $*"; }

	while [ $# -gt 0 ]; do
		case "$1" in
		--domain) DOMAIN="${2:-}" && shift 2 ;;
		--version) VERSION="${2:-}" && shift 2 ;;
		--port) PORT="${2:-}" && shift 2 ;;
		--no-caddy) CADDY=0 && shift ;;
		--uninstall) UNINSTALL=1 && shift ;;
		--purge) PURGE=1 && shift ;;
		-h | --help)
			sed -n '2,17p' "$0" 2>/dev/null || true
			exit 0
			;;
		*) die "unknown option $1 (see --help)" ;;
		esac
	done

	[ "$(id -u)" -eq 0 ] || die "run as root (pipe into 'sudo bash')"
	command -v systemctl >/dev/null || die "systemd is required"

	if [ "$UNINSTALL" -eq 1 ]; then
		[ -x "$HELPER" ] || HELPER=/usr/local/bin/fleetwatch # its name before v0.10
		if [ -x "$HELPER" ]; then
			if [ "$PURGE" -eq 1 ]; then exec "$HELPER" uninstall --purge --yes; else exec "$HELPER" uninstall --yes; fi
		fi
		# Installs from before the helper existed.
		systemctl disable --now ops-server ops-server-update.path >/dev/null 2>&1 || true
		rm -f /etc/systemd/system/ops-server.service /etc/systemd/system/ops-server-update.{path,service} "$BIN"
		systemctl daemon-reload
		if [ -f "$SITE" ]; then
			cp -a "$CADDYFILE" "$CADDYFILE.nodrella-bak"
			sed -i -e "\#^import $SITE\$#d" -e '/^# >>> fleetwatch/,/^# <<< fleetwatch/d' "$CADDYFILE"
			rm -f "$SITE"
			systemctl reload caddy 2>/dev/null || {
				cp -a "$CADDYFILE.nodrella-bak" "$CADDYFILE"
				systemctl reload caddy 2>/dev/null || true
			}
			rm -f "$CADDYFILE.nodrella-bak"
		fi
		if [ "$PURGE" -eq 1 ]; then
			rm -rf "$DATA" "$ENVFILE"
			id ops >/dev/null 2>&1 && userdel ops
		fi
		say "Removed ops-server.$([ "$PURGE" -eq 1 ] || echo " Data kept in $DATA and $ENVFILE.")"
		exit 0
	fi

	local ARCH
	case "$(uname -m)" in
	x86_64 | amd64) ARCH=amd64 ;;
	aarch64 | arm64) ARCH=arm64 ;;
	*) die "unsupported architecture $(uname -m)" ;;
	esac
	[ "$CADDY" -eq 0 ] || [ -n "$DOMAIN" ] || [ -f "$ENVFILE" ] || die "pass --domain ops.example.com (or --no-caddy to skip HTTPS setup)"
	case "$DOMAIN" in *[!A-Za-z0-9.-]*) die "invalid domain: $DOMAIN" ;; esac
	case "${DOMAIN,,}" in example.com | *.example.com)
		die "$DOMAIN is only an example. Point your own domain at this server, then run the command again with it: --domain ops.your-domain.com (nothing was installed)"
		;;
	esac
	[ -z "$PORT" ] || [[ "$PORT" =~ ^[0-9]+$ && "$PORT" -ge 1024 && "$PORT" -le 65535 ]] || die "--port must be 1024-65535"
	for c in curl sha256sum ss runuser flock; do command -v "$c" >/dev/null || die "$c is required"; done

	local BASE LATEST="https://github.com/$REPO/releases/latest/download"
	if [ -n "${NODRELLA_DOWNLOAD_URL:-}" ]; then
		BASE="$NODRELLA_DOWNLOAD_URL"
	elif [ "$VERSION" = latest ]; then
		BASE="$LATEST"
	else
		BASE="https://github.com/$REPO/releases/download/$VERSION"
	fi

	local TMP
	TMP="$(mktemp -d)"
	trap "rm -rf '$TMP'" EXIT # TMP is local: expand it now
	check() { (cd "$TMP" && awk -v n="$1" '{ f = $2; sub(/^\*/, "", f) } f == n { print $1 "  " f }' SHA256SUMS | grep . | sha256sum --check --quiet -) || die "checksum mismatch for $1: download corrupted"; }
	say "Downloading ops-server-linux-$ARCH ($VERSION)"
	curl -fsSL "$BASE/ops-server-linux-$ARCH" -o "$TMP/ops-server-linux-$ARCH"
	curl -fsSL "$BASE/SHA256SUMS" -o "$TMP/SHA256SUMS"
	check "ops-server-linux-$ARCH"
	# The helper command; releases from before it existed get it from the latest release.
	if curl -fsSL "$BASE/nodrella" -o "$TMP/nodrella" 2>/dev/null; then
		check nodrella
	else
		curl -fsSL "$LATEST/nodrella" -o "$TMP/nodrella" && curl -fsSL "$LATEST/SHA256SUMS" -o "$TMP/SHA256SUMS" && check nodrella
	fi
	chmod +x "$TMP/ops-server-linux-$ARCH"
	"$TMP/ops-server-linux-$ARCH" version >/dev/null || die "the downloaded binary does not run on this machine"
	bash -n "$TMP/nodrella" || die "the downloaded nodrella helper does not parse"

	local UPGRADE=0
	[ -f /etc/systemd/system/ops-server.service ] && UPGRADE=1

	id ops >/dev/null 2>&1 || useradd --system --home "$DATA" --shell /usr/sbin/nologin ops
	install -d -o ops -g ops -m 0700 "$DATA"
	if [ -f "$BIN" ]; then cp -a "$BIN" "$BIN.prev"; fi
	install -m 0755 "$TMP/ops-server-linux-$ARCH" "$BIN.fwnew" && mv -f "$BIN.fwnew" "$BIN"
	install -m 0755 "$TMP/nodrella" "$HELPER.fwnew" && mv -f "$HELPER.fwnew" "$HELPER"

	local URL="" saved=""
	if [ -f "$ENVFILE" ]; then
		saved="$(sed -n 's/^OPS_LISTEN=//p' "$ENVFILE" | tail -n1)"
		URL="$(sed -n 's/^OPS_PUBLIC_URL=//p' "$ENVFILE" | tail -n1)"
	fi
	if [ -z "$PORT" ]; then
		if [ -n "$saved" ]; then PORT="${saved##*:}"; else
			local i
			for i in $(seq 1 300); do
				PORT=$((20000 + RANDOM % 20000))
				[ -n "$(ss -ltnH "sport = :$PORT")" ] || break
			done
		fi
	fi
	if [ "127.0.0.1:$PORT" != "$saved" ] && [ -n "$(ss -ltnH "sport = :$PORT")" ]; then die "port $PORT is in use"; fi
	[ -z "$DOMAIN" ] || URL="https://$DOMAIN"
	[ -n "$URL" ] || URL="http://127.0.0.1:$PORT"
	[ ! -f "$ENVFILE" ] || sed -i 's/^FLEETWATCH_/NODRELLA_/' "$ENVFILE" # their names before v0.10
	if [ ! -f "$ENVFILE" ]; then
		cat >"$ENVFILE" <<EOF
# Nodrella server settings. Change them with: sudo nodrella config
OPS_DATA_DIR=$DATA
OPS_LISTEN=127.0.0.1:$PORT
OPS_PUBLIC_URL=$URL
EOF
	else
		set_env() { grep -q "^$1=" "$ENVFILE" && sed -i "s#^$1=.*#$1=$2#" "$ENVFILE" || echo "$1=$2" >>"$ENVFILE"; }
		set_env OPS_LISTEN "127.0.0.1:$PORT"
		set_env OPS_PUBLIC_URL "$URL"
	fi
	if [ "$CADDY" -eq 0 ]; then
		grep -q '^NODRELLA_PROXY=' "$ENVFILE" || echo "NODRELLA_PROXY=none" >>"$ENVFILE"
	else
		sed -i '/^NODRELLA_PROXY=none$/d' "$ENVFILE"
	fi
	chown root:ops "$ENVFILE"
	chmod 640 "$ENVFILE"

	local CADDY_START=0
	if [ "$CADDY" -eq 1 ] && ! grep -q '^NODRELLA_PROXY=none' "$ENVFILE" && ! command -v caddy >/dev/null; then
		command -v apt-get >/dev/null || die "install Caddy yourself (https://caddyserver.com/docs/install), then re-run"
		say "Installing Caddy from its official repository"
		apt-get update -qq
		apt-get install -y -qq debian-keyring debian-archive-keyring apt-transport-https curl gnupg >/dev/null
		curl -1sLf https://dl.cloudsmith.io/public/caddy/stable/gpg.key | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
		curl -1sLf https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt >/etc/apt/sources.list.d/caddy-stable.list
		apt-get update -qq
		apt-get install -y -qq caddy >/dev/null
		# A Caddy we just installed only has its placeholder site, which claims port 80: replace it.
		if grep -qs '/usr/share/caddy' "$CADDYFILE"; then printf '# Sites are kept in separate files and imported here.\n' >"$CADDYFILE"; fi
		CADDY_START=1
	fi

	local STARTED
	STARTED="$(date '+%Y-%m-%d %H:%M:%S')"
	say "Setting up the service, update helper, backups, completion and Caddy"
	CADDY_START="$CADDY_START" "$HELPER" repair --install --yes || die "setup did not finish; see above, then: sudo nodrella doctor"

	if [ "$UPGRADE" -eq 1 ]; then
		say "Upgraded to $("$BIN" version). Open $URL   (manage it with: nodrella help)"
		exit 0
	fi
	echo
	echo "Nodrella $("$BIN" version) is running."
	echo "  1. Open $URL"
	local CODE="" n
	for n in $(seq 1 15); do
		CODE="$(journalctl -u ops-server --since "$STARTED" --no-pager -o cat 2>/dev/null | grep -o 'setup_code=[A-Z2-7-]*' | tail -n1 | cut -d= -f2)" || true
		[ -n "$CODE" ] && break
		sleep 1
	done
	if [ -n "$CODE" ]; then echo "  2. Enter the setup code: $CODE"; else echo "  2. Get the setup code with: sudo nodrella setup-code"; fi
	echo "  3. Create your admin account, then add servers from the dashboard."
	echo "Manage the server with the nodrella command: nodrella status, sudo nodrella doctor, nodrella help"
	if [ -n "$DOMAIN" ]; then echo "Make sure $DOMAIN points to this machine and ports 80 and 443 are open (sudo nodrella firewall), so Caddy can get a certificate."; fi
}

main "$@"
