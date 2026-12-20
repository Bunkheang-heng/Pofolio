#!/usr/bin/env node
// Refresh the website screenshots used in the trading portfolio's "Work" section.
//
//   npm run shots              -> every site in tradingSites that has an `image`
//   npm run shots -- desk      -> only sites whose name or URL contains "desk"
//
// Uses your installed Google Chrome in headless mode (no extra npm packages).
// Set CHROME_PATH if Chrome lives somewhere unusual.

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tradingSites } from "../src/data/trading.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VIEWPORT = { width: 1440, height: 900 };
const OUTPUT_WIDTH = 1200;
const SETTLE_MS = 6000;
const JPEG_QUALITY = 82;
const BOT_CHECK = /verify (you are human|your access)|just a moment|attention required|checking your browser/i;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function launchChrome() {
  const executable = CHROME_CANDIDATES.find((path) => existsSync(path));
  if (!executable) throw new Error("Google Chrome not found. Set CHROME_PATH to your Chrome executable.");

  const profile = await mkdtemp(join(tmpdir(), "pofolio-shots-"));
  const chrome = spawn(executable, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "about:blank",
  ], { stdio: "ignore" });

  // Chrome writes the port it picked to DevToolsActivePort.
  const portFile = join(profile, "DevToolsActivePort");
  for (let i = 0; i < 100 && !existsSync(portFile); i += 1) await sleep(100);
  if (!existsSync(portFile)) throw new Error("Chrome did not start its debugging port.");
  const [port] = (await readFile(portFile, "utf8")).split("\n");

  return {
    port,
    async close() {
      chrome.kill();
      await sleep(300);
      await rm(profile, { recursive: true, force: true });
    },
  };
}

async function openPage(port) {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  let nextId = 0;

  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const handler = pending.get(message.id);
    if (!handler) return;
    pending.delete(message.id);
    if (message.error) handler.reject(new Error(message.error.message));
    else handler.resolve(message.result);
  };
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    nextId += 1;
    pending.set(nextId, { resolve, reject });
    socket.send(JSON.stringify({ id: nextId, method, params }));
  });

  return {
    send,
    async close() {
      socket.close();
      await fetch(`http://127.0.0.1:${port}/json/close/${target.id}`).catch(() => {});
    },
  };
}

async function capture(port, site) {
  const page = await openPage(port);
  try {
    await page.send("Emulation.setDeviceMetricsOverride", { ...VIEWPORT, deviceScaleFactor: 1, mobile: false });
    await page.send("Page.navigate", { url: site.url });
    await sleep(SETTLE_MS);

    const { result } = await page.send("Runtime.evaluate", {
      expression: "document.title + ' ' + (document.body ? document.body.innerText.slice(0, 400) : '')",
      returnByValue: true,
    });
    if (BOT_CHECK.test(result.value)) {
      return { status: "skipped", reason: "the site showed a bot check, so the old screenshot was kept" };
    }

    const { data } = await page.send("Page.captureScreenshot", {
      format: "jpeg",
      quality: JPEG_QUALITY,
      clip: { x: 0, y: 0, ...VIEWPORT, scale: OUTPUT_WIDTH / VIEWPORT.width },
    });
    await writeFile(join(ROOT, "public", site.image), Buffer.from(data, "base64"));
    return { status: "saved", reason: `public${site.image}` };
  } finally {
    await page.close();
  }
}

async function main() {
  if (typeof WebSocket === "undefined") throw new Error("Node 22 or newer is required (built-in WebSocket).");

  const filter = process.argv[2]?.toLowerCase();
  const sites = tradingSites.filter((site) =>
    site.image && (!filter || `${site.name} ${site.url}`.toLowerCase().includes(filter)));

  if (sites.length === 0) {
    console.log(filter ? `No site with a screenshot matches "${filter}".` : "No sites with screenshots found.");
    return;
  }

  const chrome = await launchChrome();
  let failed = 0;
  try {
    for (const site of sites) {
      process.stdout.write(`• ${site.name} (${site.url}) … `);
      try {
        const { status, reason } = await capture(chrome.port, site);
        console.log(`${status}: ${reason}`);
      } catch (error) {
        failed += 1;
        console.log(`failed: ${error.message}`);
      }
    }
  } finally {
    await chrome.close();
  }
  if (failed) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
