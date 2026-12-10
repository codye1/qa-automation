// tests/shop.spec.ts
import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test(
  'додавання товару оновлює лічильник кошика',
  { tag: '@smoke' },
  async ({ inventoryPage }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  },
);

test('сортування за зростанням ціни', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test(
  'оформлення замовлення завершується подякою',
  { tag: '@smoke' },
  async ({ inventoryPage, cartPage, checkoutPage }) => {
    await test.step('Додати товар до кошика', async () => {
      await inventoryPage.product('Sauce Labs Bike Light').addToCart();
    });

    await test.step('Перейти до оформлення', async () => {
      await inventoryPage.header.openCart();
      await cartPage.checkout();
    });

    await test.step('Заповнити дані й підтвердити', async () => {
      await checkoutPage.fillCustomerInfo(makeCustomer());
      await checkoutPage.continue();
      await checkoutPage.finish();
      await expect(checkoutPage.completeMessage).toHaveText('Thank you for your order!');
    });
  },
);

test('порожнє прізвище блокує оформлення', async ({
  inventoryPage, cartPage, checkoutPage,
}) => {
  await inventoryPage.product('Sauce Labs Onesie').addToCart();
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomerInfo(makeCustomer({ lastName: '' }));
  await checkoutPage.continue();
  await expect(checkoutPage.error).toContainText(/Last Name is required/);
});

test(
  'підсумок замовлення відповідає доданим товарам',
  { tag: '@smoke' },
  async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    orderOverviewPage,
  }) => {
    const products = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Onesie',
    ];
    let expectedSubtotalCents = 0;

    for (const name of products) {
      const product = inventoryPage.product(name);
      expectedSubtotalCents += await product.priceInCents();
      await product.addToCart();
    }

    await inventoryPage.header.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomerInfo(makeCustomer());
    await checkoutPage.continue();

    const amounts = await orderOverviewPage.summary.amounts();
    const expectedTaxCents = Math.round(expectedSubtotalCents * 0.08);

    expect(amounts.subtotalCents).toBe(expectedSubtotalCents);
    expect(amounts.taxCents).toBe(expectedTaxCents);
    expect(amounts.totalCents).toBe(expectedSubtotalCents + expectedTaxCents);
  },
);