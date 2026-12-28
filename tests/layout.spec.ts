import { expect, test, type Page } from '@playwright/test';

/** Jump an element's looping animation to its very end: how far down the chip field does it get, and how tall is the field? */
async function travel(page: Page, selector: string, name: string) {
  return page.locator(selector).first().evaluate((el, animation) => {
    const run = el.getAnimations().find((a) => (a as CSSAnimation).animationName === animation)!;
    const { delay, duration } = run.effect!.getTiming();
    run.pause();
    run.currentTime = delay! + Number(duration) * 0.999;
    const field = el.closest('.drift')!.getBoundingClientRect();
    return { reached: el.getBoundingClientRect().top - field.top, height: field.height };
  }, name);
}

// Broke unnoticed on 21 Dec 2026, when a layout change made the travel distance 0
test('Who we are: chips fall the full height', async ({ page }) => {
  await page.goto('/who-we-are/');
  const { reached, height } = await travel(page, '.card-chip', 'fall');
  expect(reached).toBeGreaterThan(height * 0.95);
});

/** the columns (or rows) that stand still, and how many chips do */
const held = (page: Page) =>
  page.locator('.drift > button').evaluateAll((els) => {
    const still = els.filter((el) => getComputedStyle(el).animationPlayState === 'paused') as HTMLElement[];
    return { lines: new Set(still.map((el) => `${el.offsetLeft},${el.offsetTop}`)).size, chips: still.length };
  });

// A chip that paused alone fell behind for good, and the next one ran over it (28 Dec 2026)
test('Drifting chips: the chip in use holds its whole column, and only that', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 }); // 5 columns of 2
  await page.goto('/who-we-are/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  await page.locator('.drift > button').nth(3).focus();
  expect(await held(page)).toEqual({ lines: 1, chips: 2 });
});

test('Who we are: closing a profile with Esc lets the chips move again', async ({ page }) => {
  await page.goto('/who-we-are/', { waitUntil: 'networkidle' });
  const chip = page.locator('.drift > button').nth(3);
  await chip.focus();
  await chip.dispatchEvent('click', { detail: 1 }); // as a mouse click; the chip is moving, so not a real one
  await expect(page.locator('dialog[open]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  expect(await held(page)).toEqual({ lines: 0, chips: 0 });
});

test('Mobile protection: a focused chip does not stop any chip arriving', async ({ page }) => {
  await page.goto('/mobile-protection/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  await page.locator('.drift > button').first().focus();
  expect(await held(page)).toEqual({ lines: 0, chips: 0 });
});

test('Home: chips hidden on phones stay in step when the screen widens', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/#main', { waitUntil: 'networkidle' }); // a link to a section skips the intro
  await page.waitForTimeout(1000);
  await page.setViewportSize({ width: 1000, height: 800 });
  const starts = await page
    .locator('.drift > button')
    .evaluateAll((els) => [...new Set(els.map((el) => Math.round(Number(el.getAnimations()[0].startTime))))]);
  expect(starts).toHaveLength(1);
});

for (const width of [320, 360, 390]) {
  test(`header fits a ${width}px phone`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto('/contact/');
    const box = (await page.locator('.nav__toggle').boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  });
}

test('Run the report opens the Contact form with the check and the address filled in', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); // skips the intro
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('#wc-website').fill('www.example.com');
  await page.locator('.check-form button').click();
  await expect(page).toHaveURL(/\/contact\/\?/);
  await expect(page.locator('#cf-service')).toHaveValue('website-security-check');
  await expect(page.locator('#cf-website')).toHaveValue('www.example.com');
  await page.locator('#cf-service').selectOption('bronze');
  await expect(page.locator('#cf-website')).toHaveValue('www.example.com'); // still there, now optional
  await expect(page.locator('#cf-website')).not.toHaveAttribute('required');
});
