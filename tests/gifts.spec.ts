import { test,expect } from '@playwright/test';
import { messages } from '../src/data/messages';

for (const [index,message] of messages.entries()) {
 test(`Gift ${index+1} opens ${message.title} with matching stationery`,async({page})=>{
  await page.setViewportSize({width:375,height:812});
  const animated=index===2;
  await page.emulateMedia({reducedMotion:animated?'no-preference':'reduce'});
  await page.goto('/?preview=1');
  await page.getByRole('button',{name:`Gift ${index+1} of 5`}).click();
  const active=page.locator('.scene-option[aria-pressed=true]');
  await expect(active).toHaveAccessibleName(`Gift ${index+1} of 5`);
  const wrap=await active.evaluate(el=>getComputedStyle(el).getPropertyValue('--mini-color').trim());
  const rgb=await active.evaluate(el=>getComputedStyle(el.querySelector('.mini-gift')!).backgroundColor);
  await page.getByRole('button',{name:'Open the Christmas gift'}).click();
  await expect(page.locator('.welcome-heading')).toContainText(message.title);
  await expect(page.locator('.envelope')).toHaveCSS('--wrap',wrap);
  if(animated)await expect(page.locator('.envelope-render')).toHaveAttribute('data-ready','true');
  await page.screenshot({path:`tmp/envelope-${index}.png`});
  await page.locator('.envelope').click();
  await expect(page.locator('#letter-title')).toHaveText(message.title,{timeout:10000});
  await expect(page.locator('.letter-paper')).toHaveCSS('border-top-color',rgb);
  if(animated)await expect(page.locator('.page-render')).toBeHidden();
  await page.screenshot({path:`tmp/paper-${index}.png`});
  if(index===3){
   await page.getByRole('button',{name:'Next letter'}).click();
   await expect(page.locator('#letter-title')).toHaveText(messages[4].title);
   await expect(page.locator('.letter-paper')).not.toHaveCSS('border-top-color',rgb);
  }
 });
}
