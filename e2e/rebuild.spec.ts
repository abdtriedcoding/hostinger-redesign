import { expect, test } from "@playwright/test";

test("renders with zero console errors, one h1, and no dead links or broken images", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("requestfailed", (req) => errors.push(`requestfailed ${req.url()}`));

  await page.goto("/");
  await expect(page).toHaveTitle(/Hostinger redesign/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Put your name on the map.");

  const audit = await page.evaluate(() => ({
    deadLinks: [...document.querySelectorAll("a")].filter((a) => !a.getAttribute("href")).length,
    brokenImages: [...document.images].filter((img) => img.complete && img.naturalWidth === 0).length,
    videos: document.querySelectorAll("video").length,
  }));
  expect(audit.deadLinks).toBe(0);
  expect(audit.brokenImages).toBe(0);
  expect(audit.videos).toBe(0); // dead autoplay videos replaced by stat cards
  expect(errors).toEqual([]);
});

test("pricing toggle switches prices and persists across reload", async ({ page }) => {
  await page.goto("/#pricing");
  await expect(page.getByTestId("price-personal")).toHaveText("149");
  await expect(page.getByTestId("price-business")).toHaveText("249");

  const toggle = page.getByRole("switch", { name: /bill yearly/i });
  await expect(toggle).toHaveAttribute("aria-checked", "true");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-checked", "false");
  await expect(page.getByTestId("price-personal")).toHaveText("279");

  await page.reload();
  await expect(page.getByTestId("price-personal")).toHaveText("279");
  await expect(page.getByRole("switch")).toHaveAttribute("aria-checked", "false");
});

test("domain search returns labelled demo results and remembers recent searches", async ({ page }) => {
  await page.goto("/#domain");
  await page.getByRole("textbox", { name: /domain name you want/i }).fill("mybakery");
  await page.getByRole("button", { name: /search now/i }).click();
  await expect(page.getByText("mybakery.com")).toBeVisible();
  await expect(page.getByText(/demo-seed/)).toBeVisible();
  await expect(page.getByText(/not a live registrar/i)).toBeVisible();
  await expect(page.getByTestId("plot-pin-label")).toContainText(/mybakery/);

  await page.reload();
  await page.goto("/#domain");
  await expect(page.getByRole("button", { name: "mybakery" })).toBeVisible();
});

test("domain search shows an error state for invalid names", async ({ page }) => {
  await page.goto("/#domain");
  await page.getByRole("textbox", { name: /domain name you want/i }).fill("x");
  await page.getByRole("button", { name: /search now/i }).click();
  await expect(page.locator("#domain-error")).toContainText(/at least 2 characters/i);
});

test("checkout dialog validates email, succeeds, and closes with Escape", async ({ page }) => {
  await page.goto("/#pricing");
  await page.getByRole("button", { name: /start 14-day/i }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByLabel(/email/i).fill("not-an-email");
  await dialog.getByRole("button", { name: /free trial/i }).click();
  await expect(dialog.getByRole("alert")).toContainText(/valid email/i);

  await dialog.getByLabel(/email/i).fill("owner@example.com");
  await dialog.getByRole("button", { name: /free trial/i }).click();
  await expect(dialog.getByText(/DEMO-/)).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("legacy misspelled URLs redirect to modern anchors", async ({ page }) => {
  await page.goto("/guranty");
  await expect(page).toHaveURL(/#guarantee$/);
  await expect(page.getByRole("heading", { name: /money-back guarantee/i })).toBeVisible();

  await page.goto("/Vedio3");
  await expect(page).toHaveURL(/#features$/);

  await page.goto("/buissnes");
  await expect(page).toHaveURL(/#pricing$/);
  await expect(page.getByTestId("price-business")).toBeVisible();
});

test("API routes validate input and keep legacy /api/hello shape", async ({ request }) => {
  const bad = await request.get("/api/domain");
  expect(bad.status()).toBe(400);

  const good = await request.get("/api/domain?q=teamwork");
  expect(good.status()).toBe(200);
  const body = (await good.json()) as { source: string; results: Array<{ domain: string; available: boolean }> };
  expect(body.source).toBe("demo-seed");
  expect(body.results.length).toBe(6);
  expect(body.results[0].domain).toBe("teamwork.com");

  const plans = await request.get("/api/plans");
  expect(plans.status()).toBe(200);
  const plansBody = (await plans.json()) as { plans: Array<{ name: string }> };
  expect(plansBody.plans.map((p) => p.name)).toEqual(["Personal", "Business"]);

  const hello = await request.get("/api/hello");
  expect(hello.status()).toBe(200);
  expect(((await hello.json()) as { name: string }).name).toBe("John Doe");
});

test("testimonials carousel and FAQ accordion are interactive", async ({ page }) => {
  await page.goto("/");
  const counter = page.getByLabel(/testimonial 1 of 3/i);
  await expect(counter).toBeVisible();
  await page.getByRole("button", { name: /next testimonial/i }).click();
  await expect(page.getByLabel(/testimonial 2 of 3/i)).toBeVisible();
  await page.getByRole("button", { name: /previous testimonial/i }).click();
  await expect(page.getByLabel(/testimonial 1 of 3/i)).toBeVisible();

  const faqButton = page.getByRole("button", { name: /pricing choice stick/i });
  await faqButton.scrollIntoViewIfNeeded();
  await faqButton.click();
  await expect(faqButton).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText(/persist in localStorage/i)).toBeVisible();
});

test("mobile menu opens and closes with aria-expanded", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "menu button only exists on mobile viewport");
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: /open menu/i });
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await menuButton.click();
  await expect(page.getByRole("button", { name: /close menu/i })).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("link", { name: "Hosting", exact: true })).toBeVisible();
  await page.getByRole("button", { name: /close menu/i }).click();
  await expect(page.getByRole("button", { name: /open menu/i })).toHaveAttribute("aria-expanded", "false");
});


