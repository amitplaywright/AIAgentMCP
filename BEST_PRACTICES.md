# Playwright Best Practices Guide

This guide provides best practices for writing maintainable and reliable Playwright tests.

## 1. Test Organization

### ✅ DO
- Group related tests using `test.describe()`
- Use meaningful test names that describe what is being tested
- Keep test files focused on a single feature or page
- Organize files by feature or page object

### ❌ DON'T
- Mix multiple features in one test file
- Use vague test names like "test 1" or "should work"
- Create tests that depend on other tests
- Test multiple unrelated scenarios in one test

```typescript
// ✅ Good
test.describe('Login Page', () => {
  test('should login with valid credentials', async ({ page }) => {
    // test code
  });

  test('should show error with invalid credentials', async ({ page }) => {
    // test code
  });
});

// ❌ Avoid
test('test login', async ({ page }) => {
  // multiple scenarios
});
```

## 2. Waiting for Elements

### ✅ DO
- Use Playwright's built-in waiting mechanisms
- Wait for specific conditions rather than fixed timeouts
- Use `waitForSelector()`, `waitForFunction()`, `waitForNavigation()`

### ❌ DON'T
- Use `page.waitForTimeout()` unless absolutely necessary
- Use arbitrary delays
- Assume elements are loaded

```typescript
// ✅ Good
await page.waitForSelector('button[type="submit"]');
await page.click('button[type="submit"]');

// ✅ Good
await page.waitForNavigation();

// ❌ Avoid
await page.waitForTimeout(5000);
await page.click('button[type="submit"]');
```

## 3. Selectors

### ✅ DO
- Use robust selectors that won't break easily
- Prefer `getByRole()`, `getByLabel()`, `getByPlaceholder()`
- Use `data-testid` attributes when UI selectors are unstable
- Use specific selectors that uniquely identify elements

### ❌ DON'T
- Use generic selectors like `div`, `button` without specificity
- Use CSS/XPath that depend on page structure
- Use index-based selectors
- Use selectors that change frequently

```typescript
// ✅ Good
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByLabel('Username').fill('user');
await page.getByTestId('login-button').click();

// ❌ Avoid
await page.click('button');
await page.click('div > button:nth-child(3)');
```

## 4. Page Objects

### ✅ DO
- Use Page Object Model pattern for complex pages
- Encapsulate selectors in page objects
- Keep page objects focused and maintainable
- Export methods that describe user actions

### ❌ DON'T
- Scatter selectors throughout test files
- Create overly complex page objects
- Duplicate selector definitions

```typescript
// ✅ Good
export class LoginPage extends BasePage {
  async login(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}

// Usage
const loginPage = new LoginPage(page);
await loginPage.login('user@example.com', 'password');
```

## 5. Fixtures

### ✅ DO
- Use fixtures for setup/teardown
- Create custom fixtures for common operations
- Use built-in fixtures like `page`, `context`, `browser`
- Share fixtures across test files

### ❌ DON'T
- Use `beforeEach` for complex setup
- Create fixtures that are too broad
- Duplicate setup code

```typescript
// ✅ Good
test.beforeEach(async ({ page }) => {
  await page.goto('/login');
});

test('should login', async ({ page }) => {
  // test code
});
```

## 6. Assertions

### ✅ DO
- Use `expect()` for all assertions
- Check specific properties/states
- Use meaningful assertion messages
- Assert on user-visible elements/behavior

### ❌ DON'T
- Use console logs for verification
- Make assumptions about hidden elements
- Chain too many assertions
- Assert on implementation details

```typescript
// ✅ Good
await expect(page).toHaveURL('http://localhost/dashboard');
await expect(page.getByText('Welcome')).toBeVisible();
await expect(page.getByRole('button', { name: 'Save' })).toBeEnabled();

// ❌ Avoid
console.log(await page.content());
expect(await page.evaluate(() => window.isLoggedIn)).toBe(true);
```

## 7. Test Data

### ✅ DO
- Use environment variables for sensitive data
- Create test data fixtures
- Use realistic test data
- Clean up test data after tests

### ❌ DON'T
- Hard-code credentials in test files
- Use dummy data that doesn't match reality
- Leave test data in the system

```typescript
// ✅ Good
const testUser = process.env.TEST_USER;
const testPassword = process.env.TEST_PASSWORD;

// ✅ Good
test.afterEach(async ({ page }) => {
  // Cleanup
});
```

## 8. Parallel Execution

### ✅ DO
- Write tests that can run in parallel
- Avoid shared state between tests
- Use isolated test data
- Ensure tests are independent

### ❌ DON'T
- Create dependencies between tests
- Share state between test files
- Assume test execution order
