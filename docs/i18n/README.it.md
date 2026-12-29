<!-- Generated from site/i18n/it.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**Scopri che è offline prima dei tuoi clienti**

Nodrella tiene d’occhio le app su tutti i tuoi server da una dashboard che ospiti tu. Le trova, ti avvisa quando una si blocca e ti permette di riavviarla dal telefono.

[Prova la demo dal vivo](https://nodrella.bridgeapi.top/demo/) · [Sito web](https://nodrella.bridgeapi.top/it/) · [Versioni](https://github.com/nourddinak/nodrella/releases) · [Documentazione](../install.md)

[![Panoramica di Nodrella: cinque server, le loro app, gli incidenti aperti e l’uso delle risorse](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## Un server da installare, un comando per ogni VPS

**1. Installa il server centrale.** Punta un dominio su un piccolo VPS ed esegui questo comando. Configura dashboard, HTTPS e backup giornalieri.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Sostituisci ops.example.com con il tuo dominio prima di eseguirlo.**

**2. Aggiungi i tuoi server.** La dashboard ti dà un comando con un token monouso. Eseguilo su ogni VPS e si collega da solo.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Scegli le tue app.** Le app avviate con PM2, systemd, Docker o Caddy vengono trovate per te. Scegli quali controllare.

Gratis per uso personale. Funziona su Ubuntu e Debian.

## Tutto quello che fanno i tuoi server, in un unico posto

### Monitoraggio

- CPU, RAM, disco e rete di ogni server e app
- Log in tempo reale, con 7 giorni di ricerca full-text
- Siti controllati ogni minuto, da più server tuoi
- Certificati SSL, rinnovi dei domini e cron job non eseguiti

### Avvisi

- Push, Telegram, Discord, WhatsApp, ntfy e webhook
- Turni di reperibilità che passano oltre se nessuno risponde
- Incidenti che si aprono e si chiudono da soli
- Un avviso giorni prima che un disco si riempia

### Controllo

- Avvia, ferma, riavvia e ricarica le app con un clic
- Siti e app Docker pubblicati da GitHub a ogni push
- Backup giornalieri di database e cartelle nello spazio che scegli
- Query in sola lettura su PostgreSQL, MySQL e SQLite

### Sicurezza

- Controlli due volte al giorno su porte aperte, aggiornamenti mancanti e file .env esposti
- Accessi SSH con il Paese di provenienza e un avviso per quelli nuovi
- Pacchetti delle tue app verificati ogni giorno contro le vulnerabilità note
- Tentativi SSH ripetuti bloccati su tutti i server

### Condivisione

- Pagine di stato pubbliche sul tuo dominio, con storico della disponibilità
- Account per il team, limitati ai server che scegli
- Token API in sola lettura e metriche Prometheus per Grafana
- Report mensili sulla disponibilità

## Il monitoraggio non deve essere una via d’ingresso

- Nessuna porta da aprire sui tuoi server: gli agenti fanno solo connessioni in uscita.
- Nessuna shell nel browser: si possono eseguire solo le azioni che hai definito.
- Accesso a due fattori, password argon2id e registro di audit.
- Segreti cifrati con AES-256 e ogni aggiornamento verificato con SHA-256.
- I tuoi dati restano in un database SQLite sul tuo server.

## Domande

**Nodrella è gratuito?**

Sì, per uso personale e non commerciale, su tutti i server che vuoi. Le aziende non possono usarlo per la loro attività.

**È open source?**

Il codice sorgente è disponibile. Puoi leggerlo, modificarlo e condividerlo per scopi non commerciali, ma la licenza non permette l’uso commerciale.

**Cosa mi serve per usarlo?**

Un piccolo VPS con Ubuntu 22.04 o Debian 12, o versioni successive, e un dominio. I server da controllare richiedono gli stessi sistemi, su Intel, AMD o ARM.

**Quali app può controllare?**

Tutto ciò che gira con PM2, systemd o Docker, i siti statici serviti da Caddy e qualsiasi indirizzo web. Il linguaggio di programmazione non conta.

**E se il server di Nodrella si ferma?**

Le tue app continuano a funzionare e gli agenti conservano i log recenti finché non torna. Nel frattempo non ricevi avvisi, quindi mettilo su un VPS diverso da quello delle app.

**Come lo aggiorno o lo rimuovo?**

Gli aggiornamenti richiedono un clic nella dashboard. Per rimuoverlo basta un comando, e le tue app non vengono toccate.

## Aiuta a migliorarlo

Nodrella cresce con le persone che lo usano. Per aiutare non serve saper programmare.

- [Segnala un problema o proponi un’idea](https://github.com/nourddinak/nodrella/issues/new)
- [Correggi o aggiungi una traduzione](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [Invia una modifica al codice](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## Documentazione

La documentazione completa è in inglese.

- [Installa](../install.md)
- [Installa con Docker](../docker.md)
- [Documentazione](../operations.md)
- [Comandi](../../COMMANDS.md)
- [Licenza](../../LICENSE)
