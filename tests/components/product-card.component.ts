import { type Locator } from '@playwright/test';
import { parseMoneyToCents } from '../utils/money';

export class ProductCard {
  readonly name: Locator;
  readonly price: Locator;
  readonly description: Locator;
  private readonly addButton: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.locator('.inventory_item_name');
    this.price = root.locator('.inventory_item_price');
    this.description = root.locator('.inventory_item_desc');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async priceInCents(): Promise<number> {
    return parseMoneyToCents(await this.price.textContent());
  }

  async details(): Promise<{ name: string; description: string; price: string }> {
    const [name, description, price] = await Promise.all([
      this.name.innerText(),
      this.description.innerText(),
      this.price.innerText(),
    ]);
    return { name, description, price };
  }

  async openDetails(): Promise<void> {
    await this.name.click();
  }

  async addToCart(): Promise<void> { await this.addButton.click(); }
  async remove(): Promise<void> { await this.removeButton.click(); }
}

// tests/components/header.component.ts
export class Header {
  readonly cartBadge: Locator;
  private readonly cartLink: Locator;

  constructor(root: Locator) {
    this.cartBadge = root.locator('.shopping_cart_badge');
    this.cartLink = root.locator('.shopping_cart_link');
  }

  async openCart(): Promise<void> { await this.cartLink.click(); }
}
