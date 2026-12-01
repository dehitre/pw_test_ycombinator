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


test('Correct post sorting for 100 items', async ({ page }) => {
  const newPage = new NewPage(page);
  let postDateList = [];
  while (postDateList.length < 100){
    const pageItems = await newPage.postTimeList.all();
    for (let item of pageItems){
      if (postDateList.length < 100){
        let postDate = await item.getAttribute('title');
        postDateList.push(new Date(postDate).getTime());
      } else{
        break;
      }
    }
    await newPage.clickMore();
  }
  expect(postDateList.length).toBeGreaterThan(0);
  let prev = postDateList[0];
  let result = true;
  for( let i = 1; i < postDateList.length; i++){
    expect(Number.isNaN(postDateList[i])).toBe(false);
    if (prev < postDateList[i]){
      result = false;
    }
    prev = postDateList[i];
  }
  expect(result).toBeTruthy();
});