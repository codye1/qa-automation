// tests/product-details.spec.ts
import { test, expect } from '@playwright/test';
import { USERS } from './data';

test.describe('Сторінка товару', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.standard.username);
    await page.getByPlaceholder('Password').fill(USERS.standard.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('дані на сторінці товару збігаються зі списком (Sauce Labs Backpack)', async ({ page }) => {
    const card = page.getByTestId('inventory-item')
      .filter({ hasText: 'Sauce Labs Backpack' });
    await expect(card).toBeVisible();

    // значення зі списку (еталон)
    const name  = (await card.getByTestId('inventory-item-name').textContent())!;
    const desc  = (await card.getByTestId('inventory-item-desc').textContent())!;
    const price = (await card.getByTestId('inventory-item-price').textContent())!;

    // перехід на сторінку товару
    await card.getByTestId('inventory-item-name').click();
    await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);

    // порівняння: очікувальні твердження над локаторами
    await expect(page.getByTestId('inventory-item-name')).toHaveText(name);
    await expect(page.getByTestId('inventory-item-desc')).toHaveText(desc);
    await expect(page.getByTestId('inventory-item-price')).toHaveText(price);
  });

    test('усі товари каталогу відкриваються з коректними даними', async ({ page }) => {
    const items = page.getByTestId('inventory-item');
    await expect(items).toHaveCount(6);

    const names  = await page.getByTestId('inventory-item-name').allTextContents();
    const descs  = await page.getByTestId('inventory-item-desc').allTextContents();
    const prices = await page.getByTestId('inventory-item-price').allTextContents();

    for (let i = 0; i < names.length; i++) {
  await page.getByTestId('inventory-item-name')
    .filter({ hasText: names[i] }).click();

  // чекаємо, поки відкриється сторінка товару
  await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);

  await expect(page.getByTestId('inventory-item-name')).toHaveText(names[i]);
  await expect(page.getByTestId('inventory-item-desc')).toHaveText(descs[i]);
  await expect(page.getByTestId('inventory-item-price')).toHaveText(prices[i]);

  await page.getByTestId('back-to-products').click();
  await expect(page).toHaveURL(/inventory\.html/);
}
  });
});