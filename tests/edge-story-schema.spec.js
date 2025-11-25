import { test, expect } from '@playwright/test';
import { HackerNewsClient } from '../utils/apiClient.js';

test('Story should have required fields', async ({ request }) => {
  const client = new HackerNewsClient(request);

  const top = await client.getTopStories();
  const storyId = (await top.json())[0];

  const storyRes = await client.getItem(storyId);
  expect(storyRes.status()).toBe(200);

  const story = await storyRes.json();

  expect(story.id).toBeDefined();
  expect(story.type).toBe('story');
  expect(story.time).toBeDefined();
});
