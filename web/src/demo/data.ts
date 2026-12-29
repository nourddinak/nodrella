// Made-up data for the public demo. Names, addresses (RFC 5737) and domains (.example) are not real.
import type { App, Discovery, Incident, NotificationRec, Ping, Server } from "../mock/types";
import { DAY, HOUR, MIN, NOW, ago, rng } from "../mock/util";

const VERSION = "0.10.185";
const pings = (id: string, ms: number): Ping[] => {
  const r = rng(id + "ping");
  return Array.from({ length: 40 }, (_, i) => ({ ts: NOW - (40 - i) * 15_000, ms: Math.round(ms * (0.85 + r() * 0.4)) }));
};

const server = (id: string, name: string, ip: string, provider: string, x: Partial<Server>): Server => ({
  id, name, hostname: name, ip, privateIps: [], provider, os: "Ubuntu 24.04 LTS", kernel: "6.8.0-49-generic", arch: "x86_64",
  cpuCores: 4, ramGb: 8, swapGb: 2, diskGb: 160, cpu: 20, ram: 40, swap: 3, disk: 40, netRx: 4.2, netTx: 6.1, load: [0.6, 0.5, 0.5],
  uptimeSec: 41 * 86400, status: "online", agentVersion: VERSION, latestAgentVersion: VERSION, lastSeen: NOW, connectedSince: NOW - 9 * DAY,
  createdAt: NOW - 120 * DAY, latencyMs: 20, pings: pings(id, x.latencyMs ?? 20), notes: "", notifyOverride: "default",
  capabilities: ["systemd", "PM2", "Caddy", "Git"], enrolled: true, transport: "WSS", gpus: [], ...x,
});

export const servers: Server[] = [
  server("srv_paris", "web-paris", "192.0.2.10", "OVH", { cpu: 34, ram: 58, disk: 47, latencyMs: 9, netRx: 18.4, netTx: 42.7, load: [1.3, 1.2, 1.1] }),
  server("srv_virginia", "web-virginia", "198.51.100.21", "AWS", { cpu: 22, ram: 41, disk: 38, latencyMs: 84, netRx: 9.1, netTx: 21.3 }),
  server("srv_api", "api-frankfurt", "203.0.113.14", "Hetzner", { cpu: 71, ram: 78, disk: 64, latencyMs: 14, status: "warning", load: [3.1, 2.8, 2.2], notes: "Checkout and sign-in. Restart in the quiet hours if you can." }),
  server("srv_db", "db-frankfurt", "198.51.100.8", "Hetzner", { cpu: 18, ram: 66, disk: 72, ramGb: 16, capabilities: ["systemd", "Docker"], latencyMs: 13 }),
  server("srv_jobs", "jobs-singapore", "203.0.113.77", "DigitalOcean", { cpu: 45, ram: 37, disk: 29, os: "Debian 12", arch: "aarch64", capabilities: ["systemd", "Docker", "Git"], latencyMs: 168 }),
];

const flags = { monitoring: true, logs: true, metrics: true, incidents: true, notifications: true };
const app = (id: string, name: string, serverId: string, manager: App["manager"], runtime: string, port: number, domain: string | null, x: Partial<App> = {}): App => ({
  id, name, slug: name, serverId, manager, pm2Id: manager === "PM2" ? 1 : null, pm2Name: manager === "PM2" ? name : "", unit: manager === "systemd" ? name + ".service" : "",
  path: "/var/www/" + name, runtime, status: "online", pid: 1200 + port, cpu: 6, ram: 180, uptimeSec: 9 * 86400, restarts: 0,
  ports: port ? [{ port, bind: "127.0.0.1", proto: "TCP" }] : [], folderMB: 310, domain,
  health: { enabled: port > 0, url: port ? `http://127.0.0.1:${port}/health` : "", intervalSec: 30, timeoutMs: 5000, expectedStatus: 200 },
  healthStatus: port ? "healthy" : "disabled", latency: port ? 24 : null,
  git: { repo: "acme/" + name, remote: `https://github.com/acme/${name}`, branch: "main", commit: "8f31c0a", message: "Tidy up request logging", author: "Mina", date: NOW - 3 * DAY, dirty: false, ahead: 0, behind: 0, changes: [] },
  logRate: 12, errors24h: 0, discoveredAt: NOW - 100 * DAY, notes: "", docker: null, flags, processKey: name, rawStatus: "online", instances: 1, suggestedDomain: "",
  lastSeen: NOW, source: manager === "PM2" ? "pm2" : "systemd", user: "deploy", script: runtime === "Go" ? "./" + name : "server.js", interpreter: runtime === "Go" ? "" : "node", execStart: "",
  outLog: "", errLog: "", processFound: true, markers: [], healthError: "", healthFailures: 0, healthLastOk: NOW - 12_000, healthLastFail: 0, storageScannedAt: NOW - 5 * HOUR, ...x,
});

export const CRASHED = "app_checkout";
export const apps: App[] = [
  app("app_storefront", "storefront", "srv_paris", "PM2", "Next.js", 3000, "shop.example", { cpu: 14, ram: 412, instances: 2, folderMB: 890, latency: 41 }),
  app("app_blog", "blog", "srv_paris", "PM2", "Node.js", 3010, "blog.example", { cpu: 2, ram: 128 }),
  app("app_images", "image-proxy", "srv_paris", "systemd", "Go", 8081, "img.shop.example", { cpu: 9, ram: 96, latency: 6 }),
  app("app_storefront_us", "storefront-us", "srv_virginia", "PM2", "Next.js", 3000, "us.shop.example", { cpu: 11, ram: 398, instances: 2, folderMB: 890, latency: 22 }),
  app("app_docs", "docs", "srv_virginia", "systemd", "Static", 8090, "docs.example", { cpu: 0.4, ram: 22, latency: 3 }),
  app(CRASHED, "checkout-api", "srv_api", "PM2", "Node.js", 4000, "api.shop.example", {
    status: "crash-loop", rawStatus: "errored", cpu: 0, ram: 0, uptimeSec: 4, restarts: 14, pid: null, healthStatus: "failed", latency: null, errors24h: 212,
    healthError: "connect ECONNREFUSED 127.0.0.1:4000", healthFailures: 9, healthLastOk: ago(12), healthLastFail: ago(1), notes: "Takes payments. Page the person on call.",
    git: { repo: "acme/checkout-api", remote: "https://github.com/acme/checkout-api", branch: "main", commit: "c41d9e2", message: "Raise the database pool size", author: "Leo", date: ago(38), dirty: false, ahead: 0, behind: 0, changes: [] },
  }),
  app("app_auth", "auth-service", "srv_api", "systemd", "Go", 4100, "id.shop.example", { cpu: 12, ram: 143, latency: 8 }),
  app("app_search", "search", "srv_api", "systemd", "Rust", 7700, null, { status: "warning", cpu: 58, ram: 1910, latency: 312, errors24h: 9 }),
  app("app_postgres", "postgres", "srv_db", "Docker", "PostgreSQL", 5432, null, { cpu: 13, ram: 4210, git: null, docker: { image: "postgres:17", container: "postgres" }, health: { enabled: false, url: "", intervalSec: 30, timeoutMs: 5000, expectedStatus: 200 }, healthStatus: "disabled", latency: null }),
  app("app_redis", "redis", "srv_db", "Docker", "Redis", 6379, null, { cpu: 2, ram: 260, git: null, docker: { image: "redis:7", container: "redis" }, health: { enabled: false, url: "", intervalSec: 30, timeoutMs: 5000, expectedStatus: 200 }, healthStatus: "disabled", latency: null }),
  app("app_invoices", "invoice-jobs", "srv_jobs", "systemd", "Python", 0, null, { cpu: 21, ram: 330 }),
  app("app_mailer", "mailer", "srv_jobs", "systemd", "Go", 8025, null, { cpu: 3, ram: 61, latency: 5 }),
];

export const STACK = ["Error: connect ECONNREFUSED 198.51.100.8:5432", "    at TCPConnectWrap.afterConnect [as oncomplete] (node:net:1611:16)", "database unreachable after 5 retries, exiting with code 1"];
const incident = (id: string, typeKey: string, type: string, title: string, serverId: string, appId: string | null, x: Partial<Incident>): Incident => ({
  id, typeKey, type, severity: "warning", status: "active", title, serverId, appId, occurrences: 1, firstAt: ago(60), lastAt: ago(5), resolvedBy: "", resolution: "", timeline: [], logSamples: [], ...x,
});
export const incidents: Incident[] = [
  incident("inc_1", "crash_loop", "Crash Loop", "checkout-api is in a crash loop", "srv_api", CRASHED, {
    severity: "critical", occurrences: 14, firstAt: ago(11), lastAt: ago(1), logSamples: STACK,
    timeline: [{ ts: ago(11), text: "Incident opened: 5 restarts in 2 minutes" }, { ts: ago(10), text: "Sam was paged (on call)" }, { ts: ago(6), text: "Restarted 9 more times" }],
  }),
  incident("inc_2", "high_ram", "High RAM", "High memory on api-frankfurt", "srv_api", null, { firstAt: ago(95), lastAt: ago(3), occurrences: 6, timeline: [{ ts: ago(95), text: "Memory above 75% for 5 minutes" }] }),
  incident("inc_3", "ssl_expiring", "SSL Certificate", "Certificate for docs.example expires in 9 days", "srv_virginia", "app_docs", { status: "acknowledged", firstAt: ago(1500), lastAt: ago(400), timeline: [{ ts: ago(1500), text: "Expires in 10 days" }, { ts: ago(1400), text: "Acknowledged by Mina" }] }),
  incident("inc_4", "health_failed", "Health Check Failed", "storefront failed its health check", "srv_paris", "app_storefront", { status: "resolved", severity: "critical", firstAt: ago(1720), lastAt: ago(1716), resolvedAt: ago(1715), resolvedBy: "auto", resolution: "The health check passes again.", timeline: [{ ts: ago(1720), text: "3 checks failed in a row" }, { ts: ago(1715), text: "Resolved automatically" }] }),
  incident("inc_5", "cron_missed", "Missed Job", "Nightly export did not run on jobs-singapore", "srv_jobs", null, { status: "resolved", firstAt: ago(3300), lastAt: ago(3300), resolvedAt: ago(3180), resolvedBy: "admin", resolution: "The disk mount was missing after a reboot.", timeline: [{ ts: ago(3300), text: "Expected at 02:00" }, { ts: ago(3180), text: "Resolved by Leo" }] }),
  incident("inc_6", "disk_filling", "Disk Filling Up", "db-frankfurt will be full in 6 days", "srv_db", null, { status: "resolved", firstAt: ago(7200), lastAt: ago(7000), resolvedAt: ago(6900), resolvedBy: "auto", resolution: "14 GB of old logs were cleaned.", timeline: [{ ts: ago(7200), text: "Growing 7 GB a day" }] }),
];

const note = (id: number, min: number, provider: NotificationRec["provider"], title: string, message: string, incidentId: string, serverId: string, appId = "", read = true): NotificationRec => ({ id, ts: ago(min), event: "incident", serverId, appId, incidentId, provider, title, message, result: "delivered", latencyMs: 180 + id * 7, read });
export const notifications: NotificationRec[] = [
  note(6, 11, "telegram", "🔴 Crash Loop: checkout-api", "checkout-api on api-frankfurt restarted 5 times in 2 minutes.", "inc_1", "srv_api", CRASHED, false),
  note(5, 11, "discord", "🔴 Crash Loop: checkout-api", "checkout-api on api-frankfurt restarted 5 times in 2 minutes.", "inc_1", "srv_api", CRASHED, false),
  note(4, 95, "telegram", "🟠 High RAM: api-frankfurt", "Memory has been above 75% for 5 minutes.", "inc_2", "srv_api"),
  note(3, 1500, "telegram", "🟠 Certificate: docs.example", "The certificate expires in 10 days.", "inc_3", "srv_virginia", "app_docs"),
  note(2, 1715, "discord", "🟢 Resolved: storefront", "The health check passes again after 5 minutes.", "inc_4", "srv_paris", "app_storefront"),
  note(1, 1720, "discord", "🔴 Health Check Failed: storefront", "3 checks failed in a row.", "inc_4", "srv_paris", "app_storefront"),
];

const discovery = (id: string, name: string, serverId: string, x: Partial<Discovery>): Discovery => ({
  id, name, serverId, kind: "systemd", headline: "", manager: "systemd", unit: name + ".service", path: "/srv/" + name, runtime: "Go", port: null, ports: [], public: false, git: true, gitRemote: `https://github.com/acme/${name}`,
  discoveredAt: ago(190), lastSeen: NOW, pid: 4410, status: "running", cmdline: "", user: "deploy", files: ["go.mod"], markers: ["go.mod"], state: "pending", reason: "", suggestedDomain: "", ...x,
});
export const discoveries: Discovery[] = [
  discovery("dis_1", "webhooks", "srv_jobs", { headline: "Go service listening on port 9100", port: 9100, ports: [{ port: 9100, bind: "127.0.0.1", proto: "TCP" }] }),
  discovery("dis_2", "newsletter", "srv_paris", { kind: "pm2", manager: "PM2", unit: "", runtime: "Node.js", headline: "PM2 process on port 3040", port: 3040, ports: [{ port: 3040, bind: "127.0.0.1", proto: "TCP" }], files: ["package.json"], markers: ["package.json"], discoveredAt: ago(2600) }),
];

const today = Math.floor(NOW / DAY) * DAY;
const days = (bad: Record<number, number> = {}) => Array.from({ length: 30 }, (_, i) => ({ day: today - (29 - i) * DAY, uptime: bad[29 - i] ?? 100 }));
const NAMES: Record<string, string> = { dashboard: "Dashboard", srv_paris: "web-paris", srv_virginia: "web-virginia", srv_jobs: "jobs-singapore" };
const check = (id: string, name: string, url: string, p50: number, x: Record<string, unknown> = {}, down = false) => ({
  id, name, url, intervalSec: 60, timeoutMs: 10_000, expectedStatus: 200, slowMs: 0, locations: Object.keys(NAMES), enabled: true, createdAt: NOW - 90 * DAY, status: down ? "down" : "up",
  states: Object.keys(NAMES).map((location, i) => ({ location, status: down ? "down" : "up", ts: ago(1), code: down ? 502 : 200, latencyMs: p50 + i * 37, ...(down ? { error: "HTTP 502" } : {}) })),
  uptime24h: 100, uptime7d: 100, uptime30d: 99.98, p50, p95: Math.round(p50 * 2.3), days: days(), ...x,
});
export const uptime = [
  check("up_shop", "Shop", "https://shop.example", 118, { days: days({ 1: 99.65, 17: 99.9 }), uptime7d: 99.95 }),
  check("up_api", "Checkout API", "https://api.shop.example/health", 64, { days: days({ 0: 98.9 }), uptime24h: 99.2, uptime7d: 99.88, uptime30d: 99.91 }, true),
  check("up_docs", "Docs", "https://docs.example", 41),
  check("up_blog", "Blog", "https://blog.example", 92, { days: days({ 9: 99.3 }) }),
];
export const locations = NAMES;

export const people = [
  { id: "owner", name: "You", username: "demo", email: "you@shop.example", devices: 1 },
  { id: "mem_sam", name: "Sam", username: "sam", email: "sam@shop.example", devices: 2 },
  { id: "mem_mina", name: "Mina", username: "mina", email: "mina@shop.example", devices: 1 },
  { id: "mem_leo", name: "Leo", username: "leo", email: "leo@shop.example", devices: 1 },
];
const week = 7 * DAY;
const shiftStart = NOW - 2 * DAY;
const stats = [["mem_sam", 4, 4, 95], ["mem_mina", 3, 3, 140], ["mem_leo", 5, 4, 210]].map(([person, pages, acked, sec]) => ({
  person, name: people.find((p) => p.id === person)!.name, hoursOnCall: 168, pages, night: 1, escalated: Number(pages) - Number(acked), acked, medianAckMs: Number(sec) * 1000, missed: Number(pages) - Number(acked),
}));

const cert = (d: number, issuer = "Let's Encrypt") => ({ notAfter: NOW + d * DAY, autoRenew: true, issuer });
const domain = (host: string, serverId: string, appId: string, ssl: number, exp: number) => ({ host, serverId, appId, public: cert(ssl), origin: cert(ssl), registered: host, expires: NOW + exp * DAY, registrar: "Example Registrar", checkedAt: ago(35) });
const container = (id: string, name: string, image: string, ports: string, cpu: number, memUsed: number, x = {}) => ({ id, name, image, state: "running", status: "Up 9 days", ports, created: "9 days ago", project: "data", service: name, cpu, memPct: (memUsed / 16e9) * 100, memUsed, memLimit: 16e9, digests: [], update: "current", ...x });
const image = (repo: string, tag: string, size: number) => ({ id: repo + tag, repo, tag, size, created: "3 weeks ago", dangling: false, inUse: true });

const finding = (id: string, severity: string, title: string, detail: string, fix: string) => ({ id, severity, title, detail, fix });
const pkgs = [{ name: "openssl", current: "3.0.13-0ubuntu3.4", new: "3.0.13-0ubuntu3.5", security: true }, { name: "curl", current: "8.5.0-2ubuntu10.5", new: "8.5.0-2ubuntu10.6", security: true }, { name: "vim", current: "9.1.0016", new: "9.1.0017", security: false }];
const plan = (id: string, name: string, serverId: string, at: string, items: unknown[]) => ({ id, name, folder: name, format: "encrypted", serverId, enabled: true, dest: "dst_1", items, at, timeZone: "Europe/Paris", keepDaily: 7, keepWeekly: 4, keepMonthly: 6 });
const pg = { kind: "postgres", name: "shop", size: 4_820_000_000 };
const uploads = { kind: "folder", name: "/var/www/storefront/uploads", size: 1_940_000_000 };
const backupRun = (id: string, planId: string, serverId: string, d: number, items: object[]) => ({ id, planId, serverId, started: NOW - d * DAY - 7 * HOUR, finished: NOW - d * DAY - 7 * HOUR + 4 * MIN, status: "ok", items: items.map((i) => ({ ...i, added: 38_000_000 })), manual: false });
const site = (id: string, name: string, serverId: string, x = {}) => ({
  id, name, repo: "acme/" + name, branch: "main", serverId, domains: [name + ".example"], preview: "", autoDeploy: true, envKeys: [], status: "live", commit: "8f31c0a", message: "Update the pricing page", deployedAt: ago(320), createdAt: NOW - 60 * DAY, createdBy: "Mina", atPath: false, mine: true,
  plan: { kind: "build", framework: "Astro", dir: "", install: "npm ci", build: "npm run build", output: "dist", node: "22", spa: false }, caddySource: "generated", ...x,
});

export const statusPage = {
  id: "sp_1", slug: "", enabled: true, title: "Shop status", description: "Live status of our shop and API.", logo: "", accent: "#15803d", theme: "auto", homeUrl: "", homeLabel: "", footer: "", poweredBy: true, domain: "", historyDays: 90, showUptime: true, showResponseTime: true,
  groups: [{ name: "Shop", components: [{ kind: "app", id: "app_storefront", name: "Website", description: "" }, { kind: "app", id: CRASHED, name: "Checkout", description: "Payments and orders" }] }, { name: "More", components: [{ kind: "app", id: "app_docs", name: "Docs", description: "" }] }],
  notices: [], updatedAt: ago(900), subscribe: true, subscribeHooks: false, autoNotices: "draft", skipMaintNotices: true, access: "public", hasPassword: false, customCss: "", headerHtml: "", report: { monthly: true, to: "you@shop.example", lastSent: "" },
};

const audit = (min: number, action: string, target = "", detail = "", ok = true) => ({ ts: ago(min), action, ok, ip: "192.0.2.200", userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36", target, detail, actor: "You" });
const login = (serverId: string, min: number, user: string, ip: string, country: string, x = {}) => ({ serverId, ts: ago(min), user, ip, method: "publickey", key: "SHA256:demo-key-" + user, country, newCountry: false, newKey: false, automated: false, ...x });
const report = (serverId: string, findings: object[]) => ({ serverId, at: ago(140), findings, scanning: false, oldAgent: false });

/** Every plain GET, by path. A path that is not here (or in index.ts) is "not part of the demo". */
export const get: Record<string, unknown> = {
  "auth/me": { role: "owner", username: "demo", displayName: "You", email: "you@shop.example", passwordChangedAt: NOW - 40 * DAY, twofaEnabled: true, recoveryCodesLeft: 8 },
  "auth/methods": { github: false },
  health: { status: "ok", version: VERSION },
  maintenance: { servers: {}, apps: {} },
  "system/update": { current: VERSION, latest: "v" + VERSION, available: false, url: "", checkedAt: ago(4), disabled: false, canApply: true, applying: false },
  "system/usage": { storage: { total: 412_000_000, files: [{ name: "ops.db", bytes: 398_000_000 }, { name: "ops.db-wal", bytes: 14_000_000 }], tables: [{ name: "logs", bytes: 301_000_000 }, { name: "metrics", bytes: 74_000_000 }], free: 0 }, memory: { rss: 96_000_000, heap: 41_000_000, sys: 88_000_000 }, cpu: 1.8, cores: 2, goroutines: 61, started: NOW - 9 * DAY, go: "go1.26.1" },
  uptime, "uptime/locations": NAMES, "uptime/suggestions": [{ name: "Images", url: "https://img.shop.example", serverId: "srv_paris" }],
  forecasts: { servers: { srv_db: { now: 72, perDay: 0.9, fullDays: 31 } }, apps: { app_search: { fromMb: 1240, nowMb: 1910, pctPerDay: 6.2, since: NOW - 7 * DAY } }, at: ago(20) },
  oncall: {
    config: { enabled: true, rotation: ["mem_sam", "mem_mina", "mem_leo"], handoverDay: 1, handoverHour: 9, timeZone: "Europe/Paris", escalateAfterMin: 10, severity: "critical", overrides: [], start: shiftStart, fixedOrder: false, daysOff: [], quietNights: false, quietFrom: 22, quietTo: 8 },
    people, now: "mem_sam", cover: [],
    schedule: ["mem_sam", "mem_mina", "mem_leo", "mem_sam", "mem_mina", "mem_leo"].map((person, i) => ({ person, from: shiftStart + i * week, to: shiftStart + (i + 1) * week, override: false })),
  },
  "reports/oncall": { people: stats, pages: [{ ts: ago(10), incidentId: "inc_1", title: "checkout-api is in a crash loop", person: "mem_sam", level: 0, ok: true }, { ts: ago(1720), incidentId: "inc_4", title: "storefront failed its health check", person: "mem_sam", level: 0, ok: true, ackMs: 95_000 }] },
  handoff: { handoff: { enabled: true, current: { person: "mem_sam", from: shiftStart, to: shiftStart + week, override: false }, previous: { person: "mem_leo", from: shiftStart - week, to: shiftStart, override: false }, note: { text: "Quiet week. Keep an eye on search: its memory grows a little every day.", by: "Leo", updatedAt: shiftStart }, draft: null, summary: { opened: 4, resolved: 3, stillOpen: 1, pages: 5, incidents: [incidents[2]] }, openNow: 2 }, names: Object.fromEntries(people.map((p) => [p.id, p.name])) },
  activity: [
    { ts: ago(38), actor: "Leo", action: "deploy", text: "Deployed checkout-api: Raise the database pool size", serverId: "srv_api", appId: CRASHED },
    { ts: ago(320), actor: "Mina", action: "deploy", text: "Deployed landing: Update the pricing page", serverId: "srv_paris" },
    { ts: ago(1400), actor: "Mina", action: "incident", text: "Acknowledged: Certificate for docs.example expires in 9 days", serverId: "srv_virginia", appId: "app_docs" },
    { ts: ago(3180), actor: "Leo", action: "incident", text: "Resolved: Nightly export did not run", serverId: "srv_jobs" },
  ],
  members: people.slice(1).map((p, i) => ({ id: p.id, username: p.username, displayName: p.name, email: p.email, role: i === 2 ? "viewer" : "operator", servers: null, portal: { apps: [], checks: [], pages: [] }, disabled: false, createdAt: NOW - 90 * DAY, lastLoginAt: ago(200 + i * 900), twofaEnabled: true })),
  domains: [domain("shop.example", "srv_paris", "app_storefront", 61, 214), domain("api.shop.example", "srv_api", CRASHED, 48, 214), domain("docs.example", "srv_virginia", "app_docs", 9, 132), domain("blog.example", "srv_paris", "app_blog", 73, 19)],
  cron: {
    servers: [
      { serverId: "srv_db", hasLog: true, timeZone: "Europe/Berlin", at: ago(2), jobs: [{ id: "j1", source: "crontab", file: "postgres", user: "postgres", schedule: "0 2 * * *", command: "/usr/local/bin/vacuum-shop.sh", lastRun: ago(640), status: "ok", next: NOW + 13 * HOUR }] },
      { serverId: "srv_jobs", hasLog: true, timeZone: "Asia/Singapore", at: ago(1), jobs: [{ id: "j2", source: "cron.d", file: "/etc/cron.d/export", user: "deploy", schedule: "0 2 * * *", command: "/opt/export/run.sh", lastRun: ago(1000), status: "ok", next: NOW + 7 * HOUR }, { id: "j3", source: "timer", file: "certbot.timer", user: "root", schedule: "*-*-* 00,12:00:00", command: "certbot.service", lastRun: ago(400), status: "ok", next: NOW + 5 * HOUR }, { id: "j4", source: "crontab", file: "deploy", user: "deploy", schedule: "*/15 * * * *", command: "/opt/reports/sync.py", lastRun: ago(7), status: "failed", failed: true, lastError: "exit status 1", next: NOW + 8 * MIN }] },
    ],
    pings: [{ id: "png_1", name: "Stock import", token: "demo-token", everyMin: 60, graceMin: 10, lastPing: ago(22), lastFail: 0, message: "", createdAt: NOW - 50 * DAY, status: "ok" }],
  },
  backups: {
    dests: [{ id: "dst_1", name: "Backups (S3)", kind: "s3", endpoint: "https://s3.example", bucket: "shop-backups", region: "eu-central", keyId: "DEMO", hasSecret: true }],
    plans: [plan("bkp_1", "Shop database", "srv_db", "03:15", [pg]), plan("bkp_2", "Product photos", "srv_paris", "04:00", [uploads])],
    runs: [0, 1, 2, 3, 4].flatMap((d) => [backupRun("r1" + d, "bkp_1", "srv_db", d, [pg]), backupRun("r2" + d, "bkp_2", "srv_paris", d, [uploads])]),
    snapshots: { bkp_1: [0, 1, 2, 3, 4].map((d) => ({ id: "a91c0" + d, time: NOW - d * DAY - 7 * HOUR, paths: ["shop"], tags: [], size: 4_820_000_000 - d * 21e6 })), bkp_2: [] },
    found: { srv_db: { items: [pg, { kind: "postgres", name: "analytics", size: 910_000_000 }] }, srv_paris: { items: [uploads] } },
  },
  sites: [site("site_1", "landing", "srv_paris"), site("site_2", "docs", "srv_virginia", { message: "Explain refunds", deployedAt: ago(2900) })],
  security: [
    report("srv_paris", []), report("srv_virginia", [finding("updates", "warning", "2 security updates are waiting", "openssl, curl", "Install them under Security → Updates.")]),
    report("srv_api", [finding("ssh-password", "warning", "SSH accepts passwords", "Bots guess passwords all day.", "Set PasswordAuthentication no in /etc/ssh/sshd_config, then reload ssh.")]),
    report("srv_db", []), report("srv_jobs", [finding("port", "info", "Port 8080 is open to the internet", "docker-proxy", "Bind it to 127.0.0.1 if nobody else needs it.")]),
  ],
  "security/logins": { hidden: 0, items: [login("srv_api", 34, "deploy", "192.0.2.200", "FR", { label: "Leo's laptop" }), login("srv_paris", 410, "deploy", "192.0.2.77", "FR"), login("srv_jobs", 1900, "root", "198.51.100.44", "SG", { newCountry: true })] },
  updates: { auto: { enabled: true, securityOnly: true, days: [], hour: 4, timeZone: "Europe/Paris" }, servers: Object.fromEntries(servers.map((s, i) => [s.id, { report: { at: ago(300), manager: "apt", packages: i === 1 ? pkgs : i === 3 ? pkgs.slice(2) : [], rebootRequired: i === 1, autoSecurity: true, listsAt: ago(320) }, scanning: false }])) },
  blocks: { enabled: true, servers: Object.fromEntries(servers.map((s) => [s.id, { at: ago(3), applied: 3 }])), blocks: ["203.0.113.201", "198.51.100.180", "192.0.2.166"].map((ip, i) => ({ ip, reason: `${34 + i * 11} failed SSH logins`, source: "auto", createdAt: ago(60 + i * 200), expiresAt: NOW + (20 - i) * HOUR })) },
  "settings/blocking": { enabled: true, threshold: 10, windowMin: 10, banHours: 24, allow: ["192.0.2.200"] },
  geo: { me: { country: "FR", ip: "192.0.2.200" }, rules: [], status: {}, zones: [] },
  vulns: { scanning: [], apps: [{ appId: "app_blog", serverId: "srv_paris", scannedAt: ago(500), deps: 214, vulns: [{ id: "DEMO-2026-0001", aliases: [], summary: "Example finding: a crafted path can read files outside the folder", severity: "high", package: "example-static", version: "2.1.0", ecosystem: "npm", fixed: "2.1.4", url: "https://osv.dev" }] }, { appId: "app_storefront", serverId: "srv_paris", scannedAt: ago(500), deps: 611, vulns: [] }, { appId: "app_auth", serverId: "srv_api", scannedAt: ago(500), deps: 48, vulns: [] }] },
  "integrations/vulns": { enabled: true, source: "https://api.osv.dev", lastScan: ago(500), apps: 3, deps: 873, found: { high: 1 } },
  integrations: { github: { connected: false, installations: [], pushes: [] }, publicUrl: "https://ops.shop.example", webhooks: true, links: {} },
  "integrations/github": { connected: false, installations: [], pushes: [] },
  "integrations/github/repos": [], "me/github/repos": [], "me/github": { connected: false, canDeploy: true, owner: true },
  "integrations/email": [], "integrations/docker-registries": [], "me/dns": { accounts: [], everyone: [], ready: false },
  "integrations/whatsapp": { canSpeak: false, group: { incidents: "", answer: false }, languages: ["", "en", "fr"], options: { resolvedMessages: true, followUpMinutes: 20, requirePin: false }, people: people.map((p) => ({ id: p.id, name: p.name, phone: "", language: "" })), status: { linked: false, connected: false }, voice: { state: "ready" } },
  "me/whatsapp": { available: false, canSpeak: false, hasPin: false, languages: ["", "en", "fr"], number: "", person: { phone: "", language: "" }, requirePin: false, voice: { state: "ready" } },
  "me/whatsapp/reminders": { items: [], me: "owner" }, "me/whatsapp/messages": { items: [], me: "owner" },
  "integrations/ai": { lastCall: null, models: [], status: { configured: false, config: { model: "", voice: "", monthlyMinutes: 0, chatModel: "" }, usedSeconds: 0, voices: ["Kore", "Puck"] } }, "integrations/ai/calls": [],
  "notifications/channels": [
    { provider: "telegram", enabled: true, configured: true, fields: { chatId: "-100200300" }, secrets: { botToken: true } }, { provider: "discord", enabled: true, configured: true, fields: {}, secrets: { webhook: true } },
    { provider: "webhook", enabled: false, configured: false, fields: {}, secrets: { secret: false, url: false } },
  ],
  "me/channels": [{ provider: "telegram", enabled: false, configured: false, fields: { chatId: "" }, secrets: { botToken: false } }, { provider: "discord", enabled: false, configured: false, fields: {}, secrets: { webhook: false } }, { provider: "webhook", enabled: false, configured: false, fields: {}, secrets: { secret: false, url: false } }, { provider: "email", enabled: false, configured: false, fields: { to: "" }, secrets: {} }],
  runbooks: { runbooks: { crash_loop: "1. Read the last log lines.\n2. If the database is unreachable, check db-frankfurt first.\n3. Restart the app." }, types: { crash_loop: "Crash Loop", app_offline: "App Offline", high_ram: "High RAM", disk_full: "Disk Full" } },
  "settings/incident-rules": { restartThreshold: 5, restartWindowMin: 10, repeatedErrorCount: 25, errorWindowMin: 5, healthFailures: 3, cpuThreshold: 90, cpuMinutes: 5, ramThreshold: 75, ramMinutes: 5, diskThreshold: 85, offlineGraceSec: 60, sslWarnDays: 14, domainWarnDays: 14, anomalies: true, learnedOnly: false },
  "settings/notify-rules": { serverOffline: true, serverRecovered: true, appOffline: true, appRecovered: true, crashLoop: true, healthFailed: true, healthRecovered: true, resources: true, repeatedErrors: true, otherIncidents: true, otherResolved: false },
  "settings/logs": { retentionDays: 7, maxLineKB: 16 }, "settings/metrics": { intervalSec: 15, retentionDays: 30 }, "settings/agents": { autoUpdate: true }, "settings/discovery": { roots: ["/var/www", "/srv", "/opt"] },
  "settings/security": { sessionTimeoutMin: 60, lockoutAfter: 5, reauthForCommands: false, require2FA: true, noGitHubLogin: false, confirmDangerous: false },
  "settings/log-alerts": [{ id: "la_1", name: "Payment declined", match: "payment declined", regex: false, count: 10, windowMin: 5, serverId: "", appId: CRASHED, severity: "warning", enabled: true }],
  "account/alert-rules": { minSeverity: "info", servers: [], quietFrom: "", quietTo: "", timeZone: "Europe/Paris" },
  "logs/stats": { lines: 1_284_000, oldestTs: NOW - 7 * DAY, dropped: 0 }, tokens: [], phones: [],
  sessions: [{ id: "ses_1", createdAt: ago(300), lastActive: NOW, expiresAt: NOW + 7 * DAY, ip: "192.0.2.200", userAgent: navigator.userAgent, current: true }],
  audit: [audit(38, "command.run", "checkout-api", "Reload"), audit(300, "login", "", "password + 2FA"), audit(4000, "settings.changed", "", "Incident rules")], "audit/logins": [audit(300, "login", "", "password + 2FA"), audit(9000, "login", "", "wrong password", false)],
  "status-pages": [{ id: "sp_1", slug: "", title: statusPage.title, enabled: true, domain: "", components: 3, notices: 0, drafts: 0, access: "public", updatedAt: ago(900) }], "status-pages/sp_1": statusPage, "status-pages/sp_1/subscribers": [],
};

export const docker: Record<string, unknown> = {
  srv_db: { loading: false, running: [], report: { at: ago(1), available: true, version: "28.1", containers: [container("c1", "postgres", "postgres:17", "127.0.0.1:5432->5432/tcp", 13, 4.2e9), container("c2", "redis", "redis:7", "127.0.0.1:6379->6379/tcp", 2, 2.6e8, { update: "available" })], images: [image("postgres", "17", 4.38e8), image("redis", "7", 1.17e8)], volumes: [{ name: "data_postgres", driver: "local", inUse: true }], projects: [{ name: "data", status: "running(2)", configFiles: "/srv/data/compose.yaml" }] } },
  srv_jobs: { loading: false, running: [], report: { at: ago(1), available: true, version: "28.1", containers: [container("c3", "mailpit", "axllent/mailpit:latest", "0.0.0.0:8080->8025/tcp", 0.4, 4e7, { project: "tools" })], images: [image("axllent/mailpit", "latest", 3.1e7)], volumes: [], projects: [{ name: "tools", status: "running(1)", configFiles: "/srv/tools/compose.yaml" }] } },
};
