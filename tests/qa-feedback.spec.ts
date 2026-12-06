import { test, expect, type Page } from "@playwright/test";

/**
 * Client QA feedback — Paper Crane Wellness.
 *
 * One test per numbered change (G1..G25 in GATES.md), asserted against the
 * production build served at BASE_URL (http://localhost:5174 for client QA).
 * The build is a single file that inlines all routes, so each test navigates
 * to the hash route it needs (#/faq, #/trauma, ...).
 *
 * The live CMS still serves pre-QA content, so every test blocks the CMS API
 * first: fetch failures fall back to the bundled src/data/site.ts copy, which
 * is what these gates verify.
 */

const CMS_HOST = "papercrane-cms.vqh9mnrdbp.workers.dev";

test.beforeEach(async ({ page }) => {
  // Block the CMS so the bundled (post-QA) copy renders instead of the
  // pre-QA content the Worker still serves.
  await page.route(`https://${CMS_HOST}/**`, (route) => route.abort());
});

/** Navigate to a hash route and wait for the app shell to mount. */
async function goto(page: Page, route: string) {
  await page.goto(route === "/" ? "/" : `/#${route}`);
  await expect(page.locator("footer")).toBeAttached();
}

/** The home specialties section (h2 "How can I help?"). */
function specialtiesSection(page: Page) {
  return page
    .locator("section")
    .filter({ has: page.getByRole("heading", { name: "How can I help?" }) });
}

test("change 1: hero paragraph swaps the video-game sentence for the running-in-place copy", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText(/It's like running in place/).first()).toBeVisible();
  await expect(page.getByText(/the same struggle, day after day/).first()).toBeVisible();
  // Rest of the paragraph kept unchanged.
  await expect(page.getByText(/memories that ambush your peace/).first()).toBeVisible();
  await expect(page.getByText(/video game/i)).toHaveCount(0);
});

test("change 2: hero CTA text link reads \"Explore Areas of Interest\"", async ({ page }) => {
  await goto(page, "/");
  const cta = page.locator('a[href="#/specialties"]').filter({ hasText: "Explore Areas of Interest" });
  await expect(cta).toHaveCount(1);
  await expect(cta.first()).toBeVisible();
  await expect(page.getByText("Explore Specialties")).toHaveCount(0);
});

test("change 3: home section heading reads \"Life can be better.\"", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByRole("heading", { level: 2, name: "Life can be better." })).toBeVisible();
  await expect(page.getByText("It doesn't have to be this way.")).toHaveCount(0);
});

test("change 4: welcome paragraph drops \"relax completely\" and \"level-up\"", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText(/a space where you can feel genuinely understood/).first()).toBeVisible();
  await expect(page.getByText(/dynamic, personal journey tailored to your specific needs/).first()).toBeVisible();
  await expect(page.getByText(/relax completely/i)).toHaveCount(0);
  await expect(page.getByText(/level-up/i)).toHaveCount(0);
});

test("change 5: specialties heading reads \"How can I help?\"", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByRole("heading", { level: 2, name: "How can I help?" })).toBeVisible();
  await expect(page.getByText("Three ways I can help.")).toHaveCount(0);
});

test("change 6: specialties subtitle paragraph is removed from home", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText(/Relief from trauma, feeling misunderstood/i)).toHaveCount(0);
  await expect(page.getByText(/through approaches that actually fit your life/i)).toHaveCount(0);
});

test("change 7: home specialties grid drops the Neurodivergent and Individual cards", async ({ page }) => {
  await goto(page, "/");
  const sec = specialtiesSection(page);
  await expect(sec).toHaveCount(1);
  await expect(sec.getByRole("heading", { level: 3, name: "Trauma and PTSD treatment" })).toBeVisible();
  await expect(sec.getByText("Neurodivergent Affirming Therapy")).toHaveCount(0);
  await expect(sec.getByText("Individual Therapy for Adults")).toHaveCount(0);
  // Scope limit: the other specialty pages and their data stay untouched.
  await goto(page, "/neurodivergent");
  await expect(page.getByRole("heading", { level: 1, name: "Neurodivergent Affirming Therapy" })).toBeVisible();
  await goto(page, "/individual");
  await expect(page.getByRole("heading", { level: 1, name: "Individual Therapy for Adults" })).toBeVisible();
});

test("change 8: home modalities list drops Trauma-Informed Yoga", async ({ page }) => {
  await goto(page, "/");
  // Superseded by change 29: home no longer renders the modalities section at all.
  await expect(page.getByRole("heading", { name: /modalities I use/ })).toHaveCount(0);
  await expect(page.locator("#main").getByText("Trauma-Informed Yoga")).toHaveCount(0);
  // Scope limits: yoga stays everywhere else.
  await expect(page.getByText("EMDR, Prolonged Exposure, Trauma-Informed Yoga")).toHaveCount(1); // nav dropdown note
  await goto(page, "/trauma");
  await expect(page.getByRole("heading", { level: 3, name: "Trauma-Informed Yoga" }).first()).toBeVisible(); // techniques list
  await goto(page, "/faq");
  await expect(page.getByRole("button", { name: "What is Trauma-Informed Yoga?" }).first()).toBeVisible(); // FAQ question
});

test("change 9: MeetRebekah drops portrait, heading and intro paragraph; link reads \"About Rebekah\"", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText("Hi! I'm Rebekah")).toHaveCount(0);
  await expect(page.getByText("Harry Potter fan")).toHaveCount(0);
  await expect(page.getByText("Full bio & credentials")).toHaveCount(0);
  await expect(page.locator('img[alt="Rebekah Tozer, LISW-CP"]')).toHaveCount(0);
  // Kept paragraph.
  await expect(page.getByText(/If I'm able to connect well/).first()).toBeVisible();
  // Case-sensitive regex: the WelcomeSection's pre-existing "More about Rebekah"
  // link must not match (hasText strings are case-insensitive).
  const aboutLink = page.locator('a[href="#/about"]').filter({ hasText: /About Rebekah/ });
  await expect(aboutLink).toHaveCount(1);
  await expect(aboutLink.first()).toHaveText("About Rebekah→");
});

test("change 10: home \"As seen on\" press strip is removed", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText("As seen on")).toHaveCount(0);
  await expect(page.getByText("Business Insider")).toHaveCount(0);
  // The About page's press section was removed later (change 52), so the strip
  // is gone site-wide now; G53 asserts that separately.
});

test("change 11: site-wide CTA default title reads \"You don't have to do this alone.\"", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByRole("heading", { level: 2, name: "You don't have to do this alone." })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: /Things don.t have to stay this way forever/ })
  ).toHaveCount(0);
  // Another page using the default CTA.
  await goto(page, "/faq");
  await expect(page.getByRole("heading", { level: 2, name: "You don't have to do this alone." })).toBeVisible();
  // About passes an explicit title (change 53) — the default must not leak there.
  await goto(page, "/about");
  await expect(page.getByRole("heading", { level: 2, name: "Let's chat." })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "You don't have to do this alone." })
  ).toHaveCount(0);
});

test("change 12: footer drops the crane-mark heading blurb and Book button column", async ({ page }) => {
  await goto(page, "/");
  const footer = page.locator("footer");
  await expect(footer.getByText("Things don't have to stay this way forever.")).toHaveCount(0);
  await expect(footer.getByText("Book a free consultation")).toHaveCount(0);
  await expect(footer.getByText(/Specializing in trauma, PTSD, EMDR/)).toHaveCount(0);
  await expect(footer.locator("svg")).toHaveCount(0); // crane mark gone
  // Rebalanced grid: three clean columns (Practice / Services / Reach).
  await expect(footer.locator("div.grid > div")).toHaveCount(3);
  for (const col of ["Practice", "Services", "Reach"]) {
    await expect(footer.locator(`span.eyebrow:text-is("${col}")`)).toHaveCount(1);
  }
});

test("change 13: footer Services column lists Individual Therapy and Clinical Supervision", async ({ page }) => {
  await goto(page, "/");
  const footer = page.locator("footer");
  await expect(footer.getByText("Services", { exact: true }).first()).toBeVisible();
  await expect(footer.getByText("Specialties", { exact: true })).toHaveCount(0);
  const services = footer.locator("div.grid > div").nth(1);
  await expect(services.locator("a")).toHaveCount(2);
  await expect(services.locator('a[href="#/individual"]')).toHaveText("Individual Therapy for Adults");
  await expect(services.locator('a[href="#/contact"]')).toHaveText("Clinical Supervision for Social Workers");
  // The old specialties map is gone from the footer.
  await expect(footer.getByText("Neurodivergent Affirming Therapy")).toHaveCount(0);
  await expect(footer.getByText("Trauma, PTSD, EMDR & Prolonged Exposure")).toHaveCount(0);
});

test("change 14: footer Reach column drops the virtual-therapy line", async ({ page }) => {
  await goto(page, "/");
  const footer = page.locator("footer");
  await expect(footer.getByText("Virtual therapy anywhere in South Carolina")).toHaveCount(0);
  // Email and address items stay (insurance line replaced by phone/fax — see change 17).
  await expect(footer.locator('a[href^="mailto:"]')).toHaveCount(1);
  await expect(footer.getByText("Suite #106").first()).toBeVisible();
});

test("change 15: site email is concierge@papercranewellness.com", async ({ page }) => {
  await goto(page, "/");
  const footerMail = page.locator('footer a[href="mailto:concierge@papercranewellness.com"]');
  await expect(footerMail).toHaveCount(1);
  await expect(footerMail.first()).toHaveText("concierge@papercranewellness.com");
  await expect(page.getByText("rebekah@papercranewellness.com")).toHaveCount(0);
  await goto(page, "/contact");
  await expect(page.locator('a[href="mailto:concierge@papercranewellness.com"]').first()).toBeVisible();
  await expect(page.getByText("rebekah@papercranewellness.com")).toHaveCount(0);
});

test("change 16: office address reads Suite #106 in site data and the FAQ answer", async ({ page }) => {
  await goto(page, "/");
  await expect(
    page.locator("footer").getByText("1007 Johnnie Dodds Blvd, Suite #106, Mount Pleasant, SC 29464").first()
  ).toBeVisible();
  await expect(page.getByText("Suite #129")).toHaveCount(0);
  await goto(page, "/faq");
  await page.getByRole("button", { name: "Where is the office?" }).click();
  await expect(
    page.getByText("1007 Johnnie Dodds Blvd. Suite #106, Mount Pleasant, SC 29464.").first()
  ).toBeVisible();
  await expect(page.getByText("Suite #129")).toHaveCount(0);
});

test("change 17: footer REACH lists phone and fax instead of the insurance line", async ({ page }) => {
  await goto(page, "/");
  const footer = page.locator("footer");
  await expect(footer.getByText("Phone: 843-256-2016")).toBeVisible();
  await expect(footer.getByText("Fax: 843-792-1772")).toBeVisible();
  await expect(footer.getByText("In-network with Cigna")).toHaveCount(0);
  await expect(page.getByText("In-network with Cigna and Aetna.")).toHaveCount(0);
});

test("change 18: trauma specialty title reads \"Trauma and PTSD treatment\"", async ({ page }) => {
  await goto(page, "/");
  await expect(specialtiesSection(page).getByRole("heading", { level: 3, name: "Trauma and PTSD treatment" })).toBeVisible();
  await expect(page.getByText("Trauma, PTSD, EMDR & Prolonged Exposure")).toHaveCount(0);
  await goto(page, "/trauma");
  await expect(page.getByRole("heading", { level: 1, name: "Trauma and PTSD treatment" })).toBeVisible();
  await expect(page.getByText("Trauma, PTSD, EMDR & Prolonged Exposure")).toHaveCount(0);
  await goto(page, "/specialties");
  await expect(
    page.getByRole("heading", { level: 2, name: "Trauma and PTSD treatment" }).first()
  ).toBeVisible();
  await expect(page.getByText("Trauma, PTSD, EMDR & Prolonged Exposure")).toHaveCount(0);
});

test("change 19: trauma specialty short copy lists Cognitive Processing Therapy", async ({ page }) => {
  await goto(page, "/");
  const sec = specialtiesSection(page);
  await expect(sec).toContainText("Cognitive Processing Therapy");
  await expect(sec).not.toContainText("Trauma-Informed Yoga");
  await goto(page, "/trauma");
  await expect(page.locator("header").getByText("Cognitive Processing Therapy").first()).toBeVisible();
  await expect(page.getByText("Trauma-Informed Yoga to help you reclaim")).toHaveCount(0);
});

test("change 20: shared nav label reads \"Areas of Interest\"", async ({ page }) => {
  await goto(page, "/");
  // Desktop header nav.
  const primaryNav = page.locator('nav[aria-label="Primary"]');
  await expect(primaryNav.getByText("Areas of Interest", { exact: true }).first()).toBeVisible();
  await expect(primaryNav.getByText("Specialties", { exact: true })).toHaveCount(0);
  // Footer Practice column shows its own label ("Clinical Focus"); see change 34.
  const footer = page.locator("footer");
  await expect(footer.getByText("Specialties", { exact: true })).toHaveCount(0);
  // Mobile menu dropdown eyebrow.
  await page.setViewportSize({ width: 375, height: 667 });
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator('p.eyebrow:text-is("Areas of Interest")')).toBeVisible();
  await expect(page.getByText("Specialties", { exact: true })).toHaveCount(0);
});

test("change 21: FAQ insurance answer lists all five carriers", async ({ page }) => {
  await goto(page, "/faq");
  await page.getByRole("button", { name: "Do you accept insurance?" }).click();
  await expect(
    page.getByText("Yes. I am in network with Cigna, Aetna, Tricare, BCBS, and UHC.").first()
  ).toBeVisible();
  await expect(page.getByText("I can provide you with a superbill").first()).toBeVisible();
  await expect(page.getByText("Cigna and Aetna")).toHaveCount(0);
});

test("change 22: /faq meta description lists all five carriers", async ({ page }) => {
  await goto(page, "/faq");
  await expect
    .poll(async () => page.getAttribute('meta[name="description"]', "content"))
    .toContain("Cigna, Aetna, Tricare, BCBS, and UHC");
  const desc = await page.getAttribute('meta[name="description"]', "content");
  expect(desc).not.toContain("Cigna & Aetna");
});

test("change 23: Contact booking card insurance lists all five carriers", async ({ page }) => {
  await goto(page, "/contact");
  await expect(page.getByText("Cigna, Aetna, Tricare, BCBS, and UHC in-network").first()).toBeVisible();
  await expect(page.getByText("Cigna & Aetna in-network")).toHaveCount(0);
});

test("change 24: FAQ hero meta lists all five carriers", async ({ page }) => {
  await goto(page, "/faq");
  const hero = page.locator("header");
  await expect(
    hero.getByText("In-network with Cigna, Aetna, Tricare, BCBS, and UHC", { exact: true }).first()
  ).toBeVisible();
  await expect(hero.getByText("Cigna & Aetna")).toHaveCount(0);
});

test("change 25: insurance copy lists all five carriers (contact page)", async ({ page }) => {
  // The About hero meta list was removed in change 40; the carrier sweep is
  // still observable on the Contact page.
  await goto(page, "/contact");
  await expect(
    page.getByText("Cigna, Aetna, Tricare, BCBS, and UHC in-network", { exact: true }).first()
  ).toBeVisible();
  await expect(page.getByText("Cigna & Aetna")).toHaveCount(0);
});

test("change 26: footer email link wraps inside its column at narrow widths", async ({ page }) => {
  // Reproduces the client's annotation viewport (669px), where the three-column
  // footer grid leaves each REACH column ~180px and the unbroken email token
  // used to run past the right edge of the page.
  await page.setViewportSize({ width: 669, height: 877 });
  await goto(page, "/");
  const link = page.locator("footer a[href^='mailto:']");
  await expect(link).toBeVisible();
  const box = await link.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(669);
});

test("change 27: old hero credential line is gone", async ({ page }) => {
  // The credential card was updated to LISW-CP/S in change 27 and removed
  // entirely in change 38; the updated credential now lives on the About
  // page (changes 42/43/47). Regression guard: no credential string on home.
  await goto(page, "/");
  await expect(page.getByText(/LISW-CP|RYT-200/)).toHaveCount(0);
});

test("change 28: help section adds depression/anxiety and life-challenges cards", async ({ page }) => {
  await goto(page, "/");
  const sec = page.locator("section").filter({ has: page.getByRole("heading", { name: "How can I help?" }) });
  await expect(sec.getByRole("heading", { level: 3, name: "Trauma and PTSD treatment" })).toBeVisible();
  await expect(sec.getByRole("heading", { level: 3, name: "Support for depression and anxiety" })).toBeVisible();
  await expect(sec.getByRole("heading", { level: 3, name: "Support through whatever life throws at you" })).toBeVisible();
});

test("change 29: home no longer renders the modalities section", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByRole("heading", { name: /modalities I use/ })).toHaveCount(0);
});

test("change 30: CTA paragraph drops \"no paperwork\"", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText("No pressure — just a conversation about what you’re going through").first()).toBeVisible();
  await expect(page.getByText("no paperwork")).toHaveCount(0);
});

test("change 31: footer carries policy links, good-faith-estimate notice and badges", async ({ page }) => {
  for (const route of ["/", "/about"]) {
    await goto(page, route);
    const footer = page.locator("footer");
    await expect(footer.getByRole("link", { name: "Privacy Policy", exact: true })).toHaveAttribute("href", "https://app.getterms.io/view/bhq6o/privacy/en-us");
    await expect(footer.getByRole("link", { name: "Cookies Policy", exact: true })).toHaveAttribute("href", "https://app.getterms.io/view/bhq6o/cookie/en-us");
    await expect(footer.getByRole("link", { name: "Acceptable Use Policy", exact: true })).toHaveAttribute("href", "https://www.papercranewellness.com");
    await expect(footer.getByRole("link", { name: "No Surprises Act", exact: true })).toHaveAttribute("href", "https://www.papercranewellness.com");
    await expect(footer.getByText("You have the right to receive a Good Faith Estimate of what your services may cost.")).toBeVisible();
    await expect(footer.getByAltText("Safe Space Alliance")).toBeVisible();
    await expect(footer.getByAltText("Verified by Psychology Today")).toBeVisible();
  }
});

test("change 32: footer crisis box is removed", async ({ page }) => {
  await goto(page, "/");
  await expect(page.locator("footer").getByText(/If you are in crisis/)).toHaveCount(0);
});

test("change 33: footer policy block is centered", async ({ page }) => {
  await goto(page, "/");
  const block = page.locator("footer div.mt-10.border-t");
  await expect(block).toHaveCSS("text-align", "center");
  await expect(block.locator("ul").first()).toHaveCSS("justify-content", "center");
});

test("change 34: footer practice link reads \"Clinical Focus\"", async ({ page }) => {
  await goto(page, "/about");
  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: "Clinical Focus", exact: true })).toBeVisible();
  await expect(footer.getByRole("link", { name: "Areas of Interest", exact: true })).toHaveCount(0);
});

test("change 35: home hero shows the therapy-space image, not the portrait", async ({ page }) => {
  await goto(page, "/");
  const hero = page.locator("section").first();
  await expect(hero.getByAltText("The Paper Crane Wellness therapy space in Mount Pleasant, SC")).toBeVisible();
  await expect(page.getByAltText("Rebekah P. Tozer, LISW-CP, founder of Paper Crane Wellness")).toHaveCount(0);
});

test("change 36: hero eyebrow reads \"Counseling in Mount Pleasant, SC\"", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText("Counseling in Mount Pleasant, SC • Virtual across South Carolina")).toBeVisible();
});

test("change 37: therapy-space photo appears once on home (hero only)", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByAltText("The Paper Crane Wellness therapy space in Mount Pleasant, SC")).toHaveCount(1);
});

test("change 38: home hero name-card block is removed", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText("Rebekah P. Tozer", { exact: true })).toHaveCount(0);
  await expect(page.getByText("LISW-CP/S", { exact: true })).toHaveCount(0);
});

test("change 39: welcome paragraph introduces Rebekah as owner and therapist", async ({ page }) => {
  await goto(page, "/");
  await expect(page.getByText(/I'm Rebekah Tozer, the owner and therapist here/).first()).toBeVisible();
});

test("change 40: about hero meta list is removed", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText("In-person in Mount Pleasant")).toHaveCount(0);
  await expect(page.getByText("Virtual across South Carolina")).toHaveCount(0);
  await expect(page.getByText("Cigna, Aetna, Tricare, BCBS, and UHC in-network")).toHaveCount(0);
});

test("change 41: about lede is rewritten around patient care and Game of Thrones", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText(/equally passionate about patient care/)).toBeVisible();
  await expect(page.getByText(/fair share of therapy/)).toHaveCount(0);
});

test("change 42: about h1 credential reads LISW-CP/S", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByRole("heading", { level: 1, name: /Meet Rebekah Tozer, LISW-CP\/S/ })).toBeVisible();
});

test("change 43: about sidebar name reads LISW-CP/S", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText("Rebekah P. Tozer, LISW-CP/S", { exact: true })).toBeVisible();
});

test("change 44: about blockquote is removed", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.locator("blockquote")).toHaveCount(0);
  await expect(page.getByText(/bad therapists/)).toHaveCount(0);
});

test("change 45: about drops the \"Therapy you'll actually look forward to\" heading, keeps its paragraphs", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByRole("heading", { name: "Therapy you'll actually look forward to" })).toHaveCount(0);
  await expect(page.getByText(/My clients don't just walk out feeling heard/)).toBeVisible();
});

test("change 46: about drops the neurodivergent block", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText("Neurodivergent, and it matters")).toHaveCount(0);
  await expect(page.getByText(/figuring out how my own unique mind/)).toHaveCount(0);
});

test("change 47: about qualifications card reads LISW-CP/S", async ({ page }) => {
  await goto(page, "/about");
  const qual = page.locator("section").filter({ hasText: "Qualifications" });
  await expect(qual).toHaveCount(1);
  await expect(qual.getByText("LISW-CP/S", { exact: true })).toHaveCount(1);
});

test("change 48: about drops the EMDR qualifications card", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText("EMDR Humanitarian Assistance Program")).toHaveCount(0);
  await expect(page.getByText("EMDR", { exact: true })).toHaveCount(0);
});

test("change 49: first about endorsement is attributed to Melissa Milanak", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText(/Melissa Milanak/)).toBeVisible();
});

test("change 50: fun-fact row reads \"Game of Thrones House\"", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText("Game of Thrones House", { exact: true })).toBeVisible();
  await expect(page.getByText("Favorite Game of Thrones house?")).toHaveCount(0);
});

test("change 51: fun-fact row for favorite animal is added", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText("Favorite animal?", { exact: true })).toBeVisible();
  await expect(page.getByText("Gorillas, the gentle giants.")).toBeVisible();
});

test("change 52: about drops the \"As seen on\" press section", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText("As seen on")).toHaveCount(0);
  await expect(page.getByText("Business Insider")).toHaveCount(0);
});

test("change 53: about CTA title reads \"Let's chat.\"", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByRole("heading", { level: 2, name: "Let's chat." })).toBeVisible();
  await expect(page.getByText("Step 1: Let's chat.")).toHaveCount(0);
});

test("change 54: about CTA body invites scheduling a free consultation", async ({ page }) => {
  await goto(page, "/about");
  await expect(page.getByText(/Schedule a free consultation to figure out if we're a good fit/)).toBeVisible();
  await expect(page.getByText(/A free 15-minute consultation/)).toHaveCount(0);
});