/**
 * Static pre-rendering (SSG-lite).
 *
 * A React SPA sends an almost-empty <div id="root"> and builds the page with
 * JavaScript. Google can render JS, but pre-rendered HTML is indexed faster and
 * more reliably, and non-Google crawlers / social scrapers often don't run JS
 * at all. This script fixes that without changing the app: it serves the built
 * site, loads every route in a headless browser, and writes the fully-rendered
 * HTML (title, meta, content and JSON-LD included) to dist/<route>/index.html.
 * It also emits sitemap.xml and robots.txt with the real domain.
 *
 * Usage:  npm run build:static
 *         SITE_URL=https://yourdomain.com npm run build:static   (recommended)
 *
 * Needs Chrome or Edge. Override the binary with CHROME_PATH=... if not found.
 * If no browser is present the SPA still works (via the SPA-fallback config),
 * this step is simply skipped.
 */
import { preview } from "vite";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const execFileAsync = promisify(execFile);

const root = fileURLToPath(new URL("..", import.meta.url));
const distDir = join(root, "dist");
const PORT = 4183;

/* ---- domain (single source: seo/site.js, overridable by SITE_URL env) ---- */
let domain = process.env.SITE_URL;
try {
  const mod = await import(new URL("../src/seo/site.js", import.meta.url));
  if (mod?.SITE?.url && !mod.SITE.url.includes("REPLACE")) domain ||= mod.SITE.url;
} catch {
  /* ignore — fall back to placeholder */
}
const DOMAIN = (domain || "https://REPLACE-WITH-YOUR-DOMAIN").replace(/\/+$/, "");

/* ---- routes: static pages + every slug from each content data file ---- */
const slugsFrom = (relPath) => {
  const src = readFileSync(new URL(relPath, import.meta.url), "utf8");
  return [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
};

const areaSlugs = slugsFrom("../src/data/areasOfPractice.js");
const guideSlugs = slugsFrom("../src/data/guides.js");
const updateSlugs = slugsFrom("../src/data/governmentUpdates.js");

const INDEX_ROUTES = [
  "/",
  "/about",
  "/contact",
  "/areas-of-practice",
  "/property-guides",
  "/government-updates",
];

const routes = [
  ...INDEX_ROUTES,
  ...areaSlugs.map((s) => `/areas-of-practice/${s}`),
  ...guideSlugs.map((s) => `/property-guides/${s}`),
  ...updateSlugs.map((s) => `/government-updates/${s}`),
];

/* ---- locate a Chromium-based browser ---- */
function findBrowser() {
  const p = process.env.CHROME_PATH;
  if (p && existsSync(p)) return p;
  const candidates = [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium-browser",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  ];
  return candidates.find((c) => existsSync(c));
}

const MAX_BUFFER = 64 * 1024 * 1024;

function browserArgs(dir, url) {
  return [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-sandbox",
    "--no-first-run",
    "--no-default-browser-check",
    `--user-data-dir=${dir}`,
    "--virtual-time-budget=9000",
    "--dump-dom",
    url,
  ];
}

async function dumpRoute(browser, route) {
  const dir = join(
    root,
    "node_modules",
    ".cache",
    "prerender",
    Math.random().toString(36).slice(2)
  );
  const url = `http://localhost:${PORT}${route}`;
  const args = browserArgs(dir, url);

  let stdout;
  if (process.platform === "win32") {
    // On Windows a GUI-subsystem process (msedge/chrome) doesn't write its
    // stdout to a Node pipe, but it does when launched through PowerShell,
    // whose stdout Node captures. Route Edge's stderr to $null so its noise
    // doesn't fail the call.
    const ps = `& '${browser}' ${args.map((a) => `'${a}'`).join(" ")} 2>$null`;
    ({ stdout } = await execFileAsync(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-Command", ps],
      { encoding: "utf8", maxBuffer: MAX_BUFFER }
    ));
  } else {
    ({ stdout } = await execFileAsync(browser, args, {
      encoding: "utf8",
      maxBuffer: MAX_BUFFER,
    }));
  }

  let html = stdout;
  if (!/^\s*<!doctype/i.test(html)) html = "<!doctype html>\n" + html;
  // Rewrite the local preview origin to the production domain everywhere it
  // appears (canonical, og:url, JSON-LD @id/url, hrefs).
  return html.split(`http://localhost:${PORT}`).join(DOMAIN);
}

/* A capture is only good if the app actually rendered into it. */
function isValid(html) {
  return (
    html.length > 2000 &&
    /<\/html>/i.test(html) &&
    /<title>[^<]+<\/title>/i.test(html) &&
    /id="root">\s*<[a-z]/i.test(html)
  );
}

/* Render with one retry — never returns invalid HTML (returns null instead). */
async function renderRoute(browser, route) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const html = await dumpRoute(browser, route);
      if (isValid(html)) return html;
    } catch {
      /* fall through to retry */
    }
  }
  return null;
}

function writeRoute(route, html) {
  const outDir = route === "/" ? distDir : join(distDir, route);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html, "utf8");
}

function writeSeoFiles() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map((r) => {
      const priority = r === "/" ? "1.0" : INDEX_ROUTES.includes(r) ? "0.9" : "0.8";
      return `  <url><loc>${DOMAIN}${r}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
    })
    .join("\n");
  writeFileSync(
    join(distDir, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    "utf8"
  );
  writeFileSync(
    join(distDir, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${DOMAIN}/sitemap.xml\n`,
    "utf8"
  );
}

async function run() {
  if (!existsSync(join(distDir, "index.html"))) {
    console.error("✗ dist/ not found — run `vite build` first.");
    process.exit(1);
  }

  const browser = findBrowser();
  if (!browser) {
    console.warn(
      "⚠ No Chrome/Edge found — skipping pre-render. The SPA still works via SPA fallback. Set CHROME_PATH to enable SSG."
    );
    writeSeoFiles();
    return;
  }

  console.log(`▸ Pre-rendering ${routes.length} routes → domain ${DOMAIN}`);
  const server = await preview({
    preview: { port: PORT, strictPort: true },
    logLevel: "warn",
  });

  // Capture everything into memory FIRST (validated), so a failed capture can
  // never overwrite dist/index.html and break the fallback for other routes.
  const captured = new Map();
  try {
    for (const route of routes) {
      const html = await renderRoute(browser, route);
      if (html) {
        captured.set(route, html);
        console.log(`  ✓ ${route}`);
      } else {
        console.warn(`  ✗ ${route} — capture invalid, left as SPA fallback`);
      }
    }
  } finally {
    await (server.close?.() ?? server.httpServer?.close());
  }

  // Now write the good captures to disk.
  for (const [route, html] of captured) writeRoute(route, html);
  writeSeoFiles();

  console.log(`▸ Done: ${captured.size}/${routes.length} routes pre-rendered.`);
  if (captured.size < routes.length) {
    console.warn(
      "  Some routes fell back to the SPA shell — re-run `npm run prerender` (ensure no other headless browser is running)."
    );
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
