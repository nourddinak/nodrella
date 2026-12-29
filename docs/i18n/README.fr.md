<!-- Generated from site/i18n/fr.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <b>Français</b> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**Sachez que c’est en panne avant vos clients**

Nodrella surveille les applications de tous vos serveurs depuis un tableau de bord que vous hébergez vous-même. Il les détecte, vous alerte quand l’une tombe et vous permet de la redémarrer depuis votre téléphone.

[Essayer la démo en ligne](https://nodrella.bridgeapi.top/demo/) · [Site web](https://nodrella.bridgeapi.top/fr/) · [Versions](https://github.com/nourddinak/nodrella/releases) · [Documentation](../install.md)

[![Vue d’ensemble de Nodrella : cinq serveurs, leurs applications, les incidents ouverts et les ressources utilisées](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## Un serveur à installer, une commande par VPS

**1. Installez le serveur central.** Faites pointer un domaine vers un petit VPS et lancez cette commande. Elle met en place le tableau de bord, le HTTPS et des sauvegardes quotidiennes.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Remplacez ops.example.com par votre propre domaine avant de lancer la commande.**

**2. Ajoutez vos serveurs.** Le tableau de bord vous donne une commande avec un jeton à usage unique. Lancez-la sur chaque VPS : il se connecte tout seul.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Choisissez vos applications.** Les applications lancées avec PM2, systemd, Docker ou Caddy sont détectées pour vous. Choisissez celles à surveiller.

Gratuit pour un usage personnel. Fonctionne sur Ubuntu et Debian.

## Tout ce que font vos serveurs, au même endroit

### Surveillance

- CPU, RAM, disque et réseau de chaque serveur et application
- Logs en direct, avec 7 jours de recherche plein texte
- Sites vérifiés chaque minute, depuis plusieurs de vos serveurs
- Certificats SSL, renouvellements de domaines et tâches cron non exécutées

### Alertes

- Push, Telegram, Discord, WhatsApp, ntfy et webhooks
- Une astreinte tournante qui passe au suivant sans réponse
- Des incidents qui s’ouvrent et se ferment tout seuls
- Un avertissement plusieurs jours avant qu’un disque soit plein

### Contrôle

- Démarrer, arrêter, redémarrer et recharger une application en un clic
- Sites et applications Docker déployés depuis GitHub à chaque push
- Sauvegardes quotidiennes des bases et dossiers vers le stockage de votre choix
- Requêtes en lecture seule sur PostgreSQL, MySQL et SQLite

### Sécurité

- Contrôles deux fois par jour : ports ouverts, mises à jour manquantes, fichiers .env exposés
- Connexions SSH avec leur pays, et une alerte pour les nouveaux
- Paquets de vos applications comparés chaque jour aux failles connues
- Tentatives SSH répétées bloquées sur tous les serveurs

### Partage

- Pages de statut publiques sur votre domaine, avec historique de disponibilité
- Comptes d’équipe, limités aux serveurs de votre choix
- Jetons d’API en lecture seule et métriques Prometheus pour Grafana
- Rapports de disponibilité mensuels

## Votre supervision ne doit pas être une porte d’entrée

- Aucun port à ouvrir sur vos serveurs : les agents ne font que des connexions sortantes.
- Pas de terminal dans le navigateur : on ne peut lancer que les actions que vous avez définies.
- Connexion à deux facteurs, mots de passe argon2id et journal d’audit.
- Secrets chiffrés en AES-256 et chaque mise à jour vérifiée par SHA-256.
- Vos données restent dans une base SQLite sur votre propre serveur.

## Questions

**Nodrella est-il gratuit ?**

Oui, pour un usage personnel ou non commercial, sur autant de serveurs que vous voulez. Les entreprises ne peuvent pas l’utiliser pour leur activité.

**Est-ce open source ?**

Le code source est disponible. Vous pouvez le lire, le modifier et le partager à des fins non commerciales, mais la licence ne permet pas l’usage commercial.

**De quoi ai-je besoin ?**

D’un petit VPS sous Ubuntu 22.04 ou Debian 12, ou plus récent, et d’un nom de domaine. Les serveurs surveillés doivent utiliser les mêmes systèmes, sur Intel, AMD ou ARM.

**Quelles applications peut-il surveiller ?**

Tout ce qui tourne avec PM2, systemd ou Docker, les sites statiques servis par Caddy et n’importe quelle adresse web. Le langage de programmation n’a pas d’importance.

**Et si le serveur Nodrella tombe ?**

Vos applications continuent de tourner et les agents gardent les logs récents jusqu’à son retour. Vous ne recevez pas d’alertes pendant ce temps : installez-le donc sur un autre VPS que vos applications.

**Comment le mettre à jour ou le supprimer ?**

Une mise à jour se fait en un clic dans le tableau de bord. Une seule commande le supprime, sans toucher à vos applications.

## Aidez à l’améliorer

Nodrella grandit grâce aux personnes qui l’utilisent. Pas besoin de savoir coder pour aider.

- [Signaler un problème ou proposer une idée](https://github.com/nourddinak/nodrella/issues/new)
- [Corriger ou ajouter une traduction](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [Proposer une modification du code](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## Documentation

La documentation complète est en anglais.

- [Installer](../install.md)
- [Installer avec Docker](../docker.md)
- [Documentation](../operations.md)
- [Commandes](../../COMMANDS.md)
- [Licence](../../LICENSE)
