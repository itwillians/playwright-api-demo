import { test, expect } from '@playwright/test';

test.describe('API Testing Demo', () => {

  test('GET - Fetch a list of posts', async ({ request }) => {
    const response = await request.get('/posts');
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
  });

  test('POST - Create a new post', async ({ request }) => {
    const payload = { title: "Playwright Test", body: "This is a demo API test.", userId: 1 };
    const response = await request.post('/posts', { data: payload });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);

    const result = await response.json();
    expect(result.title).toBe(payload.title);
  });

});
