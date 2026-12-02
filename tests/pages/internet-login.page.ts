import { type Locator, type Page } from '@playwright/test';

export class InternetLoginPage {
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly submit: Locator;
  readonly flash: Locator;
  readonly logoutLink: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByLabel('Username');
    this.password = page.getByLabel('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.flash = page.locator('#flash');
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  async open(): Promise<void> {
    await this.page.goto('/login');
  }

  async loginAs(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}
