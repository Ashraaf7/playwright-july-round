import { expect, type Dialog, type Locator, type Page } from '@playwright/test';

const HOME_URL = 'https://www.demoblaze.com/';

export class LoginPage {
  private readonly dialogMessages: string[] = [];

  private readonly loginLink: Locator;
  private readonly loginModal: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly welcomeLink: Locator;

  constructor(private readonly page: Page) {
    // Demoblaze reports login results through native alert() dialogs; accept them and record the message.
    this.page.on('dialog', (dialog: Dialog) => this.handleDialog(dialog));

    this.loginLink = this.page.getByRole('link', { name: 'Log in' });
    this.loginModal = this.page.getByRole('dialog', { name: 'Log in' });
    // The modal inputs have no accessible name, label, or placeholder, so the stable id is used.
    this.usernameInput = this.page.locator('#loginusername');
    this.passwordInput = this.page.locator('#loginpassword');
    this.submitButton = this.loginModal.getByRole('button', { name: 'Log in' });
    this.welcomeLink = this.page.getByRole('link', { name: /^Welcome / });
  }

  async navigateToHome(): Promise<void> {
    await this.page.goto(HOME_URL);
  }

  async openLoginModal(): Promise<void> {
    await this.loginLink.click();
    await expect(this.loginModal).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async verifySuccessfulLogin(expectedMessage: string): Promise<void> {
    await expect(this.welcomeLink).toHaveText(expectedMessage);
    await expect(this.loginModal).toBeHidden();
    await expect.poll(() => this.dialogMessages).toEqual([]);
  }

  async verifyFailedLogin(expectedMessage: string): Promise<void> {
    await expect.poll(() => this.dialogMessages).toEqual([expectedMessage]);
    await expect(this.welcomeLink).toBeHidden();
  }

  private async handleDialog(dialog: Dialog): Promise<void> {
    this.dialogMessages.push(dialog.message());
    await dialog.accept();
  }
}
