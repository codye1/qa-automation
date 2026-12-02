import { test, expect } from '@playwright/test';

test.use({
  baseURL: 'https://the-internet.herokuapp.com',
  storageState: { cookies: [], origins: [] },
});

// Облікові дані навчального стенду The Internet
const VALID_USER = 'tomsmith';
const VALID_PASSWORD = 'SuperSecretPassword!';

test.describe('Сторінка /login (варіант 3)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  // Тест 1: коректні дані
  test('вхід із коректними даними', async ({ page }) => {
    await page.getByLabel('Username').fill(VALID_USER);
    await page.getByLabel('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    // Адреса та повідомлення
    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.locator('#flash'))
      .toContainText('You logged into a secure area!');

    // Кнопка виходу присутня
    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
  });

  // Тест 2: некоректні дані (два набори — дві незалежні перевірки)
  const invalidCases = [
    {
      title: 'неправильне ім’я користувача',
      username: 'wronguser',
      password: VALID_PASSWORD,
      message: 'Your username is invalid!',
    },
    {
      title: 'неправильний пароль',
      username: VALID_USER,
      password: 'WrongPassword',
      message: 'Your password is invalid!',
    },
  ];

  for (const c of invalidCases) {
    test(`вхід із некоректними даними: ${c.title}`, async ({ page }) => {
      await page.getByLabel('Username').fill(c.username);
      await page.getByLabel('Password').fill(c.password);
      await page.getByRole('button', { name: 'Login' }).click();

      // Користувач залишається на сторінці входу
      await expect(page).toHaveURL(/\/login$/);
      await expect(page.locator('#flash')).toContainText(c.message);

      // Кнопки виходу немає
      await expect(page.getByRole('link', { name: 'Logout' })).toHaveCount(0);
    });
  }
});