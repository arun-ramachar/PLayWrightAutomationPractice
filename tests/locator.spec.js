import { test, expect } from '@playwright/test'


test('locators', async({page})=>{

  await page.goto("https://demoblaze.com/index.html");

  await page.locator('id=login2').click();

  



})