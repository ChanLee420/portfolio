import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1'}})
let browser
try{
 browser=await chromium.launch({channel:'chrome'})
 const page=await browser.newPage()
 page.setDefaultTimeout(3000)
 await page.goto(server.resolvedUrls.local[0]); assert(await page.locator('nav a').evaluateAll(as=>as.every(a=>document.querySelector(a.hash))))
 for(const width of [1440,1024,768,390,320]){
  await page.setViewportSize({width,height:850})
  for(const lang of ['KO','EN']){
   await page.getByText(lang,{exact:true}).click()
   await page.evaluate(()=>document.fonts.ready)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   if(lang==='KO' && [1440,390].includes(width))await page.screenshot({path:'dist/'+width+'.png'})
   for(const i of [1,2,3,4,0]){
    await page.locator('.filters button').nth(i).click()
    assert.equal(await page.locator('.row').count(),[8,4,2,1,1][i])
   }
   for(const row of await page.locator('.row').all()){ await row.click(); assert(await page.locator('dialog li').count()>0);assert(await page.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth))
   assert(await page.locator('dialog').isVisible()); for(const part of await page.locator('dialog summary').all()) {await part.click(); assert(await page.locator('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth))}
   await page.keyboard.press('Escape')
   assert(!await page.locator('dialog').isVisible()) }
   if(width<768){
    await page.locator('header button').last().click()
    await page.locator('nav a').first().click()
   }
   await page.evaluate(()=>scrollTo(0,0))
   console.log(width,lang,'OK')
  }
 }
}finally{await browser?.close();server.httpServer.close()}



