import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the QRS design-validation homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Quantitative Research Society/);
  assert.match(html, /Quantitative Thinking\./);
  assert.match(html, /Real World Impact\./);
  assert.match(html, /Project Alpha/);
  assert.match(html, /Data analysis underway/);
  assert.match(html, /Results pending/);
  assert.match(html, /QRS research orientation/);
  assert.match(html, /Programming in development/);
  assert.match(html, /Application link coming soon/);
  assert.match(html, /Skip to main content/);
  assert.match(html, /Toggle primary navigation/);
  assert.match(html, /og:image/);
  assert.match(html, /http:\/\/localhost:3000\/og\.png/);
  assert.match(html, /summary_large_image/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("uses only the documented QRS colour tokens", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  for (const token of [
    "#0b3b8c",
    "#ffffff",
    "#dce5f4",
    "#f0f4fa",
    "#111111",
    "#e6e9ef",
    "#f5f6f8",
    "#f2b31a",
  ]) {
    assert.match(css, new RegExp(token, "i"));
  }
  assert.doesNotMatch(css, /--qrs-red|#ff0000|#dc2626|#ef4444|rgb\(255\s*,\s*0\s*,\s*0\)/i);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:focus-visible/);
});

test("keeps the hero mathematical field bounded", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const component = await readFile(new URL("../components/MathField.tsx", import.meta.url), "utf8");

  assert.match(css, /\.math-field\s*\{[^}]*height:\s*clamp\(/s);
  assert.match(css, /\.math-field\s*\{[^}]*overflow:\s*hidden/s);
  assert.match(css, /\.math-field canvas\s*\{[^}]*position:\s*absolute/s);
  assert.doesNotMatch(component, /ResizeObserver/);
});

test("keeps external links centralized and unavailable links null", async () => {
  const siteContent = await readFile(new URL("../content/site.ts", import.meta.url), "utf8");
  assert.match(siteContent, /github: "https:\/\/github\.com\/Hermeus-Salehi\/qrs-website"/);
  assert.match(siteContent, /publicCalendar: null/);
  assert.match(siteContent, /membershipForm: null/);
  assert.match(siteContent, /instagram: null/);
  assert.match(siteContent, /linkedin: null/);
});
