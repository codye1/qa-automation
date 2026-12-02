// tests/shop.spec.ts
import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test('додавання товару оновлює лічильник кошика', async ({ inventoryPage }) => {
  await inventoryPage.product('Sauce Labs Backpack').addToCart();
  await expect(inventoryPage.header.cartBadge).toHaveText('1');
});

test('сортування за зростанням ціни', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('оформлення замовлення завершується подякою', async ({
  inventoryPage, cartPage, checkoutPage,
}) => {
  await inventoryPage.product('Sauce Labs Bike Light').addToCart();
  await inventoryPage.header.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomerInfo(makeCustomer());
  await checkoutPage.continue();
  await checkoutPage.finish();
  await expect(checkoutPage.completeMessage).toHaveText('Thank you for your order!');
});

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