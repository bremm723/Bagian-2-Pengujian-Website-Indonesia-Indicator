import { test, expect, firefox } from '@playwright/test';

test('filter search', async ({ page }) => {
  await page.goto('https://indonesiaindicator.com/home');
  await page.waitForSelector('nav'); 
  await page.locator('a[navigate="careers"]').first().click();
  await page.locator('select.dropdown-style.w-full').first().selectOption('AI Researcher');

  //cihuyy
  const items = page.locator(".card");
  await expect(items).toBeVisible();

  console.log('Berhasil - Search result item count: ', await items.count());
  
})