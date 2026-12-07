import { expect, type Locator, type Page } from '@playwright/test';

export class ProductPage {
  private readonly addToCartLink: Locator;

  constructor(private readonly page: Page) {
    this.addToCartLink = this.page.getByRole('link', { name: 'Add to cart' });
  }

  async verifyProductDetails(productName: string, price: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name: productName, level: 2 })).toBeVisible();
    await expect(this.page.getByRole('heading', { name: `$${price} *includes tax`, level: 3 })).toBeVisible();
    await expect(this.addToCartLink).toBeVisible();
  }

  async addToCart(expectedAlertMessage: string): Promise<void> {
    // The alert is raised by the click, so the listener must exist before it.
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.addToCartLink.click();
    const dialog = await dialogPromise;
    expect(dialog.message()).toBe(expectedAlertMessage);
    await dialog.accept();
  }
}
