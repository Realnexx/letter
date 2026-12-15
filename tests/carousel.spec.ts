import {test,expect} from '@playwright/test';
test('five scenes pull back, flood and burst; controls wrap and letters remain accessible',async({page})=>{
 await page.setViewportSize({width:1600,height:900});
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/?preview=1');
 await expect(page.locator('#portrait-title')).toHaveAccessibleName('MERRY CHRISTMAS');
 await page.getByRole('button',{name:'Peace and joy',exact:true}).click();
 await expect(page.locator('#portrait-title')).toHaveAccessibleName('PEACE & JOY');
 await expect(page.getByRole('button',{name:'Peace and joy',exact:true})).toBeEnabled();
 await expect(page.getByRole('button',{name:'Peace and joy',exact:true})).toHaveAttribute('aria-pressed','true');
 await page.screenshot({path:'test-results/carousel-red-desktop.png'});
 for(const name of ['Warm wishes','Little wonders','Christmas light']){
  await page.getByRole('button',{name,exact:true}).click();
  await expect(page.getByRole('button',{name,exact:true})).toBeEnabled();
  await expect(page.getByRole('button',{name,exact:true})).toHaveAttribute('aria-pressed','true');
 }
 await page.getByRole('button',{name:'Next Christmas scene',exact:true}).click();
 await expect(page.locator('#portrait-title')).toHaveAccessibleName('MERRY CHRISTMAS');
 await expect(page.getByRole('button',{name:'Christmas magic',exact:true})).toBeEnabled();
 await page.getByRole('button',{name:'Shake the Christmas gift',exact:true}).click();
 expect(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight)).toBe(true);
 await page.getByRole('button',{name:'Unwrap your Christmas',exact:true}).click();
 await expect(page.getByRole('button',{name:'Open your Christmas letter',exact:true})).toBeVisible();
 expect(errors).toEqual([]);
});
for(const [width,height] of [[320,568],[375,812],[844,390],[320,667],[390,844],[768,900],[1600,900]]){
 test(`carousel fits ${width}x${height}, reduced motion and keyboard`,async({page})=>{
  await page.route('**/api/contact',route=>route.fulfill({json:{enabled:true,endpoint:'https://example.invalid'}}));
  await page.setViewportSize({width,height});await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/?preview=1');
  await expect(page.locator('.hero-visit')).toBeVisible();
  await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('.box-front')).toBeInViewport();
  const overlaps=await page.evaluate(()=>{
   const boxes=['#portrait-title','.hero-visit','.scene-description','.scene-selector','.hero-actions','.box-front'].map(selector=>document.querySelector(selector)!.getBoundingClientRect());
   return boxes.some((a,i)=>boxes.slice(i+1).some(b=>a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top));
  });
  expect(overlaps).toBe(false);
  await expect(page.getByRole('button',{name:'Unwrap your Christmas',exact:true})).toBeInViewport();
  const dimensions=await page.evaluate(()=>({height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,innerHeight,innerWidth}));
  expect(dimensions.height).toBeLessThanOrEqual(height);expect(dimensions.width).toBeLessThanOrEqual(width);
  const heading=await page.locator('#portrait-title').boundingBox();expect(heading!.x+heading!.width).toBeLessThanOrEqual(width+5);
  await page.screenshot({path:`test-results/carousel-${width}-${height}.png`});
  await page.locator('#main').focus();await page.keyboard.press('ArrowRight');
  await expect(page.locator('#portrait-title')).toHaveAccessibleName('PEACE & JOY');
  await page.getByRole('button',{name:'Christmas light',exact:true}).click();
  await expect(page.locator('#portrait-title')).toHaveAccessibleName('KEEP THE LIGHT');
 });
}

test('wheel and touch change scenes without scrolling the introduction',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:375,height:812});await page.goto('/?preview=1');
 await page.locator('.carousel-intro').dispatchEvent('wheel',{deltaY:80});
 await expect(page.locator('#portrait-title')).toHaveAccessibleName('PEACE & JOY');
 await page.locator('.carousel-intro').evaluate(element=>{
  const start=new Touch({identifier:1,target:element,clientX:300,clientY:300});
  element.dispatchEvent(new TouchEvent('touchstart',{touches:[start],bubbles:true}));
  const end=new Touch({identifier:1,target:element,clientX:100,clientY:300});
  element.dispatchEvent(new TouchEvent('touchend',{changedTouches:[end],bubbles:true}));
 });
 await expect(page.locator('#portrait-title')).toHaveAccessibleName('WARM WISHES');
 expect(await page.evaluate(()=>scrollY)).toBe(0);
});

test('WebGL gift renders, changes colour and keeps a usable fallback on context loss',async({page})=>{
 await page.setViewportSize({width:375,height:812});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/?preview=1');
 const canvas=page.locator('.parcel-render');
 await expect(canvas).toHaveAttribute('data-ready','true',{timeout:12000});
 await expect(page.locator('.parcel-model')).toBeHidden();
 await page.getByRole('button',{name:'Peace and joy',exact:true}).click();
 await expect(canvas).toHaveAttribute('data-color','#164d3c');
 await canvas.evaluate(el=>el.dispatchEvent(new Event('webglcontextlost',{cancelable:true})));
 await expect(page.locator('.parcel-model')).toBeVisible();
 await page.getByRole('button',{name:'Unwrap your Christmas'}).click();
 await expect(page.getByRole('button',{name:'Open your Christmas letter'})).toBeVisible();
});
