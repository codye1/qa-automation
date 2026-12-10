import { test, expect } from './fixtures';

test.use({
  baseURL: 'https://the-internet.herokuapp.com',
  storageState: { cookies: [], origins: [] },
});

const VALID_USER = 'tomsmith';
const VALID_PASSWORD = 'SuperSecretPassword!';

test.describe('Сторінка /login (варіант 3)', () => {
  test.beforeEach(async ({ internetLoginPage }) => {
    await internetLoginPage.open();
  });

  test('вхід із коректними даними', async ({ internetLoginPage, page }) => {
    await internetLoginPage.loginAs(VALID_USER, VALID_PASSWORD);

    await expect(page).toHaveURL(/\/secure$/);
    await expect(internetLoginPage.flash)
      .toContainText('You logged into a secure area!');
    await expect(internetLoginPage.logoutLink).toBeVisible();
  });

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

  for (const testCase of invalidCases) {
    test(`вхід із некоректними даними: ${testCase.title}`, async ({
      internetLoginPage,
      page,
    }) => {
      await internetLoginPage.loginAs(testCase.username, testCase.password);

      await expect(page).toHaveURL(/\/login$/);
      await expect(internetLoginPage.flash).toContainText(testCase.message);
      await expect(internetLoginPage.logoutLink).toHaveCount(0);
    });
  }
});
