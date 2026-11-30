import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const { chromium } = await import(pathToFileURL(process.env.TEC200_PLAYWRIGHT));
const origin = "http://127.0.0.1:32801";
const output = process.env.TEC200_OUTPUT;
const layers = {
  back: ["p1-cloud-2", 305, 223],
  rocket: ["p1-rocket", 191, 354],
  front: ["p1-cloud", 421, 307],
  arrow: ["p1-arrow", 57, 72],
};

await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.TEC200_CHROMIUM });
try {
  for (const [width, height] of [[1920, 1080], [1440, 900], [768, 1024], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 1200 });
    try {
      const unexpected = [];
      const artworkRequests = new Set();
      await page.route("**/*", (route) => {
        const url = new URL(route.request().url());
        if (url.origin === origin && url.pathname.startsWith("/images/partners/")) {
          artworkRequests.add(url.pathname);
        }
        if (url.origin === origin && !url.pathname.startsWith("/api/")) return route.continue();
        unexpected.push(url.origin + url.pathname);
        return route.abort();
      });
      await page.goto(origin, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const heading = page.getByRole("heading", { name: "We believe in the power of collaboration" });
      const scene = page.locator("[data-partners-scene]");
      const pin = async (locator, y) => {
        await locator.evaluate((element, offset) => {
          scrollTo({ top: scrollY + element.getBoundingClientRect().top - offset, behavior: "instant" });
        }, y);
        await page.waitForTimeout(140);
      };
      const still = (name) => page.screenshot({ path: join(output, `${name}-${width}.jpg`), quality: 84 });
      const position = width >= 1200 ? [heading, 150] : [scene, height * .43];
      await scene.locator("img").evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
      assert.deepEqual(
        [...artworkRequests].sort(),
        Object.values(layers).map(([name]) => `/images/partners/${name}.webp`).sort(),
      );
      for (const [layer, [, width, height]] of Object.entries(layers)) {
        const intrinsic = await scene.locator(`[data-partners-layer="${layer}"]`).evaluate(
          (image) => [image.naturalWidth, image.naturalHeight],
        );
        assert.deepEqual(intrinsic, [width, height]);
      }
      assert.equal(await scene.getByText("Boost Your", { exact: true }).count(), 1);
      assert.equal(await scene.getByText("Business", { exact: true }).count(), 1);
      assert.equal(await scene.locator("a, button, [tabindex]").count(), 0);
      await pin(...position);
      await page.waitForTimeout(2100);
      await still("after");

      const measure = () => scene.evaluate((stage) => {
        const layers = Object.fromEntries([...stage.querySelectorAll("img")].map((image) => {
          const rect = image.getBoundingClientRect();
          const caption = stage.querySelector("[data-partners-caption]").getBoundingClientRect();
          return [image.dataset.partnersLayer, {
            intrinsic: [image.naturalWidth, image.naturalHeight],
            transform: getComputedStyle(image).transform,
            bounds: [rect.x, rect.y, rect.width, rect.height].map(Math.round),
            captionFits: caption.left >= 0 && caption.right <= innerWidth,
          }];
        }));
        return {
          layers,
          stageTop: Math.round(stage.getBoundingClientRect().top),
          width: document.documentElement.scrollWidth,
        };
      });

      const samples = {};
      for (const [state, top] of [["entry", .9], ["mid", .4], ["settled", -.1], ["reverse", .4]]) {
        await pin(scene, Math.floor(height * top) - Number(state === "settled"));
        samples[state] = await measure();
        if (state === "mid" || (state === "settled" && width >= 1200)) await still(state);
      }
      await page.emulateMedia({ reducedMotion: "reduce" });
      await pin(scene, Math.round(height * .4));
      samples.reduced = await measure();
      await still("reduced");
      assert.notEqual(samples.entry.layers.rocket.transform, samples.mid.layers.rocket.transform);
      assert.notEqual(samples.mid.layers.rocket.transform, samples.settled.layers.rocket.transform);
      for (const layer of Object.keys(layers)) {
        assert.equal(samples.reverse.layers[layer].transform, samples.mid.layers[layer].transform);
        assert.equal(samples.reduced.layers[layer].transform, samples.settled.layers[layer].transform);
      }
      for (const sample of Object.values(samples)) {
        assert.equal(sample.width, width);
        assert.ok(sample.layers.arrow.captionFits);
      }
      if (width < 1200) {
        assert.ok(samples.reduced.layers.rocket.bounds[1] >= samples.reduced.stageTop);
      }
      await page.keyboard.press("Tab");
      assert.equal(await scene.evaluate((stage) => stage.contains(document.activeElement)), false);
      if (width < 1200) {
        await pin(scene, Math.round(height * .4));
        const box = await scene.boundingBox();
        await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
        assert.deepEqual((await measure()).layers, samples.reduced.layers);
      }
      assert.deepEqual(unexpected, []);
      console.log(JSON.stringify({ width, height, samples }));
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
