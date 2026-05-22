import { expect } from '@playwright/test';
import { BasePage } from './base-page';

export class LoginPage extends BasePage {
  readonly usernameField = this.page.locator('input[name="username"]');
  readonly passwordField = this.page.locator('input[name="password"]');
  readonly signInButton = this.page.locator('input[type="submit"], button[type="submit"]');

  async visit(baseUrl: string, path: string) {
    await this.navigate(`${baseUrl}${path}`);
    await this.waitForLoad();
  }

  async login(username: string, password: string) {
    await expect(this.usernameField).toBeVisible({ timeout: 10000 });
    await this.usernameField.fill(username);
    await expect(this.passwordField).toBeVisible({ timeout: 10000 });
    await this.passwordField.fill(password);
    await expect(this.signInButton).toBeEnabled({ timeout: 10000 });
    await this.signInButton.click();
    await this.waitForLoad();
  }
}
