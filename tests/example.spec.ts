import { test, expect } from '@playwright/test';

/**
 * Example UI test file for Playwright
 */

test('example test', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Example/);
});
