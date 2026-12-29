// The public demo: the real dashboard with every request answered in the browser. Nothing is
// sent anywhere and nothing is saved. Built with `npm run build:demo`; not in the normal build.
import type { App, Incident, Range } from "../mock/types";
import { serverSeries } from "../mock/metrics";
import { HOUR, MIN, NOW, rng } from "../mock/util";
import * as d from "./data";

type Json = Record<string, any>;
const NOT_SAVED = "This is a demo, so changes are not saved. Install Nodrella to use this for real.";

// ---------- logs ----------
let logId = 0;
const lineOf = (ts: number, appId: string, stream: string, severity: string, message: string) => {
  const a = d.apps.find((x) => x.id === appId)!;
  return { id: ++logId, ts, serverId: a.serverId, appId, source: a.manager === "PM2" ? "pm2" : a.manager === "Docker" ? "agent" : "systemd", stream: a.manager === "PM2" ? stream : "journal", severity, message };
};
const crashed = () => d.apps.find((a) => a.id === d.CRASHED)!.status === "crash-loop";
const r = rng("logs");
const n = (min: number, max: number) => Math.round(min + r() * (max - min));
const NORMAL: [string, string, () => string][] = [
  ["app_storefront", "info", () => `GET /products/${["linen-shirt", "canvas-bag", "wool-socks"][n(0, 2)]} 200 in ${n(18, 70)}ms`],
  ["app_storefront_us", "info", () => `GET / 200 in ${n(14, 40)}ms`],
  ["app_invoices", "info", () => `invoice batch ${n(300, 390)} finished: ${n(20, 60)} sent, 0 failed`],
  ["app_images", "debug", () => `cache hit w=${n(2, 8) * 100} fmt=avif ${n(2, 6)}ms`],
  ["app_auth", "info", () => `session refreshed user=${n(1000, 9000)} ttl=3600`],
  ["app_search", "warning", () => `slow query: ${n(280, 460)}ms for "winter jacket"`],
  ["app_blog", "info", () => `GET /posts/${n(1, 40)} 200 in ${n(8, 30)}ms`],
  ["app_postgres", "info", () => `checkpoint complete: wrote ${n(40, 300)} buffers`],
  ["app_mailer", "info", () => `delivered order-confirmation in ${n(120, 400)}ms`],
];
let step = 0;
function nextLine(ts: number) {
  step++;
  if (step % 2 === 0) {
    if (!crashed()) return lineOf(ts, d.CRASHED, "stdout", "info", `POST /v1/checkout 200 in ${n(60, 120)}ms`);
    const i = (step / 2) % 4;
    if (i === 3) return lineOf(ts, d.CRASHED, "stdout", "info", "checkout-api starting on :4000 (node v22.12.0)");
    return lineOf(ts, d.CRASHED, "stderr", i === 2 ? "critical" : "error", d.STACK[i]);
  }
  const [id, sev, text] = NORMAL[n(0, NORMAL.length - 1)];
  return lineOf(ts, id, "stdout", sev, text());
}
const logs = Array.from({ length: 400 }, (_, i) => nextLine(NOW - (400 - i) * 1700));

function queryLogs(p: URLSearchParams) {
  const words = (p.get("q") ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  const oneOf = (k: string, v: string) => !p.get(k) || p.get(k)!.split(",").includes(v);
  const before = Number(p.get("before")) || Infinity;
  const hits = logs.filter((l) => l.id < before && l.ts >= Number(p.get("from") ?? 0) && l.ts <= (Number(p.get("to")) || Infinity) && oneOf("app", l.appId) && oneOf("server", l.serverId) && oneOf("severity", l.severity) && oneOf("stream", l.stream) && oneOf("source", l.source) && words.every((w) => l.message.toLowerCase().includes(w)));
  const page = hits.slice(-(Number(p.get("limit")) || 200)).reverse(); // newest first
  return { lines: page, nextBefore: page.length < hits.length ? page[page.length - 1].id : 0 };
}

// ---------- live feed ----------
const sockets = new Set<DemoSocket>();
/** Stands in for WebSocket: "/ws" gets state changes, "/ws/logs" gets log lines. */
class DemoSocket {
  onopen: (() => void) | null = null;
  onmessage: ((e: { data: string }) => void) | null = null;
  onclose: (() => void) | null = null;
  url: URL;
  constructor(url: string) {
    this.url = new URL(url);
    sockets.add(this);
    setTimeout(() => this.onopen?.(), 50);
  }
  send() {}
  close() {
    sockets.delete(this);
  }
}
function push(type: string, data: unknown) {
  for (const s of sockets) if (s.url.pathname === "/ws") s.onmessage?.({ data: JSON.stringify({ type, data }) });
}
const pushApps = (serverId: string) => push("apps", { serverId, apps: d.apps.filter((a) => a.serverId === serverId) });

function tick() {
  const l = nextLine(Date.now());
  logs.push(l);
  if (logs.length > 2000) logs.shift();
  for (const s of sockets) {
    const p = s.url.searchParams;
    if (s.url.pathname === "/ws/logs" && (!p.get("app") || p.get("app") === l.appId) && (!p.get("server") || p.get("server") === l.serverId)) s.onmessage?.({ data: JSON.stringify({ type: "lines", data: [l] }) });
  }
}
function drift() {
  const base = Object.fromEntries(d.servers.map((s) => [s.id, { cpu: s.cpu, ram: s.ram }]));
  setInterval(() => {
    for (const s of d.servers) {
      s.cpu = Math.max(1, base[s.id].cpu + (Math.random() - 0.5) * 8);
      s.ram = base[s.id].ram + (Math.random() - 0.5) * 2;
      s.lastSeen = Date.now();
      s.pings = [...s.pings.slice(1), { ts: Date.now(), ms: Math.round(s.latencyMs * (0.85 + Math.random() * 0.4)) }];
    }
    push("servers", d.servers);
  }, 4000);
}

// ---------- commands ----------
const BUILTIN = [["start", "Start", "Start the process."], ["stop", "Stop", "Stop the process gracefully."], ["restart", "Restart", "Stop and start the process."], ["reload", "Reload", "Zero-downtime reload where supported."]];
const runs: Json[] = [];
const preview = (a: App, op: string) => (a.manager === "PM2" ? `pm2 ${op} ${a.name}` : a.manager === "Docker" ? `docker ${op === "reload" ? "restart" : op} ${a.name}` : `systemctl ${op} ${a.unit}`);
const commandsOf = (a: App) => BUILTIN.map(([op, name, description]) => ({ id: "builtin:" + op, kind: "builtin", name, description, preview: preview(a, op), cwd: "", timeoutSec: 90, requiresConfirm: op !== "start", danger: op === "stop", envKeys: [], lastRun: runs.find((x) => x.appId === a.id && x.commandId === "builtin:" + op) ?? null }));

function resolve(i: Incident, by: string, resolution: string) {
  Object.assign(i, { status: "resolved", resolvedAt: Date.now(), resolvedBy: by, resolution, timeline: [...i.timeline, { ts: Date.now(), text: by === "auto" ? "Resolved automatically" : "Resolved by You" }] });
  push("incident", { ...i });
}
function run(a: App, commandId: string) {
  const op = commandId.replace("builtin:", "");
  const x: Json = { id: "run_" + (runs.length + 1), appId: a.id, commandId, name: BUILTIN.find((b) => b[0] === op)?.[1] ?? op, preview: preview(a, op), cwd: "", runAs: a.user, startedAt: Date.now(), status: "running", exitCode: null, stdout: "", stderr: "", error: "", initiatedBy: "You" };
  runs.unshift(x);
  const say = (data: string) => {
    x.stdout += data;
    push("run.output", { appId: a.id, runId: x.id, stream: "stdout", data });
  };
  setTimeout(() => say(`${x.preview}\n`), 300);
  setTimeout(() => {
    say(op === "stop" ? `${a.name} stopped\n` : `${a.name} is running\n`);
    Object.assign(x, { status: "succeeded", exitCode: 0, finishedAt: Date.now() });
    push("run", { ...x });
    if (op === "stop") Object.assign(a, { status: "stopped", rawStatus: "stopped", pid: null, cpu: 0, ram: 0, healthStatus: "unknown" });
    else Object.assign(a, { status: "online", rawStatus: "online", pid: 48213, cpu: a.cpu || 7, ram: a.ram || 164, uptimeSec: 1, healthStatus: a.health.enabled ? "healthy" : "disabled", healthError: "", healthFailures: 0, healthLastOk: Date.now(), latency: a.latency ?? (a.health.enabled ? 64 : null) });
    pushApps(a.serverId);
  }, 1600);
  if (op !== "stop")
    setTimeout(() => {
      const i = d.incidents.find((y) => y.appId === a.id && (y.status === "active" || y.status === "acknowledged") && y.typeKey === "crash_loop");
      if (!i) return;
      resolve(i, "auto", "The app stays up and its health check passes again.");
      const up: Json = d.uptime[1];
      Object.assign(up, { status: "up", states: up.states.map((s: Json) => ({ location: s.location, status: "up", ts: Date.now(), code: 200, latencyMs: 71 })) });
      push("uptime", up);
      const note = { ...d.notifications[0], id: d.notifications.length + 1, ts: Date.now(), title: "🟢 Resolved: checkout-api", message: "checkout-api is running again on api-frankfurt.", read: false };
      d.notifications.unshift(note);
      push("notification", note);
    }, 4200);
  return x;
}

// ---------- requests ----------
const comments: Json[] = [{ id: 1, incidentId: "inc_1", ts: NOW - 7 * MIN, author: "Sam", text: "Looking at it. The database restarted a few minutes ago; the app never reconnected." }];
const eventsOf = (id: string) => [["agent", "Agent connected"], ["agent", "Agent updated to v0.10.185"], ["reboot", "Server rebooted"]].map(([kind, text], i) => ({ id: i + 1, ts: NOW - (i * 90 + 9 * 24) * HOUR, serverId: id, kind, text }));

/** The answer to one request: [status, body]. */
function answer(method: string, url: URL, body: Json): [number, unknown] {
  const path = url.pathname.replace(/^\/api\//, "");
  const q = url.searchParams;
  const [kind, id, what, extra] = path.split("/").map(decodeURIComponent);
  const missing: [number, unknown] = [404, { code: "not_found", error: "This part is not in the demo." }];

  if (method !== "GET") {
    if (path.endsWith("/refresh") || path.endsWith("/scan") || kind === "auth" || kind === "notifications") return [200, { status: "ok" }];
    if (kind === "apps" && what === "commands" && path.endsWith("/run")) return [200, run(d.apps.find((a) => a.id === id)!, extra)];
    if (kind === "incidents" && what === "comments") {
      const c = { id: comments.length + 1, incidentId: id, ts: Date.now(), author: "You", text: String(body.text ?? "") };
      comments.push(c);
      return [200, c];
    }
    const i = kind === "incidents" && d.incidents.find((x) => x.id === id);
    if (i && what === "resolve") resolve(i, "admin", String(body.note ?? ""));
    else if (i) Object.assign(i, { status: ({ acknowledge: "acknowledged", mute: "muted", reopen: "active" } as Json)[what], timeline: [...i.timeline, { ts: Date.now(), text: `${what[0].toUpperCase() + what.slice(1)} by You` }] });
    if (i) return [200, { ...i }];
    return [403, { code: "demo", error: NOT_SAVED }];
  }

  if (path === "servers") return [200, d.servers];
  if (path === "apps") return [200, d.apps];
  if (path === "incidents") return [200, d.incidents];
  if (path === "notifications") return [200, d.notifications];
  if (path === "discoveries") return [200, q.get("state") === "pending" ? d.discoveries : []];
  if (path === "logs") return [200, queryLogs(q)];
  if (path === "search/commands") return [200, []];
  if (path === "timeline")
    return [200, { more: false, items: d.incidents.filter((i) => (!q.get("app") || i.appId === q.get("app")) && (!q.get("server") || i.serverId === q.get("server"))).flatMap((i) => i.timeline.map((t) => ({ ts: t.ts, kind: "incident", tone: i.status === "resolved" ? "ok" : "warn", text: `${i.title}: ${t.text}` }))).sort((a, b) => b.ts - a.ts) }];
  if (path === "metrics") {
    const range = (q.get("range") ?? "24h") as Range;
    const list = d.servers.filter((s) => !q.get("server") || q.get("server") === "all" || s.id === q.get("server"));
    const of = list.map((s) => (["cpu", "ram", "disk", "load", "netRx", "netTx"] as const).map((m) => serverSeries(s, m, range)));
    if (!of.length) return missing;
    const avg = (k: number, i: number) => of.reduce((sum, s) => sum + s[k][i].v, 0) / of.length;
    return [200, of[0][0].map((p, i) => ({ t: p.t, cpu: avg(0, i), ram: avg(1, i), swap: 3, disk: avg(2, i), load: avg(3, i), netRx: avg(4, i), netTx: avg(5, i), gpu: 0, gpuMem: 0 }))];
  }

  if (kind === "apps" && what) {
    const a = d.apps.find((x) => x.id === id);
    if (!a) return missing;
    if (what === "commands") return [200, commandsOf(a)];
    if (what === "runs") return [200, runs.filter((x) => x.appId === id)];
    if (what === "events") return [200, [{ id: 2, ts: a.git?.date ?? NOW - 9 * 24 * HOUR, kind: "deploy", text: `Deployed ${a.git?.commit ?? "a new image"}` }, { id: 1, ts: a.discoveredAt, kind: "discovery", text: "Added from Discoveries" }]];
    if (what === "storage") return [200, { scan: { totalBytes: a.folderMB * 1e6, files: 18_240, items: [{ name: "node_modules", bytes: a.folderMB * 6.1e5, dir: true }, { name: ".next", bytes: a.folderMB * 2.4e5, dir: true }, { name: "public", bytes: a.folderMB * 1.5e5, dir: true }], scannedAt: a.storageScannedAt, durationMs: 840, truncated: false } }];
    if (what === "health") return [200, Array.from({ length: 60 }, (_, i) => { const bad = a.healthStatus === "failed" && i < 22; return { ts: Date.now() - i * 30_000, ok: !bad, status: bad ? 0 : 200, latencyMs: bad ? 0 : (a.latency ?? 60) + ((i * 7) % 13), ...(bad ? { error: a.healthError } : {}) }; })];
    if (what === "metrics") {
      const s = { ...d.servers[0], id: a.id, cpu: Math.max(0.3, a.cpu), ram: 50 };
      const range = (q.get("range") ?? "24h") as Range;
      const ram = serverSeries(s, "ram", range);
      return [200, serverSeries(s, "cpu", range).map((p, i) => ({ t: p.t, cpu: p.v, ram: ((a.ram || 160) * ram[i].v) / 50, restarts: a.restarts && p.t > NOW - 12 * MIN ? 3 : 0 }))];
    }
    return missing;
  }
  if (kind === "runs") return [200, runs.find((x) => x.id === id)];
  if (kind === "incidents" && what === "comments") return [200, comments.filter((c) => c.incidentId === id)];
  if (kind === "incidents" && what === "postmortem") {
    const i = d.incidents.find((x) => x.id === id);
    if (!i) return missing;
    return [200, { postmortem: { incident: i, durationMs: (i.resolvedAt ?? Date.now()) - i.firstAt, timeToAckMs: 95_000, ackBy: "Sam", timeline: i.timeline.map((t) => ({ ...t, kind: "incident" })), notes: { impact: "", rootCause: "", resolution: i.resolution, actionItems: "" } } }];
  }
  if (kind === "uptime" && what === "history") {
    const p50 = d.uptime.find((x) => x.id === id)?.p50 ?? 80;
    const rnd = rng(id);
    return [200, { points: Array.from({ length: 48 }, (_, i) => ({ t: NOW - (47 - i) * 30 * MIN, p50: Math.round(p50 * (0.85 + rnd() * 0.35)), p95: Math.round(p50 * (1.8 + rnd())), total: 120, fails: 0 })), locations: Object.keys(d.locations).map((location, i) => ({ location, p50: p50 + i * 37, p95: p50 * 2 + i * 60, uptime: 100, checks: 1440 })), failures: id === "up_api" ? [{ location: "dashboard", ts: NOW - 4 * MIN, status: 502, latencyMs: 71, error: "HTTP 502" }] : [] }];
  }
  if (kind === "status-pages" && what === "report") return [200, { page: d.statusPage.title, month: q.get("month"), from: NOW - 30 * 24 * HOUR, to: NOW, rows: [{ group: "Shop", name: "Website", uptime: 99.98, downMinutes: 5, outages: 1 }, { group: "Shop", name: "Checkout", uptime: 99.91, downMinutes: 38, outages: 2 }, { group: "More", name: "Docs", uptime: 100, downMinutes: 0, outages: 0 }] }];
  if (kind === "sites" && id) {
    const s = (d.get.sites as Json[]).find((x) => x.id === id);
    if (!s) return missing;
    if (!what) return [200, { site: s, history: [{ ts: s.deployedAt, commit: s.commit, message: s.message, ok: true, by: "Mina" }, { ts: s.deployedAt - 50 * HOUR, commit: "1b7e44d", message: "Fix a typo", ok: true, by: "Leo" }] }];
    if (what === "env") return [200, { env: "PUBLIC_API_URL=https://api.shop.example" }];
    if (what === "traffic") return [200, { requests: 18_420, visits: 2_310, bytes: 9.4e8, hours: Array.from({ length: 24 }, (_, i) => ({ t: new Date(NOW - (23 - i) * HOUR).toISOString(), requests: 420 + ((i * 197) % 610), bytes: 2e7 + ((i * 31) % 17) * 1e6 })), countries: [["FR", 7200], ["US", 4100], ["DE", 2900], ["BR", 1300]].map(([code, requests]) => ({ code, requests })) }];
    if (what === "attack") return [200, { on: false }];
    return missing;
  }
  if (kind === "servers" && what) {
    const own = d.apps.filter((a) => a.serverId === id);
    if (what === "events") return [200, eventsOf(id)];
    if (what === "normal") return [200, {}];
    if (what === "ports") return [200, [{ proto: "TCP", bind: "0.0.0.0", port: 22, pid: 801, process: "sshd" }, { proto: "TCP", bind: "0.0.0.0", port: 443, pid: 912, process: "caddy" }, ...own.flatMap((a) => a.ports.map((p) => ({ ...p, pid: a.pid ?? 0, process: a.name, appId: a.id, appName: a.name })))]];
    if (what === "routes") return [200, own.filter((a) => a.domain && a.ports[0]).map((a) => ({ host: a.domain, port: a.ports[0].port }))];
    if (what === "docker" && !extra) return [200, d.docker[id] ?? { report: { at: NOW, available: false, containers: [], images: [], volumes: [], projects: [] }, loading: false, running: [] }];
    if (what === "firewall") return [200, { scanning: false, report: { at: NOW - 4 * MIN, tool: "ufw", active: true, defaultIncoming: "deny", sshPort: 22, rules: ["22/tcp", "80/tcp", "443"].map((to, i) => ({ num: i + 1, to, action: "ALLOW IN", from: "Anywhere", v6: false, raw: `${to} ALLOW IN Anywhere` })) } }];
    if (what === "disk") return [200, { scanning: false, report: { at: NOW - 40 * MIN, durationMs: 2100, items: [{ id: "journal", label: "Old system logs", note: "Keeps the newest 200 MB", bytes: 2.4e9, files: 31 }, { id: "apt", label: "Package cache", note: "Downloaded packages that are already installed", bytes: 6.2e8, files: 210 }], top: [{ path: "/var/lib", bytes: 3.1e10 }, { path: "/var/www", bytes: 1.2e10 }] } }];
    if (what === "db" && !extra) return [200, id === "srv_db" ? { databases: [{ kind: "postgres", name: "shop", size: 4.82e9 }, { kind: "postgres", name: "analytics", size: 9.1e8 }], engines: ["postgres"], tookMs: 12 } : { databases: [], engines: [], tookMs: 5 }];
    if (what === "db" && extra === "tables") return [200, { tables: [{ name: "orders", rows: 184_220, size: 2.1e9 }, { name: "products", rows: 1_840, size: 4.2e7 }, { name: "customers", rows: 61_300, size: 3.9e8 }], tookMs: 9 }];
    return missing;
  }
  return path in d.get ? [200, d.get[path]] : missing;
}

export function startDemo() {
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input), location.href);
    if (!url.pathname.startsWith("/api/")) return realFetch(input, init);
    await new Promise((ok) => setTimeout(ok, 60));
    const [status, body] = answer((init?.method ?? "GET").toUpperCase(), url, init?.body ? JSON.parse(String(init.body)) : {});
    return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
  };
  window.WebSocket = DemoSocket as unknown as typeof WebSocket;
  setInterval(tick, 1500);
  drift();

  const bar = document.createElement("aside");
  bar.className = "fixed inset-x-3 bottom-3 z-[60] mx-auto flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-3 rounded-full bg-fg px-4 py-2 text-xs font-medium text-bg shadow-lg";
  bar.innerHTML = `<span>Demo with made-up servers. Nothing is saved.</span><a class="shrink-0 rounded-full bg-accent px-3 py-1 text-accent-fg" href="https://nodrella.bridgeapi.top/#install">Install Nodrella</a>`;
  document.body.append(bar);
  // Links to pages only a real server has (the public status page, CSV downloads).
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.('a[href^="/"]');
    if (!a) return;
    e.preventDefault();
    const text = bar.firstElementChild!;
    text.textContent = "That page needs a real Nodrella server.";
    setTimeout(() => (text.textContent = "Demo with made-up servers. Nothing is saved."), 4000);
  }, true);
}
