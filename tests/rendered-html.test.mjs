import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("portfolio data contains all five configured projects", async () => {
  const raw = await readFile(new URL("app/data/portfolio.json", root), "utf8");
  const data = JSON.parse(raw);

  assert.equal(data.person.name, "Gaby Zifferman");
  assert.equal(data.person.shortName, "gabyzif");
  assert.equal(data.person.portrait.src, "/media/gaby-2026.png");
  assert.equal(data.projects.length, 5);
  assert.deepEqual(
    data.projects.map((project) => project.number),
    ["01", "02", "03", "04", "05"],
  );
  assert.deepEqual(
    data.projects.map((project) => project.name),
    [
      "Concepts IA",
      "Horizontal Media Rail",
      "Jobs Agent Admin",
      "Salsa ARG",
      "Monogram Challenge",
    ],
  );
  assert.equal(data.projects[0].liveLink, "https://concepts-ia-fe.vercel.app/");
  assert.equal(data.projects[0].media.poster, "/media/concepts-ia-poster.png");
  assert.equal(data.projects[0].repoLinks.length, 2);
  assert.equal(data.projects[1].repoLinks[0].href, "https://github.com/gabyzif/cinematic-rail");
  assert.equal(data.projects[1].media.poster, "/media/horizontal-media-rail-poster.png");
  assert.equal(data.projects[2].repoLinks[0].href, "https://github.com/gabyzif/job-agent-exploration");
  assert.equal(data.projects[3].liveLink, "https://salsasite.vercel.app/");
  assert.equal(data.projects[3].media.poster, "/media/salsa-arg-poster.png");
  assert.equal(data.projects[4].liveLink, "https://challenge-monogram.vercel.app/");
  assert.equal(data.projects[4].repoLinks[0].href, "https://github.com/gabyzif/challenge-monogram");
});

test("required media assets exist", async () => {
  await Promise.all([
    access(new URL("public/media/concepts-ia.mp4", root)),
    access(new URL("public/media/concepts-ia-poster.png", root)),
    access(new URL("public/media/horizontal-media-rail.webm", root)),
    access(new URL("public/media/horizontal-media-rail-poster.png", root)),
    access(new URL("public/media/jobs-agent-admin.png", root)),
    access(new URL("public/media/salsa-arg.webm", root)),
    access(new URL("public/media/salsa-arg-poster.png", root)),
    access(new URL("public/media/monogram-challenge.webm", root)),
    access(new URL("public/media/gaby-2026.png", root)),
  ]);
});

test("portfolio source no longer references starter skeleton or vinext output", async () => {
  const [page, about, layout, media, packageJson] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/about/page.tsx", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("app/components/ProjectMedia.tsx", root), "utf8"),
    readFile(new URL("package.json", root), "utf8"),
  ]);

  assert.match(page, /Selected projects|project-grid|ProjectMedia/);
  assert.match(about, /about\.headline|about-copy/);
  assert.match(layout, /MouseField/);
  assert.match(media, /loading="lazy"/);
  assert.match(media, /loading="eager"/);
  assert.match(media, /onError/);
  assert.match(media, /onLoadedData/);
  assert.match(media, /preload="auto"/);
  assert.match(media, /Loading preview/);
  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview|react-loading-skeleton/);
  assert.doesNotMatch(layout, /codex-preview|Starter Project|Your site is taking shape/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton|vinext build|vinext dev|vinext start/);
});
