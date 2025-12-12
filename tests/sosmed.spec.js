import { test, expect } from '@playwright/test';
import { domainToASCII } from 'node:url';

test('sosial media', async ({ page }) => {
  await page.goto('https://indonesiaindicator.com/home');
  await page.waitForSelector('nav');   
//sosmed 1 instagram
const [IGpage] = await Promise.all([
  page.context().waitForEvent('page'),
  page.locator("div[class='py-5 px-10'] a:nth-child(1) svg").first().click()
]);
await IGpage.waitForLoadState('domcontentloaded');



//sosmed 2 X
const [Xpage] = await Promise.all([
  page.context().waitForEvent('page'),
  page.locator("div[class='py-5 px-10'] a:nth-child(2) svg").first().click()
]);
await Xpage.waitForTimeout(1000);


//sosmed 3 Linkedin
const [Linkedinpage] = await Promise.all([
  page.context().waitForEvent('page'),
  page.locator("div[class='py-5 px-10'] a:nth-child(3) svg").first().click()
]);
await Linkedinpage.waitForLoadState('domcontentloaded');

await Xpage.waitForTimeout(8000);
console.log('Berhasil - Membuka : ', await IGpage.title());
console.log('Berhasil - Membuka : ', await Xpage.title());
console.log('Berhasil - Membuka : ', await Linkedinpage.title());

})

