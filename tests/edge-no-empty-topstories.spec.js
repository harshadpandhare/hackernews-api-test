import { test, expect } from '@playwright/test';
import { HackerNewsClient } from '../utils/apiClient.js';

test('Top stories should not be empty', async ({ request }) => {
  const client = new HackerNewsClient(request);

  const res = await client.getTopStories();
  expect(res.status()).toBe(200);

  const stories = await res.json();
  expect(Array.isArray(stories)).toBe(true);
  expect(stories.length).toBeGreaterThan(0);
});
