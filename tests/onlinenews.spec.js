import { test, expect } from '@playwright/test';

test('berita online', async ({ page }) => {
  await page.goto('https://indonesiaindicator.com/home');
  await page.waitForSelector('nav'); 

  await page.locator('a[navigate="news"]').first().click();
  await page.waitForTimeout(500);
  console.log('title: ', await page.title());

const [Newspage] = await Promise.all([
  page.context().waitForEvent('page'),
  page.locator(".w-100.rounded-lg").first().click()
]);
await Newspage.waitForTimeout(6000);
console.log('Berhasil - Membuka : ', await Newspage.title());
await Newspage.close();

})

