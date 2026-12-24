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

// Both broke unnoticed on 21 Dec 2026, when a layout change made their travel distance 0
test('Who we are: chips fall the full height', async ({ page }) => {
  await page.goto('/who-we-are/');
  const { reached, height } = await travel(page, '.card-chip', 'fall');
  expect(reached).toBeGreaterThan(height * 0.95);
});

test('Mobile protection: the scan line sweeps the full height', async ({ page }) => {
  await page.goto('/mobile-protection/');
  const { reached, height } = await travel(page, '.intercept', 'intercept');
  expect(reached).toBeGreaterThan(height * 0.95);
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
  await page.goto('/');
  // retried: the intro covers Home for the first few seconds
  await expect(async () => {
    await page.locator('#wc-website').fill('www.example.com', { timeout: 1000 });
    await page.locator('.check-form button').click({ timeout: 1000 });
    await expect(page).toHaveURL(/\/contact\/\?/, { timeout: 3000 });
  }).toPass({ timeout: 25_000 });
  await expect(page.locator('#cf-service')).toHaveValue('website-security-check');
  await expect(page.locator('#cf-website')).toHaveValue('www.example.com');
  await page.locator('#cf-service').selectOption('bronze');
  await expect(page.locator('#cf-website')).toHaveValue('www.example.com'); // still there, now optional
  await expect(page.locator('#cf-website')).not.toHaveAttribute('required');
});
