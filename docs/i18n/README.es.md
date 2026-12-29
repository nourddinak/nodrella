<!-- Generated from site/i18n/es.json by site/build.mjs. Edit that file, not this one. -->

<p align="center"><a href="../../README.md">English</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <b>Español</b> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-CN.md">简体中文</a></p>

# Nodrella

**Entérate de la caída antes que tus clientes**

Nodrella vigila las aplicaciones de todos tus servidores desde un panel que alojas tú. Las encuentra, te avisa cuando una falla y te deja reiniciarla desde el móvil.

[Prueba la demo en vivo](https://nodrella.bridgeapi.top/demo/) · [Sitio web](https://nodrella.bridgeapi.top/es/) · [Versiones](https://github.com/nourddinak/nodrella/releases) · [Documentación](../install.md)

[![Resumen de Nodrella: cinco servidores, sus aplicaciones, los incidentes abiertos y el uso de recursos](../../site/img/demo.gif)](https://nodrella.bridgeapi.top/demo/)

## Un servidor que instalar, un comando por VPS

**1. Instala el servidor central.** Apunta un dominio a un VPS pequeño y ejecuta esto. Configura el panel, HTTPS y copias de seguridad diarias.

```bash
curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com
```

> **Cambia ops.example.com por tu propio dominio antes de ejecutarlo.**

**2. Añade tus servidores.** El panel te da un comando con un token de un solo uso. Ejecútalo en cada VPS y se conecta automáticamente.

```bash
curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>
```

**3. Elige tus aplicaciones.** Las aplicaciones que usan PM2, systemd, Docker o Caddy se detectan automáticamente. Elige cuáles vigilar.

Gratis para uso personal. Funciona en Ubuntu y Debian.

## Todo lo que hacen tus servidores, en un solo lugar

### Monitorización

- CPU, RAM, disco y red de cada servidor y aplicación
- Logs en directo, con 7 días de búsqueda de texto completo
- Webs comprobadas cada minuto, desde varios de tus servidores
- Certificados SSL, renovaciones de dominios y tareas cron que no se ejecutaron

### Alertas

- Push, Telegram, Discord, WhatsApp, ntfy y webhooks
- Turnos de guardia que pasan al siguiente si nadie responde
- Incidentes que se abren y se cierran automáticamente
- Un aviso días antes de que se llene un disco

### Control

- Inicia, detén, reinicia y recarga aplicaciones con un clic
- Webs y aplicaciones Docker desplegadas desde GitHub en cada push
- Copias diarias de bases de datos y carpetas en el almacenamiento que elijas
- Consultas de solo lectura en PostgreSQL, MySQL y SQLite

### Seguridad

- Revisión dos veces al día de puertos abiertos, actualizaciones pendientes y archivos .env expuestos
- Accesos SSH con su país, y una alerta si aparece uno nuevo
- Paquetes de tus aplicaciones revisados a diario contra fallos conocidos
- Intentos repetidos por SSH bloqueados en todos los servidores

### Compartir

- Páginas de estado públicas en tu dominio, con historial de disponibilidad
- Cuentas de equipo, limitadas a los servidores que elijas
- Tokens de API de solo lectura y métricas de Prometheus para Grafana
- Informes mensuales de disponibilidad

## Tu monitorización no debe ser una puerta de entrada

- No hace falta abrir puertos en tus servidores: los agentes solo hacen conexiones salientes.
- No hay terminal en el navegador: solo se pueden ejecutar las acciones que tú definiste.
- Acceso en dos pasos, contraseñas con argon2id y registro de auditoría.
- Secretos cifrados con AES-256 y cada actualización verificada con SHA-256.
- Tus datos se quedan en una base de datos SQLite en tu propio servidor.

## Preguntas

**¿Nodrella es gratis?**

Sí, para uso personal y no comercial, en todos los servidores que quieras. Las empresas no pueden usarlo para su negocio.

**¿Es de código abierto?**

El código está disponible. Puedes leerlo, cambiarlo y compartirlo con fines no comerciales, pero la licencia no permite el uso comercial.

**¿Qué necesito para usarlo?**

Un VPS pequeño con Ubuntu 22.04 o Debian 12, o versiones posteriores, y un dominio. Los servidores que vigiles necesitan los mismos sistemas, en Intel, AMD o ARM.

**¿Qué aplicaciones puede vigilar?**

Todo lo que funcione con PM2, systemd o Docker, los sitios estáticos servidos por Caddy y cualquier dirección web. Da igual el lenguaje de programación.

**¿Y si se cae el servidor de Nodrella?**

Tus aplicaciones siguen funcionando y los agentes guardan los logs recientes hasta que vuelva. Mientras tanto no recibes alertas, así que ponlo en un VPS distinto al de tus aplicaciones.

**¿Cómo lo actualizo o lo elimino?**

Se actualiza con un clic en el panel. Se elimina con un solo comando, sin tocar tus aplicaciones.

## Ayuda a mejorarlo

Nodrella crece con quienes lo usan. No hace falta programar para ayudar.

- [Informar de un problema o proponer una idea](https://github.com/nourddinak/nodrella/issues/new)
- [Corregir o añadir una traducción](https://github.com/nourddinak/nodrella/tree/main/site/i18n)
- [Enviar un cambio de código](https://github.com/nourddinak/nodrella/blob/main/CONTRIBUTING.md)

## Documentación

La documentación completa está en inglés.

- [Instalar](../install.md)
- [Instalar con Docker](../docker.md)
- [Documentación](../operations.md)
- [Comandos](../../COMMANDS.md)
- [Licencia](../../LICENSE)
