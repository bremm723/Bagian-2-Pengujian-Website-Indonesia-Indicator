import { test, expect, firefox } from '@playwright/test';

test('test negatif input', async ({ page }) => {
  await page.goto('https://indonesiaindicator.com/home');
  await page.waitForSelector('nav'); 
  await page.locator('a[navigate="careers"]').first().click();

  const search = page.locator("input[placeholder='Search Job...']");
  await search.fill('abcdefghijklmnop');
  await page.keyboard.press('Enter');


  //cihuyy
  const noResult = page.locator('text=No jobs found matching your search criteria.');
  const message = await noResult.innerText();
  console.log('Berhasil - Search result item count: ', message);
})



