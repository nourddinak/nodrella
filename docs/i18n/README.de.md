<!-- Generated from site/i18n/de.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <b>Deutsch</b> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**Wisse vor deinen Kunden, dass etwas ausfällt**

Nodrella überwacht die Apps auf all deinen Servern in einem Dashboard, das du selbst hostest. Es findet sie, meldet sich, wenn eine ausfällt, und du startest sie vom Handy aus neu.

[Live-Demo ausprobieren](https://nodrella.bridgeapi.top/demo/) · [Website](https://nodrella.bridgeapi.top/de/) · [Versionen](https://github.com/nourddinak/nodrella/releases) · [Dokumentation](../install.md)

[![Nodrella-Übersicht: fünf Server, ihre Apps, offene Vorfälle und Auslastung](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## Ein Server zum Installieren, ein Befehl pro VPS

**1. Zentralen Server installieren.** Richte eine Domain auf einen kleinen VPS und führe das aus. Es richtet Dashboard, HTTPS und tägliche Backups ein.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Ersetze ops.example.com durch deine eigene Domain, bevor du den Befehl ausführst.**

**2. Server hinzufügen.** Das Dashboard gibt dir einen Befehl mit Einmal-Token. Führe ihn auf jedem VPS aus, die Verbindung entsteht von selbst.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Apps auswählen.** Apps, die mit PM2, systemd, Docker oder Caddy laufen, werden für dich gefunden. Wähle aus, welche überwacht werden.

Kostenlos für private Nutzung. Läuft auf Ubuntu und Debian.

## Alles, was deine Server tun, an einem Ort

### Überwachung

- CPU, RAM, Festplatte und Netzwerk für jeden Server und jede App
- Live-Logs mit 7 Tagen Volltextsuche
- Website-Prüfungen jede Minute, von mehreren deiner Server aus
- SSL-Zertifikate, Domain-Verlängerungen und ausgefallene Cronjobs

### Alarme

- Push, Telegram, Discord, WhatsApp, ntfy und Webhooks
- Rufbereitschaft, die weitergeht, wenn niemand antwortet
- Vorfälle, die sich von selbst öffnen und schließen
- Eine Warnung Tage bevor eine Festplatte voll ist

### Steuerung

- Apps mit einem Klick starten, stoppen, neu starten und neu laden
- Websites und Docker-Apps, bei jedem Push von GitHub ausgerollt
- Tägliche Backups von Datenbanken und Ordnern in einen Speicher deiner Wahl
- Nur-Lese-Abfragen auf PostgreSQL, MySQL und SQLite

### Sicherheit

- Zweimal täglich Prüfung auf offene Ports, fehlende Updates und offenliegende .env-Dateien
- SSH-Anmeldungen mit Herkunftsland und Alarm bei neuen
- Pakete deiner Apps täglich auf bekannte Sicherheitslücken geprüft
- Wiederholte SSH-Rateversuche auf allen Servern gesperrt

### Teilen

- Öffentliche Statusseiten auf deiner Domain, mit Verfügbarkeitsverlauf
- Teamkonten, beschränkt auf die Server deiner Wahl
- Nur-Lese-API-Tokens und Prometheus-Metriken für Grafana
- Monatliche Verfügbarkeitsberichte

## Dein Monitoring darf kein Einfallstor sein

- Keine offenen Ports auf deinen Servern nötig: Die Agenten verbinden sich nur nach außen.
- Keine Shell im Browser: Es lassen sich nur Aktionen ausführen, die du festgelegt hast.
- Zwei-Faktor-Anmeldung, argon2id-Passwörter und ein Audit-Log.
- Geheimnisse mit AES-256 verschlüsselt, jedes Update per SHA-256 geprüft.
- Deine Daten bleiben in einer SQLite-Datenbank auf deinem eigenen Server.

## Fragen

**Ist Nodrella kostenlos?**

Ja, für private und andere nicht kommerzielle Nutzung, auf so vielen Servern, wie du willst. Unternehmen dürfen es nicht geschäftlich nutzen.

**Ist es Open Source?**

Der Quellcode ist einsehbar. Du kannst ihn für nicht kommerzielle Zwecke lesen, ändern und weitergeben. Kommerzielle Nutzung erlaubt die Lizenz nicht.

**Was brauche ich dafür?**

Einen kleinen VPS mit Ubuntu 22.04 oder Debian 12 oder neuer und eine Domain. Die überwachten Server brauchen dieselben Systeme, auf Intel, AMD oder ARM.

**Welche Apps kann es überwachen?**

Alles, was mit PM2, systemd oder Docker läuft, statische Websites hinter Caddy und jede Webadresse. Die Programmiersprache spielt keine Rolle.

**Was ist, wenn der Nodrella-Server ausfällt?**

Deine Apps laufen weiter und die Agenten bewahren aktuelle Logs auf, bis er zurück ist. Solange bekommst du keine Alarme. Betreibe ihn deshalb auf einem anderen VPS als deine Apps.

**Wie aktualisiere oder entferne ich es?**

Updates brauchen einen Klick im Dashboard. Entfernen geht mit einem Befehl, deine Apps bleiben unberührt.

## Hilf mit, es besser zu machen

Nodrella wächst mit den Menschen, die es nutzen. Zum Helfen musst du nicht programmieren.

- [Problem melden oder Idee vorschlagen](https://github.com/nourddinak/nodrella/issues/new)
- [Übersetzung korrigieren oder hinzufügen](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [Codeänderung einreichen](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## Dokumentation

Die vollständige Dokumentation ist auf Englisch.

- [Installieren](../install.md)
- [Mit Docker installieren](../docker.md)
- [Dokumentation](../operations.md)
- [Befehle](../../COMMANDS.md)
- [Lizenz](../../LICENSE)
