import { expect } from '@playwright/test';
import { BasePage } from './base-page';

export class ShopPage extends BasePage {
  readonly checkoutButton = this.page.locator('a:has-text("Checkout"), button:has-text("Checkout")').first();

  getProductCard(productName: string) {
    return this.page.locator('.card').filter({ hasText: productName });
  }

  async addProductToCart(productName: string) {
    const productCard = this.getProductCard(productName);
    await expect(productCard).toBeVisible({ timeout: 10000 });
    await productCard.scrollIntoViewIfNeeded();

    const addButton = productCard.locator(
      'button:has-text("Add"), button:has-text("Add To Cart"), button:has-text("Add to Cart"), button:has-text("ADD TO CART")'
    ).first();
    await expect(addButton).toBeVisible({ timeout: 10000 });
    await addButton.click();
  }

  async goToCheckout() {
    await expect(this.checkoutButton).toBeVisible({ timeout: 10000 });
    await this.checkoutButton.click();
    await this.waitForLoad();
  }
}
