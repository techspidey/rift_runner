const {chromium}=require('playwright');(async()=>{
let b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-first-run','--disable-background-networking']});
try {
let p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERROR',e));p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
let snap=async name=>p.screenshot({path:'work/'+name+'.jpg',quality:90});
await p.route('http://127.0.0.1:4173/**',async r=>{let url=new URL(r.request().url());let path='rift-runners/dist/'+(url.pathname==='/'?'index.html':url.pathname.slice(1));if(require('fs').existsSync(path))await r.fulfill({path});else await r.fulfill({status:404})});let res=await p.goto('http://127.0.0.1:4173/');console.log(res.status());await p.waitForFunction(()=>window.ready||typeof ready!=='undefined'&&ready,null,{timeout:6000});

await snap('title');await p.click('[data-action=levels]');await snap('levels');
await p.click('.card');await snap('brief');await p.click('[data-action=launch]');await p.waitForTimeout(250);await snap('play');
await p.keyboard.down('KeyD');await p.keyboard.down('KeyJ');await p.waitForTimeout(1350);await p.keyboard.press('Space');await p.waitForTimeout(350);await snap('test');await p.keyboard.up('KeyD');await p.keyboard.up('KeyJ');
await p.evaluate(()=>{beginBoss(game);game.intro=0;});await p.waitForTimeout(250);await snap('boss');
await p.keyboard.press('Escape');await snap('pause');
await p.click('#dialog [data-action=levels]');await p.click('[data-action=home]');
await p.setViewportSize({width:393,height:852});await snap('phone');await p.click('[data-action=levels]');await snap('phlevels');await p.click('.card');await snap('phbrief')}finally{await b.close()}})().catch(e=>{console.log(e);process.exitCode=1})

