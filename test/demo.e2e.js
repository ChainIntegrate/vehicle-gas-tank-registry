"use strict";
// The demo in a real browser: installer, dealer and owner, on phone and desktop sizes, in both languages.
// Not part of `npm test`: it needs Playwright with Chromium, which this repository does not install.
//   npm run test:demo
const test = require("node:test"), assert = require("node:assert"), path = require("node:path"), { pathToFileURL } = require("node:url");
const URL_ = pathToFileURL(path.join(__dirname, "..", "demo", "index.html")).href;
const SIZES = [["small phone, Italian", 320, 640, "it-IT"], ["phone, Italian", 390, 844, "it-IT"], ["desktop, English", 1000, 800, "en-GB"]];
let browser;
test.before(async () => { browser = await require("playwright").chromium.launch(); });
test.after(async () => { if (browser) await browser.close(); });

async function open(width, height, locale) {
  const context = await browser.newContext({ viewport: { width, height }, locale });
  const page = await context.newPage(), errors = [];
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(URL_);
  const click = (s) => page.locator(s).first().click();
  return {
    page, click, count: (s) => page.locator(s).count(), text: (s) => page.locator(s).first().innerText(),
    submit: () => click("button[type=submit]"),
    fill: async (v) => { for (const [k, x] of Object.entries(v)) await page.fill(`[name=${k}]`, x); },
    // On every page: nothing wider than the screen, no hole in the text.
    look: async (where) => {
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${where}: wider than the screen`);
      assert.doesNotMatch(await page.locator("#app").innerText(), /undefined|null|NaN|[{}]/, where);
    },
    end: async () => { assert.deepEqual(errors, []); await context.close(); },
  };
}

for (const [name, w, h, locale] of SIZES) {
  test(`installer, ${name}`, async () => {
    const d = await open(w, h, locale);
    await d.look("list");
    assert.equal(await d.count(".item"), 4);
    await d.page.fill("#q", "10003"); assert.equal(await d.count(".item"), 1); await d.page.fill("#q", "");
    await d.click(".item"); await d.look("detail");
    await d.click("[data-act=replace]"); await d.submit();
    assert.equal(await d.count(".err:not(:empty)"), 4, "the empty fields are named");
    assert.equal(await d.page.evaluate(() => document.activeElement.name), "maker", "the first is focused");
    await d.fill({ maker: "<b>X</b>", approval: "E99 67R-01 00001", serial: "DEMO-10001", capacity: "45" });
    await d.submit();
    assert.ok(await d.page.locator("[data-act=sign]").isDisabled(), "a tank on another car is refused");
    await d.click("[data-act=edit]"); await d.fill({ approval: "E99 67R-01 00002", serial: "demo 10002" }); await d.submit();
    assert.ok(await d.page.locator("[data-act=sign]").isDisabled(), "the tank already fitted is no replacement");
    await d.click("[data-act=edit]"); await d.fill({ serial: "DEMO-NEW" }); await d.submit(); await d.look("review");
    await d.click("[data-act=sign]"); await d.look("saved");
    assert.equal(await d.count(".details b"), 0, "typed text is never read as HTML");
    await d.click("[data-v=owner]"); await d.look("owner");
    assert.equal(await d.count(".story li"), 2);
    await d.end();
  });

  test(`new system waiting for its inspection, ${name}`, async () => {
    const d = await open(w, h, locale);
    await d.click("[data-act=new]"); await d.page.check("[value=new]"); await d.click("[data-act=fill]");
    await d.page.check("[value=waiting]"); await d.submit(); await d.click("[data-act=sign]"); await d.look("waiting");
    await d.fill({ inspection: "2026-12-01" }); await d.click("[data-act=lang]");
    assert.equal(await d.page.inputValue("[name=inspection]"), "2026-12-01", "the language keeps what was typed");
    await d.submit(); assert.match(await d.text(".big"), /1 (December|dicembre) 2036/);
    await d.end();
  });

  test(`dealer, ${name}`, async () => {
    const d = await open(w, h, locale);
    await d.click("[data-v=dealer]"); await d.look("list");
    assert.equal(await d.count(".item"), 3);
    await d.click(".item"); assert.equal(await d.count("[data-act=replace]"), 0, "no replacement at this level");
    await d.click("[data-act=list]"); await d.page.locator(".item", { hasText: "Epsilon" }).click(); await d.submit();
    assert.equal(await d.count(".err:not(:empty)"), 2, "date and plate are asked for");
    await d.fill({ registration: "2026-01-15", plate: "DEMO-05" }); await d.submit();
    assert.match(await d.text(".big"), /15 (January|gennaio) 2036/); await d.look("dated");
    await d.click("[data-act=list]"); await d.click("[data-act=new]");
    assert.equal(await d.count("[name=op]"), 0, "only a tank found");
    await d.click("[data-act=fill]"); await d.page.check("[value=unknown]"); await d.submit(); await d.look("unknown");
    await d.end();
  });

  test(`two businesses, two dates, ${name}`, async () => {
    const d = await open(w, h, locale);
    await d.click("[data-v=dealer]"); await d.click("[data-act=new]"); await d.click("[data-act=fill]");
    await d.fill({ approval: "E99 67R-01 00001", serial: "DEMO-10001", registration: "2016-06-01" });
    await d.submit(); await d.click("[data-act=sign]"); await d.click("[data-v=owner]");
    await d.page.selectOption("#pick", "ZZZDEMA0000000001"); await d.look("owner");
    assert.match(await d.text(".big"), /1 (June|giugno) 2026/, "the nearest is shown");
    assert.equal(await d.count(".msg.soon"), 1, "with a notice");
    for (const v of await d.page.locator("#pick option").evaluateAll((o) => o.map((x) => x.value))) {
      await d.page.selectOption("#pick", v); await d.look("owner of " + v);
    }
    await d.end();
  });
}
