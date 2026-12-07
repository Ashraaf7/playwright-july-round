import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  private readonly productRows: Locator;
  private readonly totalPrice: Locator;

  constructor(private readonly page: Page) {
    // The first rowgroup is the table header; cart items are rendered in the body rowgroup.
    this.productRows = this.page.locator('tbody#tbodyid').getByRole('row');
    this.totalPrice = this.page.locator('#totalp');
  }

  async verifySingleProductInCart(productName: string, price: string): Promise<void> {
    await expect(this.productRows).toHaveCount(1);
    const row = this.productRows.first();
    await expect(row.getByRole('cell', { name: productName, exact: true })).toBeVisible();
    await expect(row.getByRole('cell', { name: price, exact: true })).toBeVisible();
    await expect(this.totalPrice).toHaveText(price);
  }
}
