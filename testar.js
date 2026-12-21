const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {pathToFileURL}=require('url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [name,width,height] of [['desktop',1920,1080],['tablet',768,1024],['mobile',390,844]]){
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(!r.url().startsWith('file:')) errors.push(r.url())})
 await p.goto(pathToFileURL(process.cwd()+'/publico/index.html').href)
 await p.evaluate(()=>document.fonts.ready)
 const shot=async id=>{await p.waitForTimeout(200);await p.screenshot({path:'apresentacao/screenshots/'+id+'.png'})}
 await shot(name)
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 if(width<1000){
 await p.click('#menu')
 assert(await p.isVisible('nav'))
 if(name==='mobile')await shot('menu')
 await p.keyboard.press('Escape')
 assert(!await p.isVisible('nav'))
 }
 for(const id of ['atendimento','areas','contato']){
 await p.locator('#'+id).evaluate(el=>el.scrollIntoView())
 if(name==='mobile')await shot(id)
 }
 await p.click('.float')
 assert(await p.isVisible('dialog'))
 await p.keyboard.press('Escape')
 assert(!await p.locator('form').evaluate(f=>f.checkValidity()))
 await p.fill('input:first-of-type:not([type])','Teste')
 await p.fill('[type=email]','teste@example.org')
 await p.fill('textarea','Exemplo')
 await p.click('form button')
 assert.match(await p.innerText('[role=status]'),/válidos/)
 for(const sel of ['article summary','#duvidas summary']){
 const el=p.locator(sel).first()
 await el.focus();await p.keyboard.press('Enter')
 assert(await el.evaluate(e=>e.parentElement.open))
 }
 await p.click('a[href="privacidade.html"]')
 assert(await p.isVisible('.privacy h1'))
 assert.deepEqual(errors,[])
 console.log(name,'OK')
 await p.close()
 }
 }finally{await b.close()}
})()
