# Playwright Framework Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Install Browsers
```bash
npx playwright install
```

### 3. Configure Environment
Edit `.env` file with your application settings:
```
BASE_URL=http://localhost:3000
API_BASE_URL=http://localhost:3000/api
```

### 4. Run Tests
```bash
npm test
```

## Project Structure

```
AIAgentMCP/
├── tests/
│   ├── fixtures/
│   │   └── base-fixture.ts          # Custom test fixtures
 │   │   ├── utils/                  # Utility functions and helpers
 │   │   ├── api/                    # API tests
 │   │   └── example.spec.ts         # UI test examples
├── playwright.config.ts             # Playwright configuration
├── tsconfig.json                    # TypeScript configuration
├── package.json                     # Project dependencies
├── .env                             # Environment variables
├── .gitignore                       # Git ignore rules
├── README.md                        # Main documentation
├── BEST_PRACTICES.md                # Best practices guide
└── SETUP.md                         # This file
```

## Test Types

### UI Tests (`tests/example.spec.ts`)
- Browser automation tests
- User interaction testing
- Page navigation testing
- Visual regression testing

### API Tests (`tests/api/example.spec.ts`)
- REST API testing
- Response validation
- Status code verification
- JSON payload testing

## Common Tasks

### Write a New UI Test
1. Create a new file in `tests/` with `.spec.ts` extension
2. Import `test` and `expect` from `@playwright/test`
3. Use page objects from `tests/utils/pages.ts`
4. Write your test

Example:
```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../utils/pages';

test('login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto('/login');
  await loginPage.login('user@example.com', 'password');
  await expect(page).toHaveURL('/dashboard');
});
```

### Write a New API Test
1. Create a new file in `tests/api/` with `.spec.ts` extension
2. Use `APIRequestContext` from `@playwright/test`
3. Write your API calls and assertions

Example:
```typescript
import { test, expect, APIRequestContext } from '@playwright/test';

test('GET /users should return 200', async ({ request }) => {
  const response = await request.get('/users');
  expect(response.status()).toBe(200);
});
```

### Add a New Page Object
1. Create a new class extending `BasePage` in `tests/utils/pages.ts`
2. Define selectors as readonly properties
3. Implement user action methods
4. Export the class

### Create Custom Fixtures
1. Edit `tests/fixtures/base-fixture.ts`
2. Use `test.extend()` to create custom fixtures
3. Import in your test files

## Debugging Tests

### Debug a Single Test
```bash
npm run test:debug -- --grep "test name"
```

### View Test in UI Mode
```bash
npm run test:ui
```

### Record Test Interactions
```bash
npm run codegen http://localhost:3000
```

### View Test Report
```bash
npm run report
```

## CI/CD Integration

For CI/CD pipelines, tests automatically use:
- Retries: 2
- Workers: 1
- Reporter: HTML

Set environment variable:
```bash
CI=true npm test
```

## Troubleshooting

### Tests are failing
1. Check `.env` configuration
2. Verify application is running
3. Use `--debug` flag to step through
4. Check browser console for errors

### Selectors not working
1. Use `npm run codegen` to record actions
2. Use Inspector in debug mode
3. Check if elements are visible/enabled
4. Verify CSS selectors are correct

### Tests are slow
1. Check if application is responding
2. Verify network conditions
3. Use parallel execution (default)
4. Remove unnecessary waits

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Install browsers: `npx playwright install`
3. ✅ Configure `.env` file
4. ✅ Start your application: `npm run dev`
5. ✅ Run tests: `npm test`
6. ✅ View report: `npm run report`

## Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Best Practices Guide](./BEST_PRACTICES.md)
- [Main README](./README.md)
- [API Examples](./tests/api/example.spec.ts)
- [UI Examples](./tests/example.spec.ts)

## Support

For issues:
1. Check Playwright documentation
2. Review best practices guide
3. Use `--debug` flag
4. Check test report and screenshots
5. Review trace files

---

**Happy Testing! 🎭**
