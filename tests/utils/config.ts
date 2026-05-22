import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const config = {
  baseURL: process.env.BASE_URL || 'http://localhost:3000',
  apiBaseURL: process.env.API_BASE_URL || 'http://localhost:3000/api',
  headless: process.env.HEADLESS === 'true',
  browser: process.env.BROWSER || 'chromium',
  timeout: parseInt(process.env.TIMEOUT || '30000'),
  apiTimeout: parseInt(process.env.API_TIMEOUT || '10000'),
  screenshotPath: process.env.SCREENSHOT_PATH || './screenshots',
  videoPath: process.env.VIDEO_PATH || './videos',
  testUser: process.env.TEST_USER || 'test@example.com',
  testPassword: process.env.TEST_PASSWORD || 'test123456',
  ci: process.env.CI === 'true',
};

export default config;
