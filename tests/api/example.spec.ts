import { test, expect, APIRequestContext } from '@playwright/test';

/**
 * API Tests Example
 * These tests demonstrate how to use Playwright for API testing
 */

test.describe('API Tests', () => {
  let apiContext: APIRequestContext;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL || 'http://localhost:3000/api',
    });
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('GET /example - should return 200', async () => {
    const response = await apiContext.get('/example');
    expect(response.status()).toBe(200);
  });

  test('POST /example - should create resource', async () => {
    const response = await apiContext.post('/example', {
      data: {
        name: 'Test',
        description: 'Test description',
      },
    });

    expect(response.status()).toBe(201);
    const json = await response.json();
    expect(json).toHaveProperty('id');
  });

  test('GET /example/{id} - should return specific resource', async () => {
    const response = await apiContext.get('/example/1');
    expect(response.status()).toEqual(200 || 404);
  });

  test('PUT /example/{id} - should update resource', async () => {
    const response = await apiContext.put('/example/1', {
      data: {
        name: 'Updated',
      },
    });

    expect(response.status()).toBe(200);
  });

  test('DELETE /example/{id} - should delete resource', async () => {
    const response = await apiContext.delete('/example/1');
    expect([200, 204]).toContain(response.status());
  });
});
