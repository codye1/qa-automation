import { test, expect } from '@playwright/test';
import { USERS } from './data';

async function loginSlow(page) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test('пауза 1000 мс', async ({ page }) => {
  await loginSlow(page);
  await page.waitForTimeout(1000);
  expect(page.url()).toContain('inventory');   // одноразове, не очікувальне
});

test('твердження очікування', async ({ page }) => {
  await loginSlow(page);
  await expect(page).toHaveURL(/inventory/);
});

test('пауза 5000 мс', async ({ page }) => {
  await loginSlow(page);
  await page.waitForTimeout(5000);
  expect(page.url()).toContain('inventory');
});