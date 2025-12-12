import { test, expect, firefox } from '@playwright/test';

test('pencarian', async ({ page }) => {
  await page.goto('https://indonesiaindicator.com/home');
  await page.waitForSelector('nav'); 
  await page.locator('a[navigate="careers"]').first().click();

  const search = page.locator("input[placeholder='Search Job...']");
  await search.fill('AI');
  await page.keyboard.press('Enter');

  //cihuyy
  const items = page.locator(".card");
  await expect(items).toBeVisible();

  console.log('Berhasil - Search result item count: ', await items.count());
})



