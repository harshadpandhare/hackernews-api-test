import { test, expect } from '@playwright/test';
import { HackerNewsClient } from '../utils/apiClient.js';

test('Retrieve top stories list', async ({ request }) => {
  const client = new HackerNewsClient(request);
  const res = await client.getTopStories();

  expect(res.status()).toBe(200);

  const data = await res.json();
  expect(Array.isArray(data)).toBeTruthy();
  expect(data.length).toBeGreaterThan(0);
  expect(data.every(id => Number.isInteger(id))).toBeTruthy();
});
