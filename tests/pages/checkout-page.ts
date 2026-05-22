import { expect, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class CheckoutPage extends BasePage {
  readonly placeOrderButton = this.page.locator(
    'button:has-text("Place Order"), button:has-text("Proceed"), input[type="submit"][value="Place Order"]'
  ).first();

  constructor(page: Page) {
    super(page);
  }

  async verifyProductInCart(productName: string) {
    const productLocator = this.page.locator(`text=${productName}`);
    await expect(productLocator).toBeVisible({ timeout: 10000 });
  }

  async placeOrder() {
    await expect(this.placeOrderButton).toBeVisible({ timeout: 10000 });
    await this.placeOrderButton.click();
    await this.waitForLoad();
  }

  async verifyOrderConfirmation() {
    const confirmation = this.page.locator('text=/thank you|success|order confirmed/i').first();
    await expect(confirmation).toBeVisible({ timeout: 10000 });
  }
}
