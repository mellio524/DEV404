import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { chromium, webkit } from "playwright";

const root = path.resolve("Frontend/dist");
const output = path.join(os.tmpdir(), "dev404-responsive-check");
await mkdir(output, { recursive: true });
const routes = ["/", "/music", "/videos", "/devpool", "/game", "/studios", "/aurelia", "/about"];
const checkedRoutes = process.env.DEV404_CHECK_ROUTES ? routes.filter((route) => process.env.DEV404_CHECK_ROUTES.split(",").includes(route)) : routes;
const types = { ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".mp4": "video/mp4" };
const server = createServer(async (request, response) => {
  try {
    let file = path.resolve(root, "." + new URL(request.url, "http://local").pathname);
    if (!file.startsWith(root + path.sep) && file !== root) throw new Error("Invalid path");
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
    const data = await readFile(file);
    response.setHeader("Content-Type", types[path.extname(file)] ?? "application/octet-stream");
    response.setHeader("Accept-Ranges", "bytes");
    const range = request.headers.range?.match(/bytes=(\d+)-(\d*)/);
    if (range) {
      const start = Number(range[1]), end = range[2] ? Number(range[2]) : data.length - 1;
      response.writeHead(206, { "Content-Range": `bytes ${start}-${end}/${data.length}`, "Content-Length": end - start + 1 });
      response.end(data.subarray(start, end + 1));
    } else response.end(data);
  } catch { response.writeHead(404).end(); }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const failures = [];
const profiles = [
  { name: "narrow", width: 320, height: 740 },
  { name: "phone", width: 390, height: 844 },
  { name: "large-phone", width: 430, height: 932 },
  { name: "landscape", width: 844, height: 390 },
  { name: "tablet", width: 768, height: 1024 },
];
const geometrySelector = ".top-deck, main, h1, .home-copy, .music-library-panel, .music-player-panel, .theatre-screen-panel, .combat-hero, .aurelia-stage, .studio-theatre";
try {
  for (const [engine, launcher] of [["chromium", chromium], ["webkit", webkit]]) {
    const browser = await launcher.launch({ headless: true });
    try {
      for (const profile of profiles.filter((item) => !process.env.DEV404_CHECK_PROFILE || item.name === process.env.DEV404_CHECK_PROFILE)) {
        const context = await browser.newContext({ viewport: { width: profile.width, height: profile.height }, hasTouch: true, isMobile: true, reducedMotion: "reduce" });
        const page = await context.newPage();
        await page.route("**/embed/**", (route) => route.abort());
        for (const route of checkedRoutes) {
          const label = `${engine} ${profile.name} ${route}`;
          try {
            await page.goto(base + route, { waitUntil: "domcontentloaded" });
            await page.waitForTimeout(700);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), "Horizontal page overflow");
            assert.equal(await page.getByRole("button", { name: "Open menu", exact: true }).count(), 1);
            assert.equal(await page.locator(".door-nav").isVisible(), false);
            const header = await page.locator(".top-deck").boundingBox();
            assert.ok(header.height <= 90 && header.y >= 0, "Header too large or clipped");
            const first = await page.locator("h1:visible, h2:visible").first().boundingBox();
            assert.ok(first.x >= -1 && first.x + first.width <= profile.width + 2, "Heading clipped");
            assert.ok(first.y >= header.y + header.height - 1, "Heading behind navigation");
            const layoutProblems = await page.locator("main section, main aside, main h2, main h3").evaluateAll((nodes) => nodes.filter((node) => {
              if (node.closest(".fighter-grid, .video-zone-tabs")) return false;
              const b = node.getBoundingClientRect(); return b.width && (b.left < -2 || b.right > innerWidth + 2);
            }).map((node) => node.className || node.textContent.slice(0, 50)));
            assert.deepEqual(layoutProblems, [], "Clipped content");
            assert.equal(await page.locator("video.page-loop-video").count(), 0, "Decorative video downloaded on mobile");
            await page.getByRole("button", { name: "Open menu", exact: true }).click();
            assert.equal(await page.locator(".door-nav").isVisible(), true);
            for (const button of await page.locator(".door-tab").all()) {
              const b = await button.boundingBox(); assert.ok(b.height >= 44 && b.x >= 0 && b.x + b.width <= profile.width + 1, "Navigation touch target clipped");
            }
            await page.keyboard.press("Escape");
            assert.equal(await page.locator(".door-nav").isVisible(), false);
            assert.equal(await page.evaluate(() => document.body.style.overflow), "");
            if (route === "/game") {
              const art = await page.locator(".combat-hero-art").boundingBox();
              const copy = await page.locator(".combat-hero-copy").boundingBox();
              assert.ok(copy.y >= art.y + art.height - 1, "Hero text overlays artwork");
              assert.ok(await page.locator(".fighter-grid").evaluate((node) => node.scrollWidth > node.clientWidth), "Roster is not swipeable");
              assert.equal(await page.getByRole("button", { name: "Play motion", exact: true }).count(), 1);
              assert.ok(await page.locator(".fighter-card video").evaluateAll((nodes) => nodes.every((video) => video.paused)));
            }
            if ((engine === "chromium" && profile.name === "phone") || (route === "/game" && ["phone", "tablet"].includes(profile.name))) await page.screenshot({ path: path.join(output, `${engine}-${profile.name}-${route.slice(1) || "home"}.png`), fullPage: true });
          } catch (error) { failures.push(`${label}: ${error.message}`); }
        }
        await context.close();
        console.log(`${engine}: ${profile.name}, ${checkedRoutes.length} pages checked`);
      }
      const interaction = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
      await interaction.route("**/embed/**", (route) => route.abort());
      try {
        await interaction.goto(base, { waitUntil: "domcontentloaded" });
        await interaction.getByRole("button", { name: "Open menu", exact: true }).click();
        await interaction.locator(".door-tab").last().focus();
        await interaction.keyboard.press("Tab");
        assert.equal(await interaction.getByRole("button", { name: "Go to DEV 404 home" }).evaluate((button) => button === document.activeElement), true);
        await interaction.keyboard.press("Escape");
        for (const route of routes.slice(1)) {
          await interaction.getByRole("button", { name: "Open menu", exact: true }).click();
          await interaction.locator(".door-tab").nth(routes.indexOf(route)).click();
          await interaction.waitForURL(base + route);
          await interaction.waitForTimeout(700);
          assert.equal(await interaction.locator(".door-nav").isVisible(), false);
          assert.equal(await interaction.locator('.door-tab[aria-current="page"]').count(), 1);
          assert.equal(await interaction.evaluate(() => document.body.style.overflow), "");
        }
        await interaction.goto(base + "/music", { waitUntil: "domcontentloaded" });
        await interaction.getByRole("button", { name: "Next album", exact: true }).click();
        assert.match(await interaction.locator(".music-player-frame iframe").getAttribute("src"), /OLAK5uy_lm2LKy7x/);
        assert.ok(await interaction.locator(".music-player-identity").evaluate((node) => node.scrollWidth <= node.clientWidth + 1));
        await interaction.goto(base + "/game", { waitUntil: "domcontentloaded" });
        await interaction.locator(".fighter-grid").evaluate((node) => { node.scrollLeft = node.clientWidth * .7; });
        await interaction.getByRole("button", { name: "Nightmare", exact: true }).click();
        assert.equal(await interaction.locator(".fighter-description b").innerText(), "Nightmare");
        await interaction.getByRole("button", { name: "Open menu", exact: true }).click();
        await interaction.setViewportSize({ width: 1440, height: 950 });
        await interaction.waitForTimeout(200);
        assert.equal(await interaction.evaluate(() => document.body.style.overflow), "");
        assert.equal(await interaction.locator(".door-nav").isVisible(), true);
        console.log(`${engine}: menu navigation, focus, orientation/resize, album selection and fighter swipe passed`);
      } catch (error) { failures.push(`${engine} interactions: ${error.message}`); }
      await interaction.close();
      if (engine === "chromium") {
        const page = await browser.newPage({ viewport: { width: 1440, height: 950 }, reducedMotion: "reduce" });
        const baseline = await readFile(path.join(os.tmpdir(), "dev404-desktop-baseline.json"), "utf8").then(JSON.parse).catch(() => null);
        for (const route of checkedRoutes) {
          await page.goto(base + route, { waitUntil: "domcontentloaded" });
          await page.waitForTimeout(750);
          const actual = await page.locator(geometrySelector).evaluateAll((nodes) => nodes.map((node) => {
            const b = node.getBoundingClientRect(); return { tag: node.tagName, className: node.className, x: b.x, y: b.y, width: b.width, height: b.height };
          }));
          if (!baseline) continue;
          for (let i = 0; i < actual.length; i++) for (const key of ["x", "y", "width", "height"]) {
            if (Math.abs(actual[i][key] - baseline[route][i][key]) > 1) failures.push(`Desktop ${route} ${actual[i].className} ${key} changed: ${baseline[route][i][key]} -> ${actual[i][key]}`);
          }
        }
        await page.close();
      }
    } finally { await browser.close(); }
  }
} finally { server.closeAllConnections(); await new Promise((resolve) => server.close(resolve)); }
await writeFile(path.join(output, "results.json"), JSON.stringify({ failures }, null, 2));
console.log(`Screenshots: ${output}`);
if (failures.length) { console.error(failures.join("\n")); process.exitCode = 1; }
else console.log("PASS: all mobile pages and desktop baseline comparisons");
