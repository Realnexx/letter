import {test,expect} from '@playwright/test';

test.beforeEach(async({page})=>{
 await page.addInitScript(()=>{
  const elements:HTMLMediaElement[]=[];(window as unknown as {musicProbe:HTMLMediaElement[]}).musicProbe=elements;
  const original=HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play=function(){if(!elements.includes(this))elements.push(this);return original.call(this);};
 });
});
const playingMusic=(page:import('@playwright/test').Page)=>page.evaluate(()=>(window as unknown as {musicProbe:HTMLMediaElement[]}).musicProbe.filter(a=>a.src.includes('/audio/music/')&&!a.paused).map(a=>a.src));
test('Christmas music continues through letters and respects the music switch',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 await page.getByRole('button',{name:'Open the Christmas gift',exact:true}).click();
 await expect.poll(()=>playingMusic(page),{timeout:15000}).toHaveLength(1);
 const saved=await page.evaluate(()=>(window as unknown as {musicProbe:HTMLMediaElement[]}).musicProbe.find(a=>a.src.includes('/audio/music/')&&!a.paused)!.currentTime);
 await page.getByRole('button',{name:'Open your Christmas letter'}).click();
 await expect(page.locator('#letter-title')).toBeVisible();
 await expect.poll(()=>playingMusic(page),{timeout:15000}).toHaveLength(1);

 expect(await playingMusic(page)).toHaveLength(1);
 await page.getByRole('button',{name:'Return to the Christmas introduction',exact:true}).click();
 await expect.poll(()=>playingMusic(page),{timeout:15000}).toHaveLength(1);
 expect(await page.evaluate(()=>(window as unknown as {musicProbe:HTMLMediaElement[]}).musicProbe.find(a=>a.src.includes('/audio/music/')&&!a.paused)!.currentTime)).toBeGreaterThanOrEqual(saved);
 await page.getByRole('button',{name:'Sound settings',exact:true}).click();
 await page.getByLabel('Background music',{exact:true}).uncheck();
 await expect.poll(()=>playingMusic(page),{timeout:15000}).toHaveLength(0);
 await page.getByLabel('Background music',{exact:true}).check();
 await expect.poll(()=>playingMusic(page),{timeout:15000}).toHaveLength(1);
});
test('Christmas track repeats after its end',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Open the Christmas gift',exact:true}).click();
 await expect.poll(async()=> (await playingMusic(page))[0] || '',{timeout:15000}).toContain('jingle-bells-calm.mp3');
 await page.evaluate(()=>{const a=(window as unknown as {musicProbe:HTMLMediaElement[]}).musicProbe.find(a=>a.src.includes('/audio/music/')&&!a.paused)!;a.currentTime=a.duration-.1;});
 await expect.poll(()=>page.evaluate(()=>(window as unknown as {musicProbe:HTMLMediaElement[]}).musicProbe.find(a=>a.src.includes('/audio/music/')&&!a.paused)?.currentTime ?? 999),{timeout:10000}).toBeLessThan(3);
 expect(await playingMusic(page)).toHaveLength(1);
});
