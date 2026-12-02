// tests/fixtures/index.ts
import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { OrderOverviewPage } from '../pages/order-overview.page';
import { InternetLoginPage } from '../pages/internet-login.page';
import { ProductDetailsPage } from '../pages/product-details.page';

type Pages = {
  loginPage: LoginPage;
  internetLoginPage: InternetLoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  orderOverviewPage: OrderOverviewPage;
  productDetailsPage: ProductDetailsPage;
  seedFaker: void;
};

function hash(s: string): number {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  internetLoginPage: async ({ page }, use) => {
    await use(new InternetLoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    const inventory = new InventoryPage(page);
    await inventory.open();
    await use(inventory);
  },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  orderOverviewPage: async ({ page }, use) => {
    await use(new OrderOverviewPage(page));
  },
  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },

  seedFaker: [async ({ page }, use, testInfo) => {
    void page;
    faker.seed(hash(testInfo.titlePath.join(' > ')));
    await use();
  }, { auto: true }],
});

export { expect };