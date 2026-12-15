import {test,expect} from '@playwright/test';
for(const width of [320,390,768,1440]){
 test(`Christmas introduction ${width}`,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  await expect(page.locator('#portrait-title')).toContainText('CHRISTMAS');
  await expect(page.locator('.gift-parcel')).toBeVisible();
  await expect(page.locator('.portrait-intro img')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('Kimberly');
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:`test-results/christmas-${width}.png`,fullPage:true});
  await page.getByRole('button',{name:'Open the Christmas gift',exact:true}).click();
  await expect(page.getByRole('button',{name:'Open your Christmas letter',exact:true})).toBeVisible();
 });
}
