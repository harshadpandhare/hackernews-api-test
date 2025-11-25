import { test, expect } from '@playwright/test';
import { HackerNewsClient } from '../utils/apiClient.js';

test('Retrieve first comment of a top story', async ({ request }) => {
  const client = new HackerNewsClient(request);

  const top = await client.getTopStories();
  const storyId = (await top.json())[0];
  const story = await (await client.getItem(storyId)).json();

  if (!story.kids || story.kids.length === 0) {
    test.skip('Top story has no comments right now');
  }

  const firstCommentId = story.kids[0];
  const commentRes = await client.getItem(firstCommentId);

  expect(commentRes.status()).toBe(200);

  const comment = await commentRes.json();
  expect(comment.type).toBe('comment');
  expect(comment.by).toBeTruthy();
  expect(comment.text || comment.deleted).toBeDefined();
});
