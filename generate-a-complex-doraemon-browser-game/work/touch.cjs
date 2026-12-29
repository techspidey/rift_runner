const {chromium}=require('playwright');(async()=>{
let b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-first-run','--disable-background-networking']});
try {
let p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERROR',e));p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
let snap=async name=>p.screenshot({path:'work/'+name+'.jpg',quality:90});
await p.route('http://127.0.0.1:4173/**',async r=>{let url=new URL(r.request().url());let path='rift-runners/dist/'+(url.pathname==='/'?'index.html':url.pathname.slice(1));if(require('fs').existsSync(path))await r.fulfill({path});else await r.fulfill({status:404})});
await p.goto(require('url').pathToFileURL(require('path').resolve('outputs/Rift-Rush.html')).href);await p.waitForFunction(()=>window.ready||typeof ready!=='undefined'&&ready,null,{timeout:6000});

p.setDefaultTimeout(4500);
await snap('landscape');
await p.tap('[data-action=guide]');await snap('touchguide');await p.tap('#dialog .gold');
await p.tap('#start');await p.waitForTimeout(100);await snap('touchplay');
await p.tap('[data-key=jump]');await p.waitForTimeout(130);console.log('Touch jumped',await p.evaluate(()=>game.p.y));
await p.tap('[data-key=skill]');await p.waitForTimeout(100);console.log('Shield',await p.evaluate(()=>game.p.skill));
await p.tap('#pause');await p.tap('#dialog [data-action=levels]');await snap('touchlevels');await p.tap('[data-action=lab]');await snap('touchlab');await p.tap('#dialog .gold');await p.tap('.card');await snap('touchbrief');
await p.setViewportSize({width:393,height:852});await p.tap('[data-action=launch]');await snap('touchtall')
}finally{await b.close()}})().catch(e=>{console.log(e);process.exitCode=1})
