// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://hacker-news.firebaseio.com/v0/',
  },
});
