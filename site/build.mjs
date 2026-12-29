// Builds the landing page (site/dist) and the translated READMEs (docs/i18n) from site/i18n.
// Run: node site/build.mjs     Other address: SITE_URL=https://example.com/ node site/build.mjs
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const here = (...p) => path.join(import.meta.dirname, ...p);
const SITE = (process.env.SITE_URL || "https://nodrella.bridgeapi.top/").replace(/\/*$/, "/");
const REPO = "https://github.com/nourddinak/nodrella";
const INSTALL = "curl -fsSL https://raw.githubusercontent.com/nourddinak/nodrella/main/scripts/install-server.sh | sudo bash -s -- --domain ops.example.com";
const AGENT = "curl -fsSL https://ops.example.com/install.sh | sudo bash -s -- <one-time-token>";
const HELP = ["/issues/new", "/tree/main/site/i18n", "/blob/main/CONTRIBUTING.md"].map((x) => REPO + x);
const DOCKER = REPO + "/blob/main/docs/docker.md";
const TIMES = ["03:12", "03:13", "03:14", "03:15", "03:16"];

// English first, then the others by code.
const langs = fs.readdirSync(here("i18n")).map((f) => f.replace(".json", "")).sort((a, b) => (b === "en") - (a === "en") || (a < b ? -1 : 1));
const texts = Object.fromEntries(langs.map((l) => [l, JSON.parse(fs.readFileSync(here("i18n", l + ".json"), "utf8"))]));

// A translation with a missing, extra or empty text stops the build.
const shape = (v) => (typeof v === "string" ? (v.trim() ? "s" : "EMPTY") : Array.isArray(v) ? v.map(shape) : Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])));
for (const l of langs) if (JSON.stringify(shape(texts[l])) !== JSON.stringify(shape(texts.en))) throw new Error(`site/i18n/${l}.json does not have the same texts as en.json`);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// The guides (site/guides/*.md, English only) become pages at /guides/<name>/.
// shortcut: knows only the Markdown they use (h2, lists, tables, code, links, bold), extend it when one needs more.
const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const row = (line, tag) => `<tr>${line.split("|").slice(1, -1).map((c, i) => (i ? `<${tag}>${inline(c.trim())}</${tag}>` : `<th>${inline(c.trim())}</th>`)).join("")}</tr>`;
const markdown = (md) => md.trim().split(/(```[^]*?```)|\n{2,}/).filter((b) => b?.trim()).map((b) => {
  const lines = b.trim().split("\n");
  const list = lines[0].match(/^(-|\d+\.) /);
  if (lines[0].startsWith("```")) return `<div class="cmd"><pre tabindex="0"><code>${esc(lines.slice(1, -1).join("\n")).replace(/ops\.example\.com/g, "<mark>$&</mark>")}</code></pre></div>`;
  if (lines[0].startsWith("## ")) return `<h2>${inline(lines[0].slice(3))}</h2>`;
  if (lines[0].startsWith("|")) return `<div class="table" tabindex="0"><table><thead>${row(lines[0], "th")}</thead><tbody>${lines.slice(2).map((x) => row(x, "td")).join("")}</tbody></table></div>`;
  if (list) return `<${list[1] === "-" ? "ul" : "ol"}>${lines.map((x) => `<li>${inline(x.replace(/^(-|\d+\.) /, ""))}</li>`).join("")}</${list[1] === "-" ? "ul" : "ol"}>`;
  return `<p>${inline(lines.join(" "))}</p>`;
}).join("\n");
const guides = fs.readdirSync(here("guides")).map((f) => {
  const [, title, desc, body] = fs.readFileSync(here("guides", f), "utf8").replace(/\r/g, "").match(/^# (.+)\n\n> (.+)\n\n([^]+)$/);
  return { title, desc, body, slug: f.replace(".md", ""), url: `${SITE}guides/${f.replace(".md", "")}/` };
});
const css = fs.readFileSync(here("style.css"), "utf8").replace(/\n+/g, "\n");
const guide = (g) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(g.title)} | Nodrella</title>
<meta name="description" content="${esc(g.desc)}">
<meta name="theme-color" content="#c9f31d">
<link rel="canonical" href="${g.url}">
<link rel="icon" href="../../img/icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Nodrella">
<meta property="og:title" content="${esc(g.title)}">
<meta property="og:description" content="${esc(g.desc)}">
<meta property="og:url" content="${g.url}">
<meta property="og:image" content="${SITE}img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<style>${css}</style>
</head>
<body class="guide">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap nav"><a class="brand" href="../../">${logo}Nodrella</a><a href="../../demo/">${esc(texts.en.ui.demo)}</a></div></header>
<main id="main" class="wrap"><article>
<h1>${esc(g.title)}</h1>
<p class="lead">${esc(g.desc)}</p>
${markdown(g.body)}
</article></main>
<footer class="wrap"><ul>${guides.map((x) => `<li><a href="../${x.slug}/"${x === g ? ' aria-current="page"' : ""}>${esc(x.title)}</a></li>`).join("")}</ul></footer>
</body>
</html>
`;

const url = (l) => SITE + (l === "en" ? "" : l + "/");
const dir = (l) => (l === "ar" ? "rtl" : "ltr");
const logo = `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="12" fill="#0c0c0c"/><path d="M27 18h-3.6l-2.7 8.1L15.3 9.9 12.6 18H9" fill="none" stroke="#c9f31d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function page(l) {
  const t = texts[l];
  const up = l === "en" ? "" : "../";
  const code = (c) => `<pre tabindex="0"><code>${esc(c).replace("ops.example.com", "<mark>$&</mark>")}</code></pre>`;
  const install = `<div class="cmd">${code(INSTALL)}<div class="bar"><p dir="${dir(l)}">${esc(t.change)}</p><button type="button" data-done="${esc(t.ui.copied)}">${esc(t.ui.copy)}</button></div></div>`;
  const links = langs.map((x) => `<li><a href="${up}${x === "en" ? "" : x + "/"}${x === "en" && !up ? "./" : ""}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="page"' : ""}>${esc(texts[x].name)}</a></li>`).join("");
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": SITE + "#site", name: "Nodrella", url: SITE },
      {
        "@type": "SoftwareApplication", "@id": SITE + "#app", name: "Nodrella", url: url(l), description: t.desc, inLanguage: l,
        applicationCategory: "DeveloperApplication", operatingSystem: "Linux (Ubuntu 22.04+, Debian 12+)", isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, license: REPO + "/blob/main/LICENSE", downloadUrl: REPO + "/releases/latest",
        image: SITE + "img/og.jpg", screenshot: SITE + "img/overview.webp", sameAs: [REPO], featureList: t.features.groups.flatMap((g) => g.items),
      },
      { "@type": "FAQPage", inLanguage: l, mainEntity: t.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  return `<!doctype html>
<html lang="${l}" dir="${dir(l)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="max-image-preview:large">
<meta name="theme-color" content="#c9f31d">
<link rel="canonical" href="${url(l)}">
${langs.map((x) => `<link rel="alternate" hreflang="${x}" href="${url(x)}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${url("en")}">
<link rel="icon" href="${up}img/icon.png">
<link rel="apple-touch-icon" href="${up}img/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nodrella">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${url(l)}">
<meta property="og:image" content="${SITE}img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.shots.overview)}">
<meta name="twitter:card" content="summary_large_image">
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.ui.skip)}</a>
<header class="hero">
<div class="wrap">
<nav class="nav">
<a class="brand" href="${up || "./"}${l === "en" ? "" : l + "/"}">${logo}Nodrella</a>
<a class="wide" href="${up}demo/">${esc(t.ui.demo)}</a>
<a class="wide" href="#install">${esc(t.ui.install)}</a>
<a class="wide" href="${REPO}/tree/main/docs">${esc(t.ui.docs)}</a>
<a href="${REPO}">GitHub</a>
<details class="lang"><summary aria-label="${esc(t.ui.language)}: ${esc(t.name)}">${esc(t.name)}</summary><ul>${links}</ul></details>
</nav>
<div class="intro">
<h1>${esc(t.h1)}</h1>
<div class="row">
<p class="sub">${esc(t.sub)}</p>
<div>${install}<p class="note">${esc(t.note)} <a href="${REPO}">${esc(t.ui.github)}</a></p><p class="try"><a class="go" href="${up}demo/">${esc(t.ui.demo)}</a><a href="${DOCKER}">${esc(t.ui.docker)}</a></p></div>
</div>
</div>
<picture>
<source media="(max-width:640px)" srcset="${up}img/overview-phone.webp" width="780" height="1400">
<img class="shot" src="${up}img/overview.webp" srcset="${up}img/overview-1080.webp 1080w, ${up}img/overview.webp 2160w" sizes="(max-width:1320px) 92vw, 1176px" width="2160" height="1350" alt="${esc(t.shots.overview)}" fetchpriority="high">
</picture>
</div>
</header>
<main id="main">
<section class="wrap">
<h2>${esc(t.night.h)}</h2>
<p class="lead">${esc(t.night.p)}</p>
<div class="minutes" aria-hidden="true">${Array.from({ length: 60 }, (_, i) => `<i style="--i:${i}"${i >= 12 && i < 16 ? ' class="bad"' : ""}></i>`).join("")}</div>
<ol class="night">${t.night.steps.map((s, i) => `<li${i === 0 ? ' class="down"' : i === 4 ? ' class="up"' : ""}><time>${TIMES[i]}</time><p>${esc(s)}</p></li>`).join("")}</ol>
</section>
<section class="white">
<div class="wrap">
<h2>${esc(t.features.h)}</h2>
<div class="groups">${t.features.groups.map((g) => `<div class="group"><h3>${esc(g.h)}</h3><ul>${g.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("\n")}</div>
<div class="pair">
<figure><img class="shot" src="${up}img/logs.webp" width="1680" height="1040" alt="" loading="lazy"><figcaption>${esc(t.shots.logs)}</figcaption></figure>
<figure><img class="shot" src="${up}img/status.webp" width="1350" height="1350" alt="" loading="lazy"><figcaption>${esc(t.shots.status)}</figcaption></figure>
</div>
</div>
</section>
<section class="wrap" id="install">
<h2>${esc(t.how.h)}</h2>
<ol class="steps">${t.how.steps.map(([h, p], i) => `<li><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>${[install, `<div class="cmd">${code(AGENT)}</div>`, ""][i]}</li>`).join("\n")}</ol>
</section>
<section class="dark">
<div class="wrap"><h2>${esc(t.safe.h)}</h2><ul>${t.safe.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
</section>
<section class="wrap faq">
<h2>${esc(t.faq.h)}</h2>
<div>${t.faq.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}</div>
</section>
<section class="white">
<div class="wrap faq">
<h2>${esc(t.help.h)}</h2>
<div><p>${esc(t.help.p)}</p><ul class="help">${t.help.items.map((x, i) => `<li><a href="${HELP[i]}">${esc(x)}</a></li>`).join("")}</ul></div>
</div>
</section>
<section class="end">
<div class="wrap"><h2>${esc(t.end)}</h2>${install}</div>
</section>
</main>
<footer class="wrap">
<ul>
<li><a href="${REPO}">${esc(t.ui.github)}</a></li>
<li><a href="${REPO}/blob/main/docs/install.md">${esc(t.ui.docs)}</a></li>
<li><a href="${DOCKER}">${esc(t.ui.docker)}</a></li>
<li><a href="${REPO}/blob/main/COMMANDS.md">${esc(t.ui.commands)}</a></li>
<li><a href="${REPO}/releases">${esc(t.ui.releases)}</a></li>
<li><a href="${REPO}/issues">${esc(t.ui.problem)}</a></li>
<li><a href="${REPO}/blob/main/LICENSE">${esc(t.ui.license)}</a></li>
</ul>
<ul lang="en" dir="ltr">${guides.map((g) => `<li><a href="${up}guides/${g.slug}/">${esc(g.title)}</a></li>`).join("")}</ul>
<ul aria-label="${esc(t.ui.language)}">${links}</ul>
</footer>
<script>
for (const b of document.querySelectorAll(".cmd button")) b.onclick = async () => {
  const code = b.closest(".cmd").querySelector("code"), old = b.textContent;
  try { await navigator.clipboard.writeText(code.textContent); } catch { return getSelection().selectAllChildren(code); }
  b.textContent = b.dataset.done; setTimeout(() => (b.textContent = old), 1500);
};
const menu = document.querySelector(".lang");
addEventListener("click", (e) => menu.contains(e.target) || (menu.open = false));
addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
</script>
</body>
</html>
`;
}

const readmeLinks = (l) => langs.map((x) => (x === l ? `<b>${texts[x].name}</b>` : `<a href="${x === "en" ? "../../README.md" : `README.${x}.md`}">${texts[x].name}</a>`)).join(" · ");

function readme(l) {
  const t = texts[l];
  const code = (c) => "```bash\n" + c + "\n```";
  const md = `<!-- Generated from site/i18n/${l}.json by site/build.mjs. Edit that file, not this one. -->

<p align="center">${readmeLinks(l)}</p>

# Nodrella

**${t.h1}**

${t.sub}

[${t.ui.demo}](${SITE}demo/) · [${t.readme.website}](${url(l)}) · [${t.ui.releases}](${REPO}/releases) · [${t.ui.docs}](../install.md)

[![${t.shots.overview}](../../site/img/demo.gif)](${SITE}demo/)

## ${t.how.h}

${t.how.steps.map(([h, p], i) => `**${i + 1}. ${h}.** ${p}` + (i < 2 ? "\n\n" + code([INSTALL, AGENT][i]) : "") + (i === 0 ? `\n\n> **${t.change}**` : "")).join("\n\n")}

${t.note}

## ${t.features.h}

${t.features.groups.map((g) => `### ${g.h}\n\n${g.items.map((x) => "- " + x).join("\n")}`).join("\n\n")}

## ${t.safe.h}

${t.safe.items.map((x) => "- " + x).join("\n")}

## ${t.faq.h}

${t.faq.items.map(([q, a]) => `**${q}**\n\n${a}`).join("\n\n")}

## ${t.help.h}

${t.help.p}

${t.help.items.map((x, i) => `- [${x}](${HELP[i]})`).join("\n")}

## ${t.ui.docs}

${t.readme.english}

- [${t.ui.install}](../install.md)
- [${t.ui.docker}](../docker.md)
- [${t.ui.docs}](../operations.md)
- [${t.ui.commands}](../../COMMANDS.md)
- [${t.ui.license}](../../LICENSE)
`;
  return dir(l) === "rtl" ? md.replace("# Nodrella\n", '<div dir="rtl">\n\n# Nodrella\n').replace(/```bash[^]*?```/g, (c) => `<div dir="ltr">\n\n${c}\n\n</div>`) + "\n</div>\n" : md;
}

const dist = here("dist");
fs.rmSync(dist, { recursive: true, force: true });
const write = (f, s) => (fs.mkdirSync(path.dirname(f), { recursive: true }), fs.writeFileSync(f, s));
for (const l of langs) {
  write(path.join(dist, l === "en" ? "" : l, "index.html"), page(l));
  if (l !== "en") write(path.join(root, "docs/i18n", `README.${l}.md`), readme(l));
}
for (const g of guides) write(path.join(dist, "guides", g.slug, "index.html"), guide(g));
fs.cpSync(here("img"), path.join(dist, "img"), { recursive: true });
fs.copyFileSync(path.join(root, "web/public/icon-192.png"), path.join(dist, "img/icon.png"));
fs.copyFileSync(path.join(root, "web/public/apple-touch-icon.png"), path.join(dist, "img/apple-touch-icon.png"));
const alternates = [...langs.map((x) => [x, url(x)]), ["x-default", url("en")]].map(([x, u]) => `<xhtml:link rel="alternate" hreflang="${x}" href="${u}"/>`).join("");
write(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${langs.map((l) => `<url><loc>${url(l)}</loc>${alternates}</url>`).join("\n")}
${guides.map((g) => `<url><loc>${g.url}</loc></url>`).join("\n")}
</urlset>
`);
// Proves to Google Search Console who owns the site; removing it loses access there.
write(path.join(dist, "googlea146acbeae493fa8.html"), "google-site-verification: googlea146acbeae493fa8.html");
write(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log(`Built ${langs.length} languages for ${SITE}`);
