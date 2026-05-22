# Playwright Test Framework - AIAgentMCP

This is a comprehensive Playwright test automation framework for the AIAgentMCP project.

## Overview

Playwright is a modern end-to-end testing framework that supports multiple browsers (Chromium, Firefox, WebKit) and provides excellent debugging capabilities.

## Prerequisites

- Node.js (v16+)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Project Structure

```
AIAgentMCP/
├── tests/
│   ├── fixtures/           # Custom fixtures and test setup
│   ├── utils/              # Utility functions and helpers
│   ├── example.spec.ts     # Example test file
│   └── api/                # API tests (optional)
├── playwright.config.ts    # Playwright configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project dependencies
├── .env                   # Environment variables
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests for specific browser
```bash
npm run test:chrome      # Chromium
npm run test:firefox     # Firefox
npm run test:webkit      # WebKit
```

### Generate test code
```bash
npm run codegen
```

## Test Structure

Example test file (`tests/example.spec.ts`):

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Example/);
});
```

## Configuration

### Environment Variables

Edit `.env` file to configure:
- `BASE_URL` - Application base URL
- `HEADLESS` - Run in headless mode (true/false)
- `BROWSER` - Default browser (chromium, firefox, webkit)
- Timeouts and other settings

### Playwright Config

Edit `playwright.config.ts` to:
- Change test directory
- Configure browsers
- Set up web server
- Configure reporting

## Features

- ✅ Multi-browser support (Chromium, Firefox, WebKit)
- ✅ Parallel test execution
- ✅ Screenshots and videos on failure
- ✅ HTML report generation
- ✅ API testing support
- ✅ Custom fixtures
- ✅ Full TypeScript support
- ✅ Trace recording for debugging

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:debug` | Debug tests step-by-step |
| `npm run test:ui` | Run in UI mode |
| `npm run codegen` | Record test interactions |
| `npm run report` | View HTML report |
| `npm run trace:show` | View trace files |

## Best Practices

1. **Use Page Objects**: Create page object models for complex pages
2. **Wait for Elements**: Use Playwright's built-in waiting mechanisms
3. **Avoid Hard Waits**: Don't use `page.waitForTimeout()` unless necessary
4. **Use Fixtures**: Create reusable test fixtures
5. **Organize Tests**: Group related tests in the same file
6. **Use Meaningful Names**: Give tests clear, descriptive names
7. **Clean Up**: Handle cleanup in afterEach hooks

## Debugging

### Using Inspector
```bash
npm run test:debug
```

### View Traces
```bash
npm run trace:show
```

### View Report
```bash
npm run report
```

### Screenshots and Videos
- Screenshots saved in `test-results/` on failure
- Videos saved in `test-results/` on failure

## CI/CD Integration

Set `CI=true` in environment variables for CI/CD pipelines:
- Disables code generation
- Enables retries
- Uses single worker
- Runs all browsers

## Documentation

- [Playwright Official Docs](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

## Support

For issues or questions, refer to the [Playwright documentation](https://playwright.dev) or check the test examples in the `tests/` directory.

## License

ISC
