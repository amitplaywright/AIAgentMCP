import { test, expect } from '@playwright/test';

test.describe('Rahul Shetty Academy - Login Page', () => {
  const loginPageURL = 'https://rahulshettyacademy.com/loginpagePractise/';

  test.beforeEach(async ({ page }) => {
    await page.goto(loginPageURL);
    await page.waitForLoadState('networkidle');
  });

  test('should navigate to login page successfully', async ({ page }) => {
    await expect(page).toHaveURL(loginPageURL);
  });

  test('should have login page title', async ({ page }) => {
    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test('should display page content', async ({ page }) => {
    await page.waitForLoadState('domcontentloaded');
    const content = await page.content();
    expect(content.length).toBeGreaterThan(0);
  });

  test('should have heading text', async ({ page }) => {
    const pageText = await page.textContent('body');
    expect(pageText).toBeTruthy();
  });

  test('should verify page is accessible', async ({ page }) => {
    const response = await page.goto(loginPageURL);
    expect(response?.status()).toBe(200);
  });

  test('should have interactive elements', async ({ page }) => {
    const inputs = await page.locator('input').count();
    const buttons = await page.locator('button').count();
    expect(inputs).toBeGreaterThan(0);
  });

  test('should screenshot the login page', async ({ page }) => {
    await page.screenshot({
      path: 'screenshots/rahul-shetty-login-page.png',
      fullPage: true,
    });
  });
});
