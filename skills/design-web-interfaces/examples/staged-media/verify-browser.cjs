const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{
const browser=await chromium.launch({...(process.env.CHROME_BIN ? {executablePath:process.env.CHROME_BIN} : {})});
try {
for(const width of [320,1280]){
 const page=await browser.newPage({viewport:{width,height:900}});
 const errors=[];page.on('pageerror',err=>errors.push(err.message));
 await page.goto('http://127.0.0.1:8764');
 const button=page.locator('#play');
 const metric=()=>page.locator('#steps li').evaluateAll(el=>el.map(e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height]}));
 const before=await metric();
 assert.equal(await page.locator('[aria-current=step]').count(),0);
 await button.focus();await page.keyboard.press('Enter');
 assert.equal(await page.locator('[aria-current=step]').count(),1);
 assert.deepEqual(await metric(),before);
 await button.click();await page.waitForTimeout(1750);
 assert.equal(await page.locator('#stage').textContent(),'1 / 3　停止中');
 await button.click();
 await page.waitForFunction(()=>document.querySelector('#stage').textContent==='再生終了',null,{timeout:8000});
 await page.waitForTimeout(1750);
 assert.equal(await page.locator('#stage').textContent(),'再生終了');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
 assert.equal(await page.locator('svg[role=img]').count(),3);
 assert.equal(await page.locator('#comparison path[marker-end]').count(),2);
 assert.deepEqual(errors,[]);
 await page.close();
}
const reduced=await browser.newPage({reducedMotion:'reduce'});
await reduced.goto('http://127.0.0.1:8764');
assert.equal(await reduced.locator('#play').isVisible(),false);
assert.equal(await reduced.locator('#steps li:visible').count(),3);
const plain=await browser.newPage({javaScriptEnabled:false});
await plain.goto('http://127.0.0.1:8764');
assert.equal(await plain.locator('#steps li:visible').count(),3);
assert.equal(await plain.locator('figure:visible').count(),3);
console.log('Chromium 320px and 1280px: keyboard start, stable geometry, pause/resume, no loop, no overflow. Reduced motion and JavaScript-off fallback verified.');
} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
