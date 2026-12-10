import { type Page } from '@playwright/test';
import { OrderSummary } from '../components/order-summary.component';

export class OrderOverviewPage {
  readonly summary: OrderSummary;

  constructor(page: Page) {
    this.summary = new OrderSummary(page.locator('.summary_info'));
  }
}
