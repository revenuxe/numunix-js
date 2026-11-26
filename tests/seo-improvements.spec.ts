import { test, expect } from "@playwright/test";
import { REPAIR_PAGES, repairPageHref } from "../src/content/repair-services";
import { repairHubContent } from "../src/content/repair-hub-content";
import { guideRepairLinks, GUIDE_REPAIR_SLUGS } from "../src/content/repair-guide-links";
import { REPAIR_AUDIENCE_PATHS } from "../src/content/repair-audiences";
import { CONTACT } from "../src/content/site";

test("every service has its own scope, city heading, canonical and usable booking", async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.setViewportSize({ width: 320, height: 900 });
  for (const service of REPAIR_PAGES) {
    await page.goto(repairPageHref(service));
    await expect(page.locator("h1")).toHaveAccessibleName(`${service.name} in Bangalore`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.numunix.com${repairPageHref(service)}`,
    );
    await expect(page.locator("#contact-service")).toHaveValue(service.name);
    const content = repairHubContent(service);
    if (content) {
      await expect(page.locator("#assessment article")).toHaveCount(content.faults.length);
      await expect(page.locator("#service-scope h3")).toHaveText(
        content.scope.map((item) => item.title),
      );
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        content.description,
      );
      await page.getByText(content.faqs[0]![0], { exact: true }).click();
      await expect(page.locator("details[open]")).toContainText(content.faqs[0]![1]);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      service.slug,
    ).toBe(true);
    await expect(page.locator('#top a[href^="tel:"]')).toHaveCount(0);
  }
});

test("all five guides link directly to their matching repair services", async ({ page }) => {
  for (const slug of Object.keys(GUIDE_REPAIR_SLUGS)) {
    await page.goto(`/repair-guides/${slug}`);
    const nav = page.getByRole("navigation", { name: "Repair services related to this guide" });
    for (const service of guideRepairLinks(slug)) {
      await expect(
        nav.getByRole("link", { name: `${service.name} in Bangalore`, exact: true }),
      ).toHaveAttribute("href", service.path);
    }
  }
});

test("audience headings and planning are unique, including non-medical limits", async ({
  page,
}) => {
  const headings = new Set<string>();
  const scopes = new Set<string>();
  await page.setViewportSize({ width: 320, height: 900 });
  for (const slug of REPAIR_AUDIENCE_PATHS) {
    await page.goto(`/who-we-serve/${slug}`);
    await expect(page.locator("h1")).toBeVisible();
    const heading = await page.locator("h1").innerText();
    expect(headings.has(heading)).toBe(false);
    headings.add(heading);
    const body = await page.locator("main > section").nth(1).innerText();
    expect(scopes.has(body)).toBe(false);
    scopes.add(body);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      slug,
    ).toBe(true);
    if (slug === "clinics")
      await expect(page.locator("main")).toContainText(
        "Medical and laboratory equipment are outside this scope",
      );
  }
});

test("homepage subjects remain stable with a saved category and business schema matches visible details", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("numunix-repair-category", "appliances"));
  await page.goto("/");
  await expect(page.locator("h1")).toHaveAccessibleName("Electronics & Appliances Repair in Bangalore");
  await expect(page.locator('#contact-service option').filter({ hasText: /Washing Machine/ })).toHaveCount(1);
  await page.goto("/electronics");
  await expect(page.locator("h1")).toHaveAccessibleName("Electronics Repair in Bangalore");
  await expect(page).toHaveURL(/\/electronics$/);
  await page.goto("/appliances");
  await expect(page.locator("h1")).toHaveAccessibleName("Appliance Repairs in Bangalore");
  await page.goto("/contact");
  const organization = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts
        .flatMap((script) => JSON.parse(script.textContent || "{}")["@graph"] || [])
        .find((node) => node["@id"] === "https://www.numunix.com/#organization"),
    );
  expect(organization["@type"]).toContain("LocalBusiness");
  expect(organization.address.streetAddress).toBe(CONTACT.address);
  expect(organization.telephone).toBe(CONTACT.phone);
  expect(organization.aggregateRating).toBeUndefined();
  expect(organization.priceRange).toBeUndefined();
  await expect(page.locator("main")).toContainText(CONTACT.address);
});

test("repair integration events omit personal data and never count a form start as success", async ({
  page,
}) => {
  await page.addInitScript(() => {
    (window as any).repairEvents = [];
    window.addEventListener("numunix:repair-event", (event) =>
      (window as any).repairEvents.push((event as CustomEvent).detail),
    );
    document.addEventListener(
      "click",
      (event) => {
        if ((event.target as Element)?.closest('a[href*="wa.me"]')) event.preventDefault();
      },
      true,
    );
  });
  await page.goto("/appliances/repairs/water-purifier-service/kent");
  await expect(page.getByRole("button", { name: "Submit enquiry" })).toBeEnabled();
  await page.locator("#contact-name").fill("Private customer");
  await page.locator("#contact-phone").fill("9886500000");
  await page.locator('#enquiry a[href*="wa.me"]').click();
  const events = await page.evaluate(() => (window as any).repairEvents);
  expect(events.filter((event: any) => event.name === "enquiry_start")).toHaveLength(1);
  expect(events.some((event: any) => event.name === "whatsapp_click")).toBe(true);
  expect(events.some((event: any) => event.name.endsWith("success"))).toBe(false);
  expect(JSON.stringify(events)).not.toMatch(/Private customer|9886500000|wa\.me|Brand:|booking=/);
  for (const event of events)
    expect(Object.keys(event).sort()).toEqual(
      event.service ? ["category", "name", "page_path", "service"] : ["name", "page_path"],
    );
});

test("repair landing pages have distinct SEO and header destinations", async ({ page, request }) => {
  for (const [path, title] of [
    ["/", "Electronics & Appliance Repair in Bangalore | Numunix"],
    ["/electronics", "Electronics Repair in Bangalore | Numunix"],
    ["/appliances", "Home Appliance Repair in Bangalore | Numunix"],
  ]) {
    const response = await request.get(path!);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(`<title>${title!.replaceAll("&", "&amp;")}</title>`);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
    expect(new URL(canonical![1]!).pathname).toBe(path);
  }
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain("https://www.numunix.com/electronics</loc>");
  await page.goto("/");
  await page.getByRole("button", { name: "Repair category" }).filter({ visible: true }).click();
  await page.getByRole("menuitem", { name: "ELECTRONICS" }).click();
  await expect(page).toHaveURL(/\/electronics$/);
  await page.getByRole("button", { name: "Repair category" }).filter({ visible: true }).click();
  await page.getByRole("menuitem", { name: "APPLIANCES" }).click();
  await expect(page).toHaveURL(/\/appliances$/);
  await page.getByRole("link", { name: "Numunix home" }).first().click();
  await expect(page).toHaveURL(/\/$/);
});

test("combined homepage shows illustrated service pairs on mobile and matching FAQs", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const category of ["electronics", "appliances"]) {
    const grid = page.locator(`[data-service-grid="${category}"]`);
    await expect(grid.locator("[data-service-card]")).toHaveCount(8);
    const first = await grid.locator("[data-service-card]").nth(0).boundingBox();
    const second = await grid.locator("[data-service-card]").nth(1).boundingBox();
    expect(Math.abs(first!.y - second!.y)).toBeLessThan(2);
    expect(second!.x).toBeGreaterThan(first!.x + first!.width);
    await expect(grid.locator("img")).toHaveCount(8);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator("#how-we-work article")).toHaveCount(4);
  await page.locator("#repair-faqs summary").first().click();
  await expect(page.locator("#repair-faqs details").first()).toHaveAttribute("open", "");
  const questions = await page.locator("#repair-faqs summary").allTextContents();
  const schemaQuestions = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts => scripts.flatMap(script => {
    const data = JSON.parse(script.textContent || "{}");
    return (data["@graph"] || []).flatMap((node: any) => (node.mainEntity || []).filter((entity: any) => entity["@type"] === "FAQPage").flatMap((entity: any) => entity.mainEntity.map((question: any) => question.name)));
  }));
  expect(schemaQuestions).toEqual(questions);
  await page.locator("[data-service-grid=electronics]").scrollIntoViewIfNeeded();
  await page.screenshot({ path: "test-results/combined-homepage-mobile.png", fullPage: true });
  await page.setViewportSize({ width: 320, height: 740 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
