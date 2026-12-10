import { type Locator, type Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  private readonly backButton: Locator;

  constructor(private readonly page: Page) {
    const details = page.locator('.inventory_details_container');
    this.name = details.getByTestId('inventory-item-name');
    this.description = details.getByTestId('inventory-item-desc');
    this.price = details.getByTestId('inventory-item-price');
    this.backButton = page.getByTestId('back-to-products');
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}
