import { test, expect } from '@playwright/test';
import testData from './data/testData.json';
import { LoginPage } from './pages/login-page';
import { ShopPage } from './pages/shop-page';
import { CheckoutPage } from './pages/checkout-page';

const { baseUrl, loginPage, credentials } = testData as {
  baseUrl: string;
  loginPage: string;
  credentials: Array<{ username: string; password: string; product: string }>;
};

test.describe('Rahul Shetty Academy - POM and data-driven checkout', () => {
  for (const user of credentials) {
    test(`should login and checkout ${user.product} for ${user.username}`, async ({ page }) => {
      const loginPageObject = new LoginPage(page);
      const shopPage = new ShopPage(page);
      const checkoutPage = new CheckoutPage(page);

      await loginPageObject.visit(baseUrl, loginPage);
      await loginPageObject.login(user.username, user.password);
      await shopPage.addProductToCart(user.product);
      await shopPage.goToCheckout();
      await checkoutPage.verifyProductInCart(user.product);
      await checkoutPage.placeOrder();
      await checkoutPage.verifyOrderConfirmation();
      await checkoutPage.screenshot('checkout-confirmation');
    });
  }
});
