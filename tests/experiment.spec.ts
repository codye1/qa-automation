import { test, expect } from './fixtures';
import { USERS } from './data';

test.use({ storageState: { cookies: [], origins: [] } });

async function loginSlow(loginPage: import('./pages/login.page').LoginPage): Promise<void> {
  await loginPage.open();
  await loginPage.loginAs(USERS.slow.username, USERS.slow.password);
}

test('пауза 1000 мс', async ({ loginPage, page }) => {
  await loginSlow(loginPage);
  await page.waitForTimeout(1000);
  await expect(page).toHaveURL(/inventory/);
});

test('твердження очікування', async ({ loginPage, page }) => {
  await loginSlow(loginPage);
  await expect(page).toHaveURL(/inventory/);
});

test('пауза 5000 мс', async ({ loginPage, page }) => {
  await loginSlow(loginPage);
  await page.waitForTimeout(5000);
  await expect(page).toHaveURL(/inventory/);
});
