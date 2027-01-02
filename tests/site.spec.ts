import { expect, test } from "@playwright/test";
import { pages, url } from "../src/navigation";
import { unzipSync } from "fflate";

test("all navigation targets lead to static content", async ({ page }) => {
  const targets = new Set<string>();
  const anchors = new Set<string>();
  for (const { id } of pages) {
    const path = url(id);
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator("#menu [aria-current]")).toHaveAttribute(
      "href",
      path,
    );
    await expect(page.locator("h1")).toHaveCount(1);
    anchors.add(path);
    const ids = await page
      .locator("[id]")
      .evaluateAll((nodes) => nodes.map((node) => node.id));
    for (const id of ids) anchors.add(path + "#" + id);
    const links = await page
      .locator("a:not([download])")
      .evaluateAll((nodes) =>
        nodes
          .filter(
            (node): node is HTMLAnchorElement =>
              node instanceof HTMLAnchorElement &&
              node.origin === location.origin,
          )
          .map((node) => node.pathname + node.hash),
      );
    for (const href of links) targets.add(href);
    await expect(page.locator(".toc a")).toHaveCount(
      await page.locator("article h2").count(),
    );
  }
  expect([...targets].filter((target) => !anchors.has(target))).toEqual([]);
});

test("the brand kit contains the downloadable files and no guide exports", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator(".tabs a")).toHaveText([
    "Guide",
    "Protocol",
    "Project",
  ]);
  await page.locator("#menu").getByText("Brand").click();
  await expect(page).toHaveURL(/\/brand\/$/);
  await expect(page.locator(".tabs [aria-current]")).toHaveText("Project");
  const archive = await request.get("/soundskip-brand.zip");
  expect(archive.ok()).toBeTruthy();
  const files = unzipSync(await archive.body());
  expect(Object.keys(files)).toContain("soundskip-brand/BRAND.md");
  expect(Object.keys(files)).toContain("soundskip-brand/art/social.png");
  for (const [url, asset] of [
    ["/soundskip.svg", "logos/soundskip.svg"],
    ["/favicon.svg", "icons/favicon.svg"],
  ]) {
    const response = await request.get(url);
    expect(response.ok(), url).toBeTruthy();
    expect(await response.body()).toEqual(Buffer.from(files[`soundskip-brand/${asset}`]));
  }
  expect(
    Object.keys(files)
      .filter((path) => path.includes("/art/github/"))
      .sort(),
  ).toEqual([
    "soundskip-brand/art/github/protocol.png",
    "soundskip-brand/art/github/sdk.png",
    "soundskip-brand/art/github/server.png",
  ]);
  expect(
    Object.keys(files).some((path) =>
      /brand-guide|logo-spacing|wave-samples/.test(path),
    ),
  ).toBe(false);

  const downloads = await page
    .locator("a[download]")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")!));
  expect(downloads).toContain("/soundskip-brand.zip");
  expect(downloads).toContain("/brand-assets/art/social.png");
  expect(downloads).toContain("/brand-assets/art/works-with-soundskip.svg");
  for (const path of downloads.filter((path) =>
    path.startsWith("/brand-assets/"),
  )) {
    const response = await request.get(path);
    expect(response.ok(), path).toBeTruthy();
    const item = files[path.replace("/brand-assets/", "soundskip-brand/")];
    expect(Buffer.from(item).equals(await response.body()), path).toBeTruthy();
  }
});

test("brand colors copy their hex values on mobile", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/brand/");
  await expect(page.locator("[data-hex]")).toHaveCount(6);
  await page.getByRole("button", { name: /Copy sand/ }).click();
  await expect(page.getByRole("status")).toHaveText("Copied #D2BB99");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "#D2BB99",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test("new readers follow v1 and older bookmarks still lead to v0", async ({
  page,
}) => {
  await page.goto("/");
  const v1 = page.locator("details").filter({ hasText: "Experimental" });
  const v0 = page.locator("details").filter({ hasText: "Legacy" });
  await expect(v1.getByText("Overview")).toBeVisible();
  await expect(v0.getByText("Overview")).not.toBeVisible();
  await page.keyboard.press("/");
  await page.getByRole("searchbox").fill("v1 matching");
  await expect(page.locator("#results a").first()).toHaveAttribute(
    "href",
    "/protocol/v1/matching/",
  );
  await page.keyboard.press("Escape");
  await page.locator(".tabs").getByText("Protocol").click();
  await expect(page).toHaveURL(/\/protocol\/v1\/overview\/$/);
  await page.locator("footer .forward").click();
  await expect(page.locator("pre")).toContainText("GET /v1/episodes/");
  await page.locator("footer .forward").click();
  await expect(page.locator("footer .forward")).toHaveAttribute(
    "href",
    "/privacy/",
  );
  await page.goto("/protocol/v0/request-segments/");
  await expect(v0.getByText("Request segments")).toBeVisible();
  await expect(page.locator("pre")).toContainText("GET /v0/episodes/");
  await page.locator("article").getByText("Soundskip v1").click();
  await expect(page).toHaveURL(/\/protocol\/v1\/overview\/$/);
});

test("keyboard search opens the matching section", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await page.getByRole("searchbox").fill("For app developers");
  await expect(page.locator("#results a").first()).toHaveAttribute(
    "href",
    "/apps/#for-app-developers",
  );
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/apps\/#for-app-developers$/);
  await expect(page.locator("#for-app-developers")).toBeInViewport();
  await page.goBack();
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("Pagefind ranks current docs first and keeps legacy sections searchable", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("/");
  const query = page.getByRole("searchbox");
  const links = page.locator("#results a");
  await expect(links).toHaveCount(pages.length);
  await query.fill("episode key");
  await expect(links.first()).toHaveAttribute(
    "href",
    "/protocol/v1/request-segments/#episode-key",
  );
  await expect(links.first()).toContainText("v1 · Request segments");
  await expect(
    page.locator(
      '#results a[href="/protocol/v0/request-segments/#episode-key"]',
    ),
  ).toHaveCount(1);
  await expect(links.first().locator("mark").first()).toBeVisible();
  await expect(links.first().locator(".excerpt")).toContainText(
    "Derive the key",
  );
  await query.fill("v0 matching");
  await expect(links.first()).toHaveAttribute("href", "/protocol/v0/matching/");
  await query.fill("MP3 matching");
  await expect(links.first()).toHaveAttribute("href", "/protocol/v1/matching/");
  await query.fill("rust example");
  await expect(links.first()).toHaveAttribute(
    "href",
    "/apps/#for-app-developers",
  );
  await query.fill("privacy");
  await expect(links.first()).toHaveAttribute("href", "/privacy/");
  await query.fill("marker");
  await expect(
    links.filter({ hasText: "Looking up a marker" }),
  ).toHaveAttribute("href", "/privacy/#looking-up-a-marker");
  await expect(links.filter({ hasText: "Sharing a marker" })).toHaveAttribute(
    "href",
    "/privacy/#sharing-a-marker",
  );
  await query.fill("zzzzzzzzzzzz");
  await expect(page.locator("#results")).toHaveText("No matching pages.");
  await query.clear();
  await expect(links).toHaveCount(pages.length);
});

test("search debounces input, keeps the old list and clears without closing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/pagefind/")) requests.push(request.url());
  });
  await page.clock.install({ time: new Date("2026-01-01T10:00:00Z") });
  await page.goto("/");
  await page.clock.pauseAt(new Date("2026-01-01T10:01:00Z"));
  await page.keyboard.press("/");
  const query = page.getByRole("searchbox");
  const clear = page.getByRole("button", { name: "Clear search" });
  const results = page.locator("#results");
  const links = results.locator("a");
  await expect(clear).toBeHidden();
  await query.fill("rust");
  await page.clock.fastForward(150);
  await query.fill("rust example");
  await page.clock.fastForward(150);
  await expect(results).toHaveAttribute("inert", "");
  await expect(links).toHaveCount(pages.length);
  expect(requests).toHaveLength(0);
  await page.clock.resume();
  await expect(links.first().locator("mark")).toContainText([
    /Rust/i,
    /example/i,
  ]);
  await query.fill("privacy");
  await expect(results).toHaveAttribute("inert", "");
  await expect(links.first()).toHaveAttribute(
    "href",
    "/apps/#for-app-developers",
  );
  await clear.click();
  await expect(query).toBeFocused();
  await expect(query).toHaveValue("");
  await expect(clear).toBeHidden();
  await expect(results).not.toHaveAttribute("inert", "");
  await expect(links).toHaveCount(pages.length);
});

test("Enter during a pending search follows the new result", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("/");
  const query = page.getByRole("searchbox");
  await query.fill("episode key");
  await expect(page.locator("#results mark").first()).toBeVisible();
  await query.fill("privacy");
  await query.press("Enter");
  await expect(page).toHaveURL(/\/privacy\/$/);
});

test("mobile navigation and ad length comparison", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("#menu").getByText("Compare approaches").click();
  await page.getByRole("button", { name: "Longer" }).click();
  await expect(page.locator("figcaption span:visible")).toHaveText(
    /still playing/,
  );
  await page.getByRole("button", { name: "Shorter" }).click();
  await expect(page.locator("figcaption span:visible")).toHaveText(
    /already resumed/,
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("Shelf guide preserves readable layouts and shared audio time scales", async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 824 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toHaveCSS("font-family", /DM Sans/);
    await expect(page.locator("h1")).toHaveCSS("font-weight", "700");
    await expect(page.locator("html")).toHaveCSS("background-color", "rgb(9, 10, 10)");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const waves = page.locator(".episode svg");
    await expect(waves).toHaveCount(2);
    await expect(waves.first()).toHaveAccessibleName(/60-second ad break ending at 11:00/);
    await expect(waves.last()).toHaveAccessibleName(/30-second ad break ending at 10:30/);
    const shapes = await waves.evaluateAll((nodes) => nodes.map((node) => {
      const rect = node.querySelector("rect")!;
      const start = Number(rect.getAttribute("x"));
      const duration = Number(rect.getAttribute("width"));
      const voice = Array.from(node.querySelectorAll<SVGPathElement>('g:first-of-type path'));
      return {
        start,
        duration,
        before: voice.filter(path => path.getBBox().x < start).map(path => path.getBBox().height),
        after: voice.filter(path => path.getBBox().x >= start + duration).map(path => path.getBBox().height),
      };
    }));
    expect(shapes[0].start).toBe(shapes[1].start);
    expect(shapes[0].duration).toBeCloseTo(shapes[1].duration * 2);
    expect(shapes[0].before).toEqual(shapes[1].before);
    expect(shapes[0].after).toEqual(shapes[1].after.slice(0, shapes[0].after.length));
    if (width === 320 || width === 1440) {
      for (const { id } of pages) {
        await page.goto(url(id));
        expect(await page.evaluate(() => document.documentElement.scrollWidth), id).toBe(width);
      }
    }
  }
});

test("guide navigation and diagrams work without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await page.locator("#menu").getByText("How it works").click();
  await expect(page.locator("figure svg")).toBeVisible();
  await page.locator(".toc").getByText("Find the break in your copy").click();
  await expect(page).toHaveURL(/#find-the-break-in-your-copy$/);
  await expect(
    page.getByRole("heading", { name: "Find the break in your copy" }),
  ).toBeVisible();
  await page.close();
});
