# Nodrella, Uptime Kuma or Beszel?

> An honest comparison of three self-hosted monitoring tools: what each one does, what it does not, and which to pick for your servers.

All three run on your own server and are free to use at home. They answer different questions:

- **Uptime Kuma** asks: can people reach my site?
- **Beszel** asks: how are my servers and containers doing?
- **Nodrella** asks: which of my apps broke, and can I fix it from here?

## Which one to pick

- Pick **Uptime Kuma** if you only need to know when a website or port stops answering. It is mature, very popular and has over 90 ways to notify you.
- Pick **Beszel** if you want light, good-looking resource graphs for servers and Docker or Podman containers, with disk health, temperatures and GPUs.
- Pick **Nodrella** if you run apps with PM2, systemd or Docker on a few VPSs and want their logs, alerts, on-call and a Restart button in one place.

They also work side by side. Keeping an Uptime Kuma on another network to watch your Nodrella server is a good idea.

## Side by side

| | Nodrella | Uptime Kuma | Beszel |
|---|---|---|---|
| Website checks | Yes, from the dashboard and from your other servers | Yes, its main job, with more types: TCP, DNS, ping, keyword, push and others | Response times and interruptions, from the agents |
| CPU, RAM, disk, network | Yes, per server and per app | Not listed | Yes, its main job, per server and per container |
| Temperatures, disk health, ZFS | GPU temperature only | Not listed | Yes |
| Finds PM2 and systemd apps | Yes, by itself | Not listed | Not listed |
| Log search across servers | Yes, 7 days | Not listed | Not listed |
| Restart an app from the dashboard | Yes | Not listed | Not listed |
| Deploy from GitHub | Yes, static sites and Docker apps | Not listed | Not listed |
| On-call rotation | Yes | Not listed | Not listed |
| Status pages | Yes | Yes | Not listed |
| Notifications | Push, Telegram, Discord, WhatsApp, ntfy, webhook | More than 90 services | Many services |
| Sign in with OAuth or OIDC | GitHub only | Not listed | Yes, many providers |
| Runs on | Linux with systemd, Ubuntu 22.04+ or Debian 12+ | Linux, Windows, Docker | Docker or a single program |
| License | Free for non-commercial use only | MIT | MIT |

The other two columns come from each project's own README in December 2026. "Not listed" means that README does not mention it, so check their documentation if it matters to you.

## Where Nodrella is the wrong choice

- **At a company.** Its license does not allow commercial use. Uptime Kuma and Beszel are MIT, so you can use them at work.
- **If you want a tool many people have tested for years.** Nodrella is new and has a small community.
- **If your servers do not use systemd**, or run Windows. The Nodrella agent needs Ubuntu or Debian.
- **If you do not want an agent that runs as root.** Nodrella's needs it to see and restart every user's apps. Uptime Kuma needs nothing on the servers it checks.

## Links

- [Uptime Kuma on GitHub](https://github.com/louislam/uptime-kuma)
- [Beszel on GitHub](https://github.com/henrygd/beszel)
- [Nodrella on GitHub](https://github.com/nourddinak/nodrella)
