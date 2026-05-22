import { Page, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string = '/') {
    await this.page.goto(path);
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async getPageURL(): Promise<string> {
    return this.page.url();
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({
      path: `screenshots/${name}-${Date.now()}.png`,
    });
  }

  async close() {
    await this.page.close();
  }
}

export class LoginPage extends BasePage {
  readonly emailInput = 'input[type="email"]';
  readonly passwordInput = 'input[type="password"]';
  readonly loginButton = 'button[type="submit"]';
  readonly errorMessage = '.error-message';

  async login(email: string, password: string) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
    await this.waitForPageLoad();
  }

  async getErrorMessage(): Promise<string | null> {
    return await this.page.textContent(this.errorMessage);
  }

  async isErrorDisplayed(): Promise<boolean> {
    try {
      await this.page.waitForSelector(this.errorMessage, { timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }
}
