import { test, expect } from '@playwright/test';
import { HackerNewsClient } from '../utils/apiClient.js';

test('Invalid item ID returns null', async ({ request }) => {
  const client = new HackerNewsClient(request);

  // A huge number that won't exist
  const res = await client.getItem(9999999999);
  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(body).toBeNull();
});
