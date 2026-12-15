import {test,expect} from '@playwright/test';
import {messages} from '../src/data/messages';
test('all Christmas letters have no recordings or narration controls',async({page})=>{
 expect(messages.every(message=>message.audio===null)).toBe(true);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await page.getByRole('button',{name:'Open the Christmas gift',exact:true}).click();
 await page.getByRole('button',{name:'Open your Christmas letter',exact:true}).click();
 for(let i=0;i<5;i++){
  await expect(page.locator('#letter-title')).toHaveText(messages[i].title);
  await expect(page.locator('.audio-player')).toHaveCount(0);
  if(i<4) await page.getByRole('button',{name:'Next letter',exact:true}).click();
 }
});
