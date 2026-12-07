import { expect, type Locator, type Page } from '@playwright/test';

const HOME_URL = 'https://www.demoblaze.com/';

export class HomePage {
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.cartLink = this.page.getByRole('link', { name: 'Cart', exact: true });
  }

  async navigateToHome(): Promise<void> {
    await this.page.goto(HOME_URL);
  }

  async openProduct(productName: string): Promise<void> {
    const productLink = this.page.getByRole('link', { name: productName, exact: true });
    await expect(productLink).toBeVisible();
    await productLink.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/cart\.html/);
  }
}
