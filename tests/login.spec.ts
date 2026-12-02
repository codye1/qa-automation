import { test, expect } from './fixtures';
import { USERS } from './data';

test.describe('Вхід до системи', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('користувач із коректними даними потрапляє до каталогу', async ({
    loginPage,
    page,
  }) => {
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('заблокований користувач отримує повідомлення про помилку', async ({
    loginPage,
    page,
  }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);

    await expect(loginPage.error).toBeVisible();
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('порожні поля не пропускають до системи', async ({ loginPage }) => {
    await loginPage.loginAs('', '');
    await expect(loginPage.error).toContainText(/Username is required/i);
  });
});
