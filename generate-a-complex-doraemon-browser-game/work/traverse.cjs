const fs=require('fs');
const src=fs.readFileSync('rift-runners/dist/game.js','utf8');
global.document={querySelectorAll:()=>[]};global.sfx=()=>{};
eval(src+`
function openPanel(k){panel=k}
for(let level=0;level<6;level++){
 const def=worlds[level];
 let finishes=0;
 for(let k=0;k<2;k++){
  panel='';saved.gear=k; saved.assist=false;
  let g=build(level),p=g.p;
  let launchTime=-99,latest=0,target=1,fails=0;
  held.add('fire');held.add('right');
  for(let i=0;i<120*70&&!panel&&!g.arena;i++){
   if(p.y>=600){fails++;launchTime=-99}
   if(p.on>=0){
    held.add('right');
    let a=g.terrain[p.on];
    latest=p.on;
    let ahead=g.terrain.find(o=>o.x>p.x+10&&!o.upper);
    if(ahead)target=ahead.id;
    if(a.x+a.w-p.x<37||(a.f==='s'||a.f==='v')&&a.x+a.w/2-p.x<91&&a.x+a.w/2-p.x>27){
     press.add('jump');launchTime=g.time;
    }
   }else{
    if(g.time-launchTime>.36&&p.extra)press.add('jump');
    let dest=g.terrain[target];
    if(p.x>dest.x+dest.w*.31-23)held.delete('right');else held.add('right');
   }
   if(p.cool<=0&&p.x>1700)press.add('skill');
   simulate(1/120);
  }
  console.log(level+1,'Gear',k,'arena',g.arena,'time',g.time.toFixed(1),'falls',fails,'star',g.stars,'platform',latest,'hp',p.hp);
  if(g.arena)finishes++;
 }
 if(!finishes)console.log('check',level);
}
`)
