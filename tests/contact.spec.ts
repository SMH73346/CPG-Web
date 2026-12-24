import { expect, test } from '@playwright/test';
import worker, { type Env } from '../worker/index';

const good = {
  name: 'Jane Smith',
  email: 'jane@example.com',
  service: 'website-security-check',
  website: 'www.example.com',
  consent: 'on',
  elapsed: 9000,
};

/** Post to the real server code, with a pretend mailbox */
async function post(body: unknown, { origin = 'https://cpg.test', allowed = true, broken = [] as string[] } = {}) {
  const sent: { to: string; replyTo: string; subject: string; text: string }[] = [];
  const env: Env = {
    ASSETS: { fetch: async () => new Response('page') },
    LIMIT: { limit: async () => ({ success: allowed }) },
    EMAIL: {
      send: async (m) => {
        if (broken.includes(m.to)) throw new Error('not verified');
        sent.push(m);
      },
    },
    CONTACT_TO: 'sales@cpg.test, me@cpg.test',
    CONTACT_FROM: 'web@cpg.test',
  };
  const request = new Request('https://cpg.test/api/contact', { method: 'POST', headers: { origin }, body: JSON.stringify(body) });
  return { status: (await worker.fetch(request, env)).status, sent };
}

test('server: emails a good enquiry to both addresses, replies go to the visitor', async () => {
  const { status, sent } = await post({ ...good, name: 'Jane\r\nBcc: x@y.com' });
  expect(status).toBe(200);
  expect(sent.map((m) => m.to)).toEqual(['sales@cpg.test', 'me@cpg.test']);
  expect(sent[0].replyTo).toBe('jane@example.com');
  expect(sent[0].subject).toBe('Website enquiry: Website Security Check (Jane Bcc: x@y.com)');
  expect(sent[0].text).toContain('Website: www.example.com');
});

test('server: says sent only if CPG got it, whatever happens to the extra address', async () => {
  expect((await post(good, { broken: ['me@cpg.test'] })).status).toBe(200);
  expect((await post(good, { broken: ['sales@cpg.test'] })).status).toBe(502);
});

test('server: the website is optional for other services', async () => {
  expect((await post({ ...good, service: 'bronze', message: 'Hi', website: '' })).sent).toHaveLength(2);
});

test('server: accepts the ways people type a website address', async () => {
  for (const website of ['example.com', 'Https://www.example.com', 'HTTP://example.co.uk/shop?a=1', 'example.com:8080']) {
    expect((await post({ ...good, website })).status, website).toBe(200);
  }
});

test('server: spam and bad answers send nothing', async () => {
  const cases: [number, unknown, Parameters<typeof post>[1]?][] = [
    [200, { ...good, leave_empty: 'buy now' }], // told "sent", so the bot goes away
    [400, { ...good, elapsed: 500 }],
    [400, { ...good, elapsed: undefined }],
    [403, good, { origin: 'https://elsewhere.test' }],
    [429, good, { allowed: false }],
    [413, { ...good, message: 'x'.repeat(30_000) }],
    [400, null],
    [400, { ...good, email: 'jane@example' }],
    [400, { ...good, email: 'a@b.com,c@d.com' }],
    [400, { ...good, name: 'Win at https://spam.test' }],
    [400, { ...good, phone: 'call me' }],
    [400, { ...good, website: 'not a site' }],
    [400, { ...good, website: '' }],
    [400, { ...good, website: 'jane@example.com' }],
    [400, { ...good, service: 'bronze', message: 'Hi', website: 'not a site' }],
    [400, { ...good, service: 'nope' }],
    [400, { ...good, service: 'bronze', message: ' ' }],
    [400, { ...good, consent: undefined }],
  ];
  for (const [status, body, options] of cases) {
    const result = await post(body, options);
    expect(result, JSON.stringify(body)?.slice(0, 200)).toEqual({ status, sent: [] });
  }
});

test('form: shows what to fix, keeps the answers if sending fails, then says thanks', async ({ page }) => {
  let status = 502;
  await page.route('**/api/contact', (route) => route.fulfill({ status, json: {} }));
  await page.goto('/contact/?service=bronze', { waitUntil: 'networkidle' });
  const submit = page.locator('.contact-form__submit');

  await submit.click();
  for (const f of ['name', 'email', 'message', 'consent']) await expect(page.locator(`#cf-${f}-err`)).toBeVisible();
  await expect(page.locator('#cf-website-err')).toBeHidden();
  await expect(page.getByText('one-off £99')).toBeHidden();
  await expect(page.locator('#cf-name')).toBeFocused();

  await page.locator('#cf-service').selectOption('website-security-check'); // the message is optional now
  await expect(page.locator('#cf-message-err')).toBeHidden();
  await expect(page.locator('#cf-website-err')).toBeVisible(); // but the website isn't
  await expect(page.getByText('one-off £99')).toBeVisible();
  await page.locator('#cf-name').fill('Jane Smith');
  await page.locator('#cf-email').fill('jane@example.com');
  await page.locator('#cf-website').fill('example.com');
  await page.locator('#cf-consent').check();
  await submit.click();
  await expect(page.locator('.contact-form__failed')).toBeVisible();
  await expect(page.locator('#cf-name')).toHaveValue('Jane Smith');

  status = 200;
  await submit.click();
  await expect(page.locator('.contact-form__done')).toContainText('Thanks, Jane');
});

test('Home: both card pictures open in a pop-up and close again', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'networkidle' });
  for (const label of ['Sample report', 'Cyber course']) {
    await page.getByRole('button', { name: `Enlarge picture: ${label}` }).click();
    const popup = page.getByRole('dialog', { name: label });
    await expect(popup.locator('img')).toBeVisible();
    await popup.getByRole('button', { name: 'Close' }).click();
    await expect(popup).toBeHidden();
  }
});
