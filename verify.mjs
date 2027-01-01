import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1'}})
let browser
try{
 browser=await chromium.launch({channel:'chrome'})
 const page=await browser.newPage()
 page.setDefaultTimeout(3000)
 await page.goto(process.env.PORTFOLIO_URL||server.resolvedUrls.local[0]); assert(await page.locator('nav a').evaluateAll(as=>as.every(a=>document.querySelector(a.hash))))
 for(const width of [1440,1024,768,390,320]){
  await page.setViewportSize({width,height:850})
  for(const lang of ['KO','EN']){
   await page.getByText(lang,{exact:true}).click()
   await page.evaluate(()=>document.fonts.ready)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   if(lang==='KO' && [1440,390].includes(width))await page.screenshot({path:'dist/'+width+'.png'})
   for(const i of [1,2,3,4,5,0]){
    await page.locator('.filters button').nth(i).click()
    assert.equal(await page.locator('.row').count(),[10,4,2,1,1,2][i])
    assert.equal(Number(await page.locator('#Projects sup').innerText()),await page.locator('.row').count())
    if(i===5){
     assert.deepEqual(await page.locator('.row strong').allTextContents(),['Potenup Traffic Simulation','Home Automation (2017 STEAM R&E)'])
     for(const [idx,row] of (await page.locator('.row').all()).entries()){
      await row.click()
      const dialog=page.locator('dialog[aria-labelledby=detail]')
      assert((await dialog.innerText()).includes(lang==='KO'?'연구·시뮬레이션':'Research & Simulation'))
      assert((await dialog.innerText()).includes((lang==='KO'?['차량 제어','수면 판별']:['Vehicle control','sleep detection'])[idx]))
      assert.equal(await dialog.locator('a').count(),1)
      await dialog.locator('button').click()
     }
    }
   }
   for(const row of await page.locator('.row').all()){ await row.click(); assert(await page.locator('dialog li').count()>0);assert(await page.locator('dialog[aria-labelledby=detail]').evaluate(d=>d.scrollWidth<=d.clientWidth))
   assert(await page.locator('dialog[aria-labelledby=detail]').isVisible()); for(const part of await page.locator('dialog summary').all()) {await part.click(); assert(await page.locator('dialog[aria-labelledby=detail]').evaluate(d=>d.scrollWidth<=d.clientWidth))}
   assert(await page.locator('dialog a').evaluateAll(as=>as.every(a=>a.protocol==='https:'&&a.target==='_blank'&&a.rel.includes('noreferrer'))))
   if(await page.locator('#detail').innerText()==='OBSChzzk'){
    assert.equal(await page.locator('details a').count(),6)
    assert((await page.locator('article').innerText()).includes(lang==='KO'?'민트색':'mint for CHZZK'))
    assert.equal(await page.locator('.projectLogo').count(),2)
    await page.locator('.projectLogo').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())))
   }
   const expected={OBSChzzk:5,'NRNR Portfolio':2,event_package:1,'세상에 한 획을 그을':1}
   const count=expected[await page.locator('#detail').innerText()]??0
   const thumbs=page.locator('.screens button')
   assert.equal(await thumbs.count(),count)
   if(count){
    for(const [i,thumb] of (await thumbs.all()).entries()){
     await thumb.click()
     const viewer=page.locator('.viewer')
     assert(await viewer.isVisible())
     const pic=viewer.locator('img')
     await pic.evaluate(img=>img.decode())
     assert.equal(await pic.getAttribute('alt'),await thumb.locator('img').getAttribute('alt'))
     assert.equal(/[가-힣]/.test(await pic.getAttribute('alt')),lang==='KO')
     assert.equal(await viewer.locator('span').innerText(),await thumb.innerText())
     const masked=/\/(ping|event-package-customer-admin|nrnr-gallery)\.png$/.test(await pic.getAttribute('src'))
     assert.equal(await thumb.locator('.maskNote').count(),Number(masked))
     assert.equal(await viewer.locator('.maskNote').count(),Number(masked))
     if(masked)assert.match(await viewer.locator('.maskNote').innerText(),lang==='KO'?/가렸습니다/:/masked/)
     assert(await viewer.evaluate(d=>d.scrollWidth<=d.clientWidth))
     assert(await pic.evaluate(img=>img.naturalWidth>0&&img.width<=img.parentElement.clientWidth+1))
     await viewer.locator('[aria-pressed]').click()
     assert(await pic.evaluate(img=>img.width===img.naturalWidth))
     if(i%2)await viewer.locator('button').last().click()
     else await page.keyboard.press('Escape')
     assert(!await viewer.isVisible())
     assert(await page.locator('#detail').isVisible())
    }
   }
   await page.keyboard.press('Escape')
   assert(!await page.locator('dialog[aria-labelledby=detail]').isVisible()) }
   if(width<768){
    await page.locator('header button').last().click()
    await page.locator('nav a').first().click()
   }
   await page.evaluate(()=>scrollTo(0,0))
   console.log(width,lang,'OK')
  }
 }
}finally{await browser?.close();server.httpServer.close()}
