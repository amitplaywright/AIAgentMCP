import { Page, expect } from '@playwright/test';

export async function navigateTo(page: Page, url: string) {
  await page.goto(url, { waitUntil: 'networkidle' });
}

export async function fillFormField(page: Page, selector: string, value: string) {
  await page.fill(selector, value);
  await expect(page.locator(selector)).toHaveValue(value);
}

export async function clickElement(page: Page, selector: string) {
  await page.click(selector);
}

export async function waitForElement(page: Page, selector: string, timeout = 5000) {
  await page.waitForSelector(selector, { timeout });
}

export async function getElementText(page: Page, selector: string): Promise<string> {
  return (await page.textContent(selector)) || '';
}

export async function isElementVisible(page: Page, selector: string): Promise<boolean> {
  try {
    await page.waitForSelector(selector, { timeout: 1000 });
    return true;
  } catch {
    return false;
  }
}

export async function takeScreenshot(page: Page, name: string) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({ path: `screenshots/${name}-${timestamp}.png` });
}

export async function waitForText(page: Page, text: string, timeout = 5000) {
  await page.waitForFunction((searchText) => document.body.innerText.includes(searchText), text, { timeout });
}

export async function doubleClick(page: Page, selector: string) {
  await page.dblclick(selector);
}

export async function hoverElement(page: Page, selector: string) {
  await page.hover(selector);
}

export async function getAllText(page: Page, selector: string): Promise<string[]> {
  return await page.locator(selector).allTextContents();
}

export async function countElements(page: Page, selector: string): Promise<number> {
  return await page.locator(selector).count();
}
