const {chromium}=require('playwright');(async()=>{
let b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-first-run','--disable-background-networking']});
try {
let p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERROR',e));p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
let snap=async name=>p.screenshot({path:'work/'+name+'.jpg',quality:90});
await p.route('http://127.0.0.1:4173/**',async r=>{let url=new URL(r.request().url());let path='rift-runners/dist/'+(url.pathname==='/'?'index.html':url.pathname.slice(1));if(require('fs').existsSync(path))await r.fulfill({path});else await r.fulfill({status:404})});
await p.goto(require('url').pathToFileURL(require('path').resolve('outputs/Rift-Rush.html')).href);await p.waitForFunction(()=>window.ready||typeof ready!=='undefined'&&ready,null,{timeout:6000});

p.setDefaultTimeout(3000);
await p.click('#start'); await p.waitForTimeout(140);await snap('offplay');
await p.keyboard.down('d');await p.keyboard.press('Space');await p.waitForTimeout(200);
console.log('Jumping',await p.evaluate(()=>[game.p.x,game.p.y,game.p.vy]));await p.keyboard.up('d');
await p.keyboard.press('Escape');await p.click('#dialog [data-action=guide]');await p.click('#dialog .gold');await p.click('#dialog [data-action=levels]');
await p.click('[data-action=lab]');await p.click('[data-action=assist]');await snap('lab');await p.click('#dialog .gold');
await p.click('[data-action=home]');await p.setViewportSize({width:393,height:852});await snap('phone2');
await p.setViewportSize({width:1280,height:720});
console.log('Campaign',await p.evaluate(()=>{
 let info=[];
 for(let i=0;i<6;i++){
   launch(i);
   let a=game.terrain.find(a=>a.f==='c');
   checkpointAt(game,a);
   game.p.hp=1;hurt();if(panel!=='lost')throw Error('game over');
   action('retry');if(game.p.on!==a.id)throw Error('midpoint restart');
   beginBoss(game);game.intro=0;game.p.hp=1;hurt();action('retry');
   if(!game.arena||!game.boss||game.p.hp!==game.max)throw Error('boss restart');
   held.add('fire');
   let seen=false;
   for(let j=0;j<120*65&&!panel;j++){
    if(game.p.cool===0&&game.time>1.45)press.add('skill');
    if(j%163===0)press.add('jump'); if(j%250===0)press.add('dash');
    simulate(1/120);
    if(j%90===0)draw();
    if(game.boss.phase===2)seen=true
   }
   info.push([i+1,panel,game.p.hp,seen,progress(),saved.gear]);
   if(panel!=='won')throw Error('failed on '+(i+1))
   if(i<5){action('next');if(chosen!==i+1)throw Error('next')}
 }
 return info
}));
await snap('final');
await p.reload();await p.waitForFunction(()=>ready);console.log('Save loaded',await p.evaluate(()=>[progress(),saved.gear,saved.assist]));
await p.click('#start');await p.click('[data-id="5"]');await p.click('[data-action=launch]');
await p.evaluate(()=>{beginBoss(game);game.intro=0;for(let i=0;i<300;i++)simulate(1/120);draw()});await snap('finalboss')
}finally{await b.close()}})().catch(e=>{console.log(e);process.exitCode=1})
