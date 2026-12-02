import { type Locator } from '@playwright/test';
import { parseMoneyToCents } from '../utils/money';

export interface OrderAmounts {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
}

export class OrderSummary {
  private readonly subtotal: Locator;
  private readonly tax: Locator;
  private readonly total: Locator;

  constructor(root: Locator) {
    this.subtotal = root.locator('.summary_subtotal_label');
    this.tax = root.locator('.summary_tax_label');
    this.total = root.locator('.summary_total_label');
  }

  async amounts(): Promise<OrderAmounts> {
    const [subtotal, tax, total] = await Promise.all([
      this.subtotal.textContent(),
      this.tax.textContent(),
      this.total.textContent(),
    ]);

    return {
      subtotalCents: parseMoneyToCents(subtotal),
      taxCents: parseMoneyToCents(tax),
      totalCents: parseMoneyToCents(total),
    };
  }
}
