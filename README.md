# HackerNews API Acceptance Tests

This project contains automated API tests for the HackerNews public API using Playwright.

## Setup
Install dependencies:

### 1. Clone the repository

### 2. Install dependencies
Make sure Node.js is installed, then run:
npm install

### 3. Run all tests
npx playwright test

### 4. (Optional) Run tests with detailed output
npx playwright test --verbose

### 5. (Optional) Run a specific test file
npx playwright test tests/top-stories.spec.js

---

## What’s Covered

1. Retrieving top stories using the Top Stories API  
2. Using the top stories list to fetch details of the current top story  
3. Fetching the first comment of the top story  
4. Handling edge cases such as missing comments or deleted items  

---

## Tech Stack

- JavaScript  
- Playwright Test Runner (API testing mode)  
- Node.js  

---

## Project Structure
