import { test, expect } from '@playwright/test';
import { HackerNewsClient } from '../utils/apiClient.js';

test('Retrieve top story item from items API', async ({ request }) => {
  const client = new HackerNewsClient(request);

  const top = await client.getTopStories();
  const storyId = (await top.json())[0];

  const itemRes = await client.getItem(storyId);
  expect(itemRes.status()).toBe(200);

  const story = await itemRes.json();
  expect(story.id).toBe(storyId);
  expect(story.type).toBe('story');
  expect(story.title).toBeTruthy();
});
