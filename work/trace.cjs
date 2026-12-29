const fs=require('fs');
const src=fs.readFileSync('rift-runners/dist/game.js','utf8');
global.document={querySelectorAll:()=>[]};
global.sfx=()=>{};
eval(src+`
function openPanel(k){panel=k}
for(let level=0;level<1;level++){
 let def=worlds[level];
 console.log('TEST',level+1,def.name);
 let g=build(level);
 for(let star of g.items.filter(x=>x.kind==='star')){
   let a=g.terrain[star.i];let under=g.terrain.filter(p=>!p.upper&&p.x<=a.x+a.w*.5&&p.x+p.w>=a.x+a.w*.5);
   if(a.upper) console.log('star jump',under.map(p=>p.y-a.y))
 }
 for(let mode of ['casual']){
  panel='';saved.assist=mode==='assist';saved.gear=level===0?0:level<3?1:level<5?2:3;
  let g=build(level),p=g.p;
  held.add('right');held.add('fire');
  let jumpAt=-10,last=0,falls=0;
  for(let frame=0;frame<9000&&!panel&&!g.arena;frame++){
    if(p.on>=0){
      let a=g.terrain[p.on];
      if(a.x+a.w-p.x<48||a.f==='s'&&a.x+a.w/2-p.x<94&&a.x+a.w/2-p.x>30){
       press.add('jump');jumpAt=g.time
      }
      last=p.on;
    }else if(g.time-jumpAt>.34&&p.extra&&p.vy>-150){
     press.add('jump');jumpAt=999
    }
    if(mode!=='casual'&&p.cool===0&&p.x>1680)press.add('skill');
    if(p.y>599)falls++;if(frame%12===0&&frame<440)console.log(g.time.toFixed(2),p.x.toFixed(2),p.y.toFixed(2),p.vy.toFixed(2),p.on,p.extra)
    simulate(1/120)
  }
  console.log('route',mode,'arena',g.arena,'hp',p.hp,'reached',last,'falls',falls,'stars',g.stars);
  if(!g.arena){panel='';beginBoss(g)}
  held.delete('right');held.add('fire');
  let start=g.time;
  for(let frame=0;frame<9000&&!panel;frame++){
   if(mode!=='casual'){
    if(p.cool===0&&g.time-start>1.4)press.add('skill');
    if(frame%163===0)press.add('jump');
    if(frame%250===0)press.add('dash')
   }
   simulate(1/120)
  }
  console.log('boss',mode,panel,'hp',p.hp,'boss HP',g.boss.hp,'time',Math.round(g.time-start),'cycles',g.boss.cycle)
 }
}
`)

