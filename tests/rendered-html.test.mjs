import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio homepage", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Gaby Zifferman/);
  assert.match(html, /Selected projects/);
  assert.match(html, /Concepts IA/);
  assert.match(html, /Horizontal Media Rail/);
  assert.match(html, /Jobs Agent Admin/);
  assert.match(html, /Salsa ARG/);
  assert.match(html, /Monogram Challenge/);
  assert.match(html, /01/);
  assert.match(html, /02/);
  assert.match(html, /03/);
  assert.match(html, /04/);
  assert.match(html, /05/);
  assert.match(html, /https:\/\/github\.com\/gabyzif\/concepts-ia-fe/);
  assert.match(html, /https:\/\/github\.com\/gabyzif\/concepts-ia-be/);
  assert.match(html, /https:\/\/github\.com\/gabyzif\/cinematic-rail/);
  assert.match(html, /https:\/\/github\.com\/gabyzif\/job-agent-exploration/);
  assert.match(html, /https:\/\/salsasite\.vercel\.app\//);
  assert.match(html, /https:\/\/challenge-monogram\.vercel\.app\//);
  assert.match(html, /https:\/\/github\.com\/gabyzif\/challenge-monogram/);
  assert.doesNotMatch(html, /codex-preview|_sites-preview|SkeletonPreview/);
});

test("server-renders the separate about page", async () => {
  const response = await render("/about");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Frontend craft/);
  assert.match(html, /Barcelona/);
  assert.match(html, /Gaby Zifferman/);
  assert.doesNotMatch(html, /codex-preview|_sites-preview|SkeletonPreview/);
});

test("portfolio source no longer references starter skeleton", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview|react-loading-skeleton/);
  assert.doesNotMatch(layout, /codex-preview|Starter Project|Your site is taking shape/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
