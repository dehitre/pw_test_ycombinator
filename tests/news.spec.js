import { test, expect } from '@playwright/test';
import { NewPage } from '../pages/new_page';

test.beforeEach(async ({ page }) => {
  await page.goto('/newest');
});


test('Correct post sorting', async ({ page }) => {
  const newPage = new NewPage(page);
  let postDateList = await newPage.getDates();
  for (let i = 0; i < 2; i++){
    await newPage.clickMore();
    const pageArray = await newPage.getDates();
    postDateList.push(...pageArray);
  }
  expect(postDateList.length).toBeGreaterThan(0);
  let prev = postDateList[0];
  for( let i = 1; i < postDateList.length; i++){
    expect(Number.isNaN(postDateList[i])).toBe(false);
    expect(prev).toBeGreaterThanOrEqual(postDateList[i]);
    prev = postDateList[i];
  }
});