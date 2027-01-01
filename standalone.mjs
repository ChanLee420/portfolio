import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright-core'
const read=p=>fs.readFileSync('dist/'+p,'utf8')
const html=read('index.html').replace(/<script[^>]*src="([^"]+)"><\/script>/,(_,p)=>'<script type="module">'+read(p).replaceAll('</script','<\\/script')+'</script>').replace(/<link[^>]*href="([^"]+)">/,(_,p)=>'<style>'+read(p).replace(/url\(([^)]*woff2)\)/g,(_,file)=>'url(data:font/woff2;base64,'+fs.readFileSync('dist/assets/'+file.split('/').pop()).toString('base64')+')')+'</style>')
const embedded=html.replace(/\.\/(?:obschzzk|gallery)\/[\w-]+\.(png|webp)/g,(path,type)=>
 'data:image/'+type+';base64,'+fs.readFileSync('dist/'+path).toString('base64'))
fs.writeFileSync('preview.html',embedded)
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage()
 await page.goto(pathToFileURL('preview.html').href)
 await page.locator('.row').nth(1).click({timeout:4000})
 await page.locator('.screens img,.projectLogo').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())))
 await page.screenshot({path:'dist/detail.png'})
}finally{await browser.close()}
