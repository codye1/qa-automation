import { test, expect } from './fixtures';

test.describe('Сторінка товару', () => {
  test('дані сторінки збігаються з карткою товару', async ({
    inventoryPage,
    productDetailsPage,
    page,
  }) => {
    const product = inventoryPage.product('Sauce Labs Backpack');
    const expected = await product.details();
    await product.openDetails();

    await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
    await expect(productDetailsPage.name).toHaveText(expected.name);
    await expect(productDetailsPage.description).toHaveText(expected.description);
    await expect(productDetailsPage.price).toHaveText(expected.price);
  });

  test('усі товари каталогу відкриваються з коректними даними', async ({
    inventoryPage,
    productDetailsPage,
    page,
  }) => {
    const names = await inventoryPage.productNames();
    expect(names).toHaveLength(6);

    for (const name of names) {
      const product = inventoryPage.product(name);
      const expected = await product.details();
      await product.openDetails();

      await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
      await expect(productDetailsPage.name).toHaveText(expected.name);
      await expect(productDetailsPage.description).toHaveText(expected.description);
      await expect(productDetailsPage.price).toHaveText(expected.price);

      await productDetailsPage.backToProducts();
      await expect(page).toHaveURL(/inventory\.html/);
    }
  });
});
