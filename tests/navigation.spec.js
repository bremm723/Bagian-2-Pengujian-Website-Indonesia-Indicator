import { test, expect } from '@playwright/test';

test('navigasi dan sub menu', async ({ page }) => {
  await page.goto('https://indonesiaindicator.com/home');
  await page.waitForSelector('nav'); 

//Sub Menu
await page.locator("div[id='accordion-container-piramida'] div:nth-child(1) div:nth-child(1) span:nth-child(1)").first().click();
await page.waitForTimeout(1000);
console.log('Berhasil - title: ', await page.title());

await page.locator("div[class='col-lg-5 col-md-6'] div:nth-child(2) div:nth-child(1)").first().click();
await page.waitForTimeout(1000);
console.log('Berhasil - title: ', await page.title());

await page.locator("div[class='col-lg-5 col-md-6'] div:nth-child(3) div:nth-child(1)").first().click();
await page.waitForTimeout(1000);
console.log('Berhasil - title: ', await page.title());

//navbar navigasi dengan locator <a>
  await page.locator('a[navigate="who-we-are"]').first().click();
  await page.waitForTimeout(1000);
  console.log('Berhasil - title: ', await page.title());

  await page.locator('a[navigate="strategic-framework"]').first().click();
  await page.waitForTimeout(1000);
  console.log('Berhasil - title: ', await page.title());

//navbar navigasi dengan locator css
  await page.locator("div[class='max-w-7xl mx-auto'] li:nth-child(3) a:nth-child(1)").first().click();
  await page.waitForTimeout(1000);
  console.log('Berhasil - title: ', await page.title());

  await page.locator("div[class='max-w-7xl mx-auto'] li:nth-child(4) a:nth-child(1)").first().click();
  await page.waitForTimeout(1000);
  console.log('Berhasil - title: ', await page.title());

  await page.locator("div[class='max-w-7xl mx-auto'] li:nth-child(5) a:nth-child(1)").first().click();
  await page.waitForTimeout(1000);
  console.log('Berhasil - title: ', await page.title());

  await page.locator("div[class='max-w-7xl mx-auto'] li:nth-child(6) a:nth-child(1)").first().click();
  await page.waitForTimeout(1000);
  console.log('Berhasil - title: ', await page.title());
  


  //tampilkan hasil test
  
})

