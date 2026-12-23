import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import { preview } from 'vite';

let server;
let browser;
let address;

before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
  address = `http://127.0.0.1:${server.httpServer.address().port}/`;
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  console.log(`Headless Chromium ${browser.version()}`);
});

after(async () => {
  await browser?.close();
  if (server) await new Promise((resolve, reject) => server.httpServer.close((error) => error ? reject(error) : resolve()));
});

async function open(t, width = 1280) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.goto(address);
  await page.getByRole('heading', { name: 'Bug overview' }).waitFor();
  return page;
}

const counts = (page) => page.locator('.metric strong').allTextContents();
const dialog = (page) => page.getByRole('dialog');
const row = (page, id) => page.getByRole('row').filter({ hasText: id });
const field = (page, name) => dialog(page).getByLabel(name, { exact: false });

test('displays starter records and combines case-insensitive search with both filters', async (t) => {
  const page = await open(t);
  assert.deepEqual(await counts(page), ['8', '4', '2', '2']);
  assert.equal(await page.locator('tbody tr').count(), 8);
  assert.match(await row(page, 'BUG-001').innerText(), /Clicking Sign in on the demo login screen does not respond\./);
  assert.equal(await row(page, 'BUG-001').locator('time').getAttribute('datetime'), '2026-12-01T09:00:00Z');
  await page.getByRole('searchbox').fill('LOGIN');
  await page.getByLabel('Filter by severity').selectOption('Medium');
  await page.getByLabel('Filter by status').selectOption('Resolved');
  assert.equal(await page.locator('tbody tr').count(), 1);
  assert.match(await row(page, 'BUG-006').innerText(), /Login error message unclear/);
  assert.deepEqual(await counts(page), ['8', '4', '2', '2']);
  await page.getByRole('searchbox').fill('NO MATCH');
  await page.getByRole('heading', { name: 'No matching bugs' }).waitFor();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  assert.equal(await page.locator('tbody tr').count(), 8);
});

test('validates form boundaries and persists create, edit, cancelled deletion and confirmed deletion', async (t) => {
  const page = await open(t);
  await page.getByRole('button', { name: 'Report bug' }).click();
  await field(page, 'Title').fill('   ');
  await dialog(page).getByRole('button', { name: 'Create bug' }).click();
  assert.equal(await dialog(page).locator('[aria-invalid=true]').count(), 3);
  await field(page, 'Title').fill('A'.repeat(101));
  await field(page, 'Description').fill('B'.repeat(501));
  await field(page, 'Severity').selectOption('Medium');
  await dialog(page).getByRole('button', { name: 'Create bug' }).click();
  assert.equal(await dialog(page).locator('[aria-invalid=true]').count(), 2);
  assert.deepEqual(await counts(page), ['8', '4', '2', '2']);

  await field(page, 'Title').fill('A'.repeat(100));
  await field(page, 'Description').fill('B'.repeat(500));
  await dialog(page).getByRole('button', { name: 'Create bug' }).click();
  await dialog(page).waitFor({ state: 'hidden' });
  const created = await row(page, 'BUG-009').locator('time').getAttribute('datetime');
  assert.ok(Number.isFinite(Date.parse(created)));
  assert.match(await row(page, 'BUG-009').innerText(), /Open/);
  assert.deepEqual(await counts(page), ['9', '5', '2', '2']);
  await page.reload();
  await row(page, 'BUG-009').waitFor();

  await page.getByRole('button', { name: 'Edit BUG-009' }).click();
  await field(page, 'Title').fill('QA test record');
  await field(page, 'Status').selectOption('In progress');
  await dialog(page).getByRole('button', { name: 'Save changes' }).click();
  await page.reload();
  assert.match(await row(page, 'BUG-009').innerText(), /QA test record.*In progress/s);
  assert.equal(await row(page, 'BUG-009').locator('time').getAttribute('datetime'), created);
  assert.deepEqual(await counts(page), ['9', '4', '3', '2']);

  await page.getByRole('button', { name: 'Delete BUG-009' }).click();
  assert.match(await dialog(page).innerText(), /QA test record/);
  await dialog(page).getByRole('button', { name: 'Cancel' }).click();
  assert.equal(await row(page, 'BUG-009').count(), 1);
  await page.getByRole('button', { name: 'Delete BUG-009' }).click();
  await dialog(page).getByRole('button', { name: 'Delete bug' }).click();
  await page.reload();
  assert.equal(await row(page, 'BUG-009').count(), 0);
  assert.deepEqual(await counts(page), ['8', '4', '2', '2']);
});

test('deleting every bug keeps the empty list on refresh', async (t) => {
  const page = await open(t);
  const deleteButton = page.getByRole('button', { name: /^Delete BUG-/ }).first();
  for (let index = 0; index < 8; index++) {
    await deleteButton.click();
    await dialog(page).getByRole('button', { name: 'Delete bug' }).click();
  }
  await page.reload();
  await page.getByRole('heading', { name: 'No bugs yet' }).waitFor();
  assert.deepEqual(await counts(page), ['0', '0', '0', '0']);
});

for (const width of [360, 768, 1280]) {
  test(`layout and keyboard support at ${width}px`, async (t) => {
    const page = await open(t, width);
    const fitsViewport = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    assert.ok(await fitsViewport());
    const report = page.getByRole('button', { name: 'Report bug' });
    await report.focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'bug-title');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'bug-description');
    await field(page, 'Title').fill('W'.repeat(100));
    await field(page, 'Description').fill('Y'.repeat(500));
    await field(page, 'Severity').selectOption('High');
    await dialog(page).getByRole('button', { name: 'Create bug' }).click();
    await row(page, 'BUG-009').waitFor();
    assert.ok(await fitsViewport());

    await page.getByRole('button', { name: 'Delete BUG-009' }).focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Cancel');
    await page.keyboard.press('Escape');
    await dialog(page).waitFor({ state: 'hidden' });
    await page.waitForFunction(() => document.activeElement.getAttribute('aria-label') === 'Delete BUG-009');
  });
}
