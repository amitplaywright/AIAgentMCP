import { test as baseTest, expect } from '@playwright/test';
import path from 'path';

export const test = baseTest.extend({
  // Add custom fixtures here
});

export { expect };
