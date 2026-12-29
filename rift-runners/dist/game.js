'use strict';
// Terrain segments are [width, height from top, gap before, feature].
// x/y move a platform, s marks spikes, v a vent, c a checkpoint.
const worlds=[
 {name:'Sky Ruins',boss:'King Thorn',line:'King Thorn ripped the power core from the sky gardens. Chase him across the broken islands.',tip:'Jump over the red charge line or dash straight through him.',color:'#8def49',soil:['#9afa42','#45bd3a','#196358','#935447','#593854','#32254a'],
 route:[[680,432],[230,381,72],[305,324,80],[270,416,105],[235,366,90,'s'],[390,412,85,'c'],[192,334,105],[180,275,90],[245,386,105],[185,334,118,'x'],[255,405,110,'s'],[180,330,103],[250,396,115]],
 up:[[0,295,215],[3,239,148],[5,267,148],[8,205,175],[10,238,142]],
 stars:[[3,1],[6,0],[10,1]],mobs:[[0,0],[2,0],[3,1],[5,0],[7,1],[8,0],[10,1],[12,0]]},
 {name:'Aqua Vault',boss:'Admiral Ink',line:'The admiral has flooded the vault. Low gravity lets Bolt stay airborne longer here.',tip:'Watch for bubble volleys and homing torpedoes. Break torpedoes with your blaster.',color:'#40f4fc',soil:['#97fcf9','#2cdddd','#206984','#38609c','#273378','#181853'],
 route:[[510,414],[205,328,132],[210,235,151,'y'],[300,387,135,'s'],[188,305,130],[222,380,160,'x'],[360,320,138,'c'],[210,410,140,'s'],[180,306,152,'y'],[205,229,132],[238,369,155],[185,303,152,'x'],[200,405,147],[250,318,130]],
 up:[[0,258,145],[3,192,130],[5,211,142],[7,240,168],[10,187,151],[12,222,174]],
 stars:[[2,0],[5,1],[12,1]],mobs:[[0,0],[1,1],[3,0],[4,2],[6,1],[7,0],[9,2],[10,1],[12,0],[13,1]]},
 {name:'Sun Temple',boss:'Sol Anubis',line:'A stolen sun core powers the temple trap network. Cross the sandstone lifts before the beams strike.',tip:'Move off the thin golden warning lines. A thick sunbeam follows each one.',color:'#ffbf40',soil:['#fff280','#ffad44','#ca6336','#a34b38','#763353','#412354'],
 route:[[550,434],[215,354,108],[172,281,116,'y'],[283,392,139,'v'],[220,326,142],[200,241,99],[295,372,100,'s'],[388,410,95,'c'],[180,325,105,'y'],[163,253,119],[270,363,123,'v'],[172,295,141,'x'],[190,403,124],[209,313,129],[245,378,118,'v']],
 up:[[0,280,145],[3,235,135],[6,197,157],[7,279,136],[10,199,170],[12,245,131],[14,226,150]],
 stars:[[3,1],[6,1],[13,0]],mobs:[[0,0],[1,2],[3,1],[4,0],[5,2],[6,1],[8,1],[9,2],[11,1],[12,0],[13,2],[14,1]]},
 {name:'Frost Spire',boss:'Lady Boreal',line:'The spire has frozen mid-flight. Ice has little grip, so use short steps to land each jump.',tip:'Avoid the falling ice shards. Face the blizzard and dash against the wind.',color:'#9aedff',soil:['#f5ffff','#8df3ff','#368bcb','#395ba5','#303a81','#1a2354'],
 route:[[505,407],[180,339,130,'x'],[223,261,124],[238,397,124,'s'],[172,312,149,'y'],[211,235,120],[207,353,127,'x'],[320,408,113,'c'],[230,332,135,'s'],[155,255,140,'x'],[200,364,142,'y'],[170,281,110],[265,406,127,'s'],[165,335,160,'x'],[180,253,125],[185,342,130]],
 up:[[0,271,139],[3,228,133],[6,189,140],[8,185,131],[10,218,148],[12,248,142],[15,208,147]],
 stars:[[2,0],[8,1],[12,1]],mobs:[[0,0],[2,1],[3,0],[4,1],[5,2],[6,1],[8,2],[9,1],[11,0],[12,1],[13,1],[14,2],[15,0]]},
 {name:'Lava Forge',boss:'Cinderhorn',line:'The forge is erupting. Glowing vents send plumes of magma straight up through the walkways.',tip:'When Cinderhorn rises, move clear of the landing marker. Jump over the shockwaves.',color:'#ff8045',soil:['#ffb14c','#d45632','#7c3446','#51334d','#3a2344','#231636'],
 route:[[500,412],[243,326,95,'v'],[154,248,117],[258,362,124,'v'],[194,285,149,'x'],[236,399,167,'s'],[180,318,140],[222,239,136,'v'],[355,361,103,'c'],[163,270,130,'y'],[207,382,144,'v'],[206,297,145,'x'],[180,229,113],[254,370,120,'v'],[176,292,126,'y'],[240,419,144,'v'],[205,337,120]],
 up:[[0,265,145],[3,202,150],[5,231,122],[8,203,150],[10,205,130],[13,223,131],[15,256,150]],
 stars:[[3,1],[7,0],[15,1]],mobs:[[0,0],[1,1],[2,2],[3,1],[5,1],[6,0],[7,2],[9,1],[10,2],[11,1],[12,0],[13,1],[14,1],[16,2]]},
 {name:'Void Citadel',boss:'Lord Umbra',line:'One last core holds the rift open. Climb the shifting citadel and bring the six worlds home.',tip:'Umbra warps between volleys. Look for the violet portal and save a gadget for the final phase.',color:'#e9a0ff',soil:['#ffc3ff','#bf72ff','#633cbd','#512f92','#301d6d','#1c1246'],
 route:[[490,427],[180,345,140,'y'],[214,259,118],[225,379,153,'s'],[156,307,145,'x'],[197,234,140],[235,379,144,'v'],[172,294,136,'y'],[370,394,145,'c'],[185,322,144,'x'],[170,239,134],[207,376,162,'s'],[166,292,149,'y'],[197,231,145],[229,367,148,'v'],[165,285,146,'x'],[220,407,148,'s'],[181,313,118],[190,238,145]],
 up:[[0,284,145],[3,213,144],[6,222,146],[8,243,151],[11,206,130],[14,203,146],[16,244,142]],
 stars:[[3,1],[10,0],[16,1]],mobs:[[0,0],[1,1],[2,2],[3,0],[5,1],[6,1],[7,2],[9,1],[10,2],[11,1],[12,1],[13,2],[14,0],[15,1],[16,1],[17,0],[18,2]]}
];
const gadgets=[
 {name:'Bubble shield',desc:'Block all damage for 3 seconds.',need:0,cd:10,dur:3},
 {name:'Overdrive',desc:'Fire three rapid streams for 3 seconds.',need:1,cd:12,dur:3},
 {name:'Pulse bomb',desc:'Clear bullets and blast nearby enemies.',need:3,cd:8,dur:.4},
 {name:'Time warp',desc:'Slow enemy movement and attacks for 5 seconds.',need:5,cd:12,dur:5}
];
const clamp=(n,l,h)=>Math.max(l,Math.min(n,h)),rand=(l,h)=>l+Math.random()*(h-l);
const W=960,H=540;
let game,screenView='home',panel='',saved={best:Array(6).fill(null),gear:0,muted:false,assist:false};
try{let old=JSON.parse(localStorage.getItem('riftRush1'));if(old?.best?.length===6)Object.assign(saved,old)}catch{}
function save(){try{localStorage.setItem('riftRush1',JSON.stringify(saved))}catch{}}
const progress=()=>saved.best.filter(Boolean).length,starsTotal=()=>saved.best.reduce((a,v)=>a+(v?.stars||0),0);
const held=new Set(),press=new Set();
function clearKeys(){held.clear();press.clear();document.querySelectorAll('.held').forEach(e=>e.classList.remove('held'))}
function down(k){if(!held.has(k))press.add(k);held.add(k)}
function build(level,checkpoint=null){
 const def=worlds[level],max=5+Math.floor(starsTotal()/6)+(saved.assist?3:0);
 let g=game={level,def,max,clock:0,time:checkpoint?.time||0,cam:0,shake:0,flash:0,score:checkpoint?.score||0,checkpoint,
  p:{x:100,y:def.route[0][1],face:1,vx:0,vy:0,on:0,coyote:.1,extra:1,buffer:0,hp:max,hurt:0,dash:0,dashCD:0,shoot:0,skill:0,cool:0,gear:saved.gear,step:0},
  terrain:[],items:[],enemies:[],shots:[],dust:[],traps:[],stars:checkpoint?.stars||0,got:new Set(checkpoint?.got||[]),safe:0,
  boss:null,arena:false,wind:0,popup:null,end:0,intro:0};
 let edge=0;
 function platform(x,y,w,f='',upper=false){
  let id=g.terrain.length;
  g.terrain.push({x,y,x0:x,y0:y,w,f,upper,id,dx:0,dy:0});
  return g.terrain[id];
 }
 for(let [w,y,gap=0,f] of def.route){platform(edge+gap,y,w,f);edge+=w+gap}
 g.gate=edge+100;
 g.limit=g.gate+W;
 g.floor=platform(g.gate,435,W);
 let ledges={};
 for(let [idx,y,w] of def.up){
  let a=g.terrain[idx];ledges[idx]=platform(a.x+a.w*.56-w/2,y,w,'',true)
 }
 platform(g.gate+142,308,155,'',true);
 platform(g.gate+649,308,155,'',true);
 platform(g.gate+402,213,156,'',true);
 function add(i,kind,off=0){
  let id=g.items.length;
  g.items.push({i,kind,id,off,taken:g.got.has(id)});
 }
 for(let [i,high] of def.stars)add(high?ledges[i].id:i,'star');
 for(let a of g.terrain.slice(0,def.route.length)){
  if(a.f==='c'||a.id===def.route.length-1)add(a.id,'heart',-20);
  if(a.id%3===1)add(a.id,'gem',-a.w*.27);
  if(a.id%3===2)add(a.id,'gem',a.w*.26);
 }
 add(ledges[0].id,'gem');add(0,'gem',-65);
 for(let [i,type] of def.mobs){
  let a=g.terrain[i],x=a.x+a.w*(i===0?.84:.67);
  if(checkpoint&&i<checkpoint.id)continue;
  g.enemies.push({x,y:a.y-20,type,base:a,dir:-1,phase:rand(0,5),reload:1+Math.random(),hit:0,hp:[3,2,4][type]+Math.floor(level/4)})
 }
 if(checkpoint){
  let a=g.terrain[checkpoint.id];g.safe=a.id;g.p.x=a.x+65;g.p.y=a.y;g.p.on=a.id;g.cam=clamp(g.p.x-300,0,g.gate);
  if(a===g.floor)beginBoss(g)
 }
 clearKeys();
 return g;
}
function note(t,s=1.7){game.popup={t,s,max:s}}
function checkpointAt(g,a){
 g.checkpoint={id:a.id,score:g.score,stars:g.stars,got:[...g.got],time:g.time};
 g.p.hp=g.max;g.p.cool=0;g.safe=a.id;
 note('Checkpoint');sfx('gem')
}
function particles(x,y,color,n=8,speed=120){
 for(let i=0;i<n;i++)game.dust.push({x,y,color,vx:rand(-speed,speed),vy:rand(-speed,40),size:Math.floor(rand(2,7)),life:rand(.15,.5)});
}
function hurt(fall=false){
 let g=game,p=g.p;
 if(g.end||g.intro)return;
 if(!fall&&(p.hurt>0||p.dash>0||(p.skill>0&&p.gear===0)))return;
 if(p.hurt<=0||fall){
  p.hp--;p.hurt=saved.assist?2.1:1.3;g.shake=7;g.flash=.17;sfx('hurt');
  particles(p.x,p.y-22,'#ff7081');
 }
 if(p.hp<=0){openPanel('lost');return}
 if(fall){
  let a=g.terrain[g.safe];p.x=a.x+Math.min(49,a.w*.23);p.y=a.y;p.on=a.id;
  p.vx=p.vy=p.dash=0;p.extra=1;g.cam=clamp(p.x-300,0,g.gate);
 }
}
function emit(x,y,vx,vy,kind='orb',r=8,life=5){
 let shot={x,y,vx,vy,kind,r,life,age:0};game.shots.push(shot);return shot;
}
function volley(e,n,speed,spread,kind='orb',angle=0){
 let p=game.p,theta=Math.atan2(p.y-27-e.y,p.x-e.x)+angle;
 for(let i=0;i<n;i++){
  let a=theta+(i-(n-1)*.5)*spread;
  emit(e.x,e.y,speed*Math.cos(a),speed*Math.sin(a),kind,kind==='missile'?13:9)
 }
}
function ring(e,n,v,start=0){
 for(let i=0;i<n;i++){let a=start+i*Math.PI*2/n;emit(e.x,e.y,Math.cos(a)*v,Math.sin(a)*v,'ring',8)}
}
function hitEnemy(e,dmg){
 if(e.hp<=0||game.end)return;
 e.hit=.09;e.hp-=dmg;
 particles(e.x,e.y,'#ffe574',3);
 if(e.hp>0)return;
 let g=game;
 g.score+=e===g.boss?1500:100;
 particles(e.x,e.y,g.def.color,22,210);sfx('pop');
 if(e===g.boss){
  g.end=1.7;g.shake=10;g.traps=[];g.shots=[];g.wind=0;
  g.score+=g.p.hp*50;g.time=Math.round(g.time*10)/10;
  let old=saved.best[g.level];
  saved.best[g.level]={stars:Math.max(g.stars,old?.stars||0),score:Math.max(g.score,old?.score||0),time:Math.min(g.time,old?.time||Infinity)};
  g.unlock=!old?gadgets.findIndex(a=>a.need===g.level+1):-1;
  if(g.unlock>0)saved.gear=g.unlock;
  save();
 }
}
function fire(g){
 const p=g.p,hot=p.skill>0&&p.gear===1;
 let x=p.x+p.face*22,y=p.y-23;
 let nearest=Infinity,angle=p.face===1?0:Math.PI;
 let foes=g.boss?[g.boss]:g.enemies;
 for(let e of foes){
  let dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);
  if(e.hp<=0||e.x<g.cam-16||e.x>g.cam+980||d>=nearest||d>780)continue;
  if(dx*p.face<-10&&d>100&&!g.arena)continue;
  nearest=d;angle=Math.atan2(dy,dx)
 }
 if(g.arena&&p.dash<=0&&nearest<Infinity)p.face=Math.cos(angle)>0?1:-1;
 for(let da of (hot?[-.225,0,.225]:[0]))emit(x,y,Math.cos(angle+da)*810,Math.sin(angle+da)*810,'bolt',6,1.05);
 p.shoot=hot?.14:.168;sfx('fire')
}
function skill(g){
 let p=g.p,k=gadgets[p.gear];
 if(p.cool>0)return;
 p.cool=k.cd;p.skill=k.dur;sfx('skill');
 if(p.gear===2){
  g.shots=g.shots.filter(s=>s.kind==='bolt');
  for(let e of g.boss?[g.boss]:g.enemies)if(Math.hypot(e.x-p.x,e.y-p.y)<475)hitEnemy(e,e===g.boss?12:8);
  g.shake=6;
 }
 particles(p.x,p.y-30,'#62fff1',14,240);
}
function playerStep(g,dt){
 let p=g.p,dir=+held.has('right')-held.has('left'),swim=g.level===1;
 for(let k of ['hurt','shoot','cool','skill','dashCD','dash','coyote','buffer'])p[k]=Math.max(0,p[k]-dt);
 if(p.on>=0){let a=g.terrain[p.on];p.x+=a.dx;p.y+=a.dy;p.extra=1;p.coyote=.105}
 if(press.has('jump'))p.buffer=.14;
 if(dir&&p.dash<=0)p.face=dir;
 if(press.has('dash')&&p.dashCD<=0){
  if(!dir&&g.arena)p.face=p.x<g.gate+480?1:-1;
  p.dash=.155;p.dashCD=.97;p.vy=0;sfx('dash')
 }
 if(p.buffer>0&&(p.coyote>0||p.extra>0)){
  if(p.coyote<=0){p.extra=0;particles(p.x,p.y,'#76faff',12)}
  else particles(p.x,p.y,'#ffffff',5);
  p.buffer=0;p.coyote=0;p.on=-1;p.vy=swim?-485:-567;p.dash=0;sfx('jump')
 }
 if(press.has('skill'))skill(g);
 let prev=p.y;
 if(p.dash>0){p.vx=p.face*885;p.vy=0;particles(p.x,p.y-25,'#9cfdff',2)}
 else{
  let target=dir*308+g.wind;
  let acc=(g.level===3&&p.on>=0?1150:3300)*dt;
  if(Math.abs(p.vx)>400)p.vx=target;
  p.vx+=clamp(target-p.vx,-acc,acc);
  p.vy=Math.min(swim?400:830,p.vy+(swim?940:1510)*dt)
 }
 p.x=clamp(p.x+p.vx*dt,g.arena?g.gate+20:18,g.limit-18);
 p.y+=p.vy*dt;
 if(p.y<66){p.y=66;p.vy=Math.max(0,p.vy)}
 p.step+=Math.abs(p.vx)*dt/35;p.on=-1;
 for(let a of g.terrain){
  if(p.vy<0||p.x<a.x-12||p.x>a.x+a.w+12||prev>a.y+Math.max(0,-a.dy)+1||p.y<a.y)continue;
  p.on=a.id;p.y=a.y;p.vy=0;p.extra=1;
  if(!a.upper&&p.x>a.x+12&&p.x<a.x+a.w-5)g.safe=a.id;
  if(a.f==='c'&&(!g.checkpoint||a.id>g.checkpoint.id))checkpointAt(g,a)
 }
 if(!g.arena&&p.x>g.gate+28&&p.y<=460)beginBoss(g);
 if(p.y>605){hurt(true);return}
 if((held.has('fire')||press.has('fire'))&&p.shoot<=0&&!g.intro)fire(g);
 if(!g.arena)g.cam=clamp(p.x-295,0,g.gate);
 for(let it of g.items){
  if(it.taken)continue;
  let a=g.terrain[it.i],x=a.x+a.w/2+it.off,y=a.y-38;
  if(Math.abs(p.x-x)>32||Math.abs(p.y-28-y)>42)continue;
  if(it.kind==='heart'&&p.hp===g.max)continue;
  it.taken=true;g.got.add(it.id);
  if(it.kind==='star'){g.stars++;g.score+=300;note('Star '+g.stars+' / 3',1.05)}
  else if(it.kind==='heart'){p.hp=Math.min(g.max,p.hp+2)}
  else{g.score+=50;p.cool=Math.max(0,p.cool-3)}
  particles(x,y,it.kind==='star'?'#ffda29':'#71fbff',12);sfx('gem');
 }
}
function updateWorld(g,dt){
 for(let a of g.terrain){
  let x=a.x,y=a.y;
  if(a.f==='x')a.x=a.x0+Math.sin(g.clock*1.8+a.id)*45;
  if(a.f==='y')a.y=a.y0+Math.sin(g.clock*1.6+a.id)*42;
  a.dx=a.x-x;a.dy=a.y-y;
 }
}
function hazards(g){
 let p=g.p;
 for(let a of g.terrain){
  let d=Math.abs(p.x-a.x-a.w/2);
  if(a.f==='s'&&d<42&&p.y>a.y-18&&p.y<a.y+20)hurt();
  if(a.f==='v'&&d<32&&p.y<a.y+30&&p.y>a.y-156&&(g.clock+a.id)%3.3>2.48)hurt()
 }
}
function enemyStep(g,dt){
 let p=g.p;
 for(let e of g.enemies){
  if(e.hp<=0||e.x>g.cam+1080||e.x<g.cam-115)continue;
  e.hit-=dt;e.phase+=dt;e.reload-=dt;
  let a=e.base;
  if(e.type===0){e.x=a.x+a.w*(.52+.34*Math.sin(e.phase*1.33));e.y=a.y-20}
  if(e.type===1){e.x=a.x+a.w/2+Math.cos(e.phase*1.9)*75;e.y=a.y-100+Math.sin(e.phase*2.4)*52}
  if(e.type===2){e.x=a.x+a.w*.62;e.y=a.y-24}
  if(Math.abs(p.x-e.x)<31&&Math.abs(p.y-26-e.y)<34){
   if(p.dash>0)hitEnemy(e,5);
   else if(p.vy>0&&p.y<e.y){hitEnemy(e,4);p.vy=-370;p.extra=1}
   else hurt()
  }
  if(e.reload<=0&&e.x<g.cam+940&&Math.abs(p.x-e.x)<590&&e.hp>0){
   volley(e,e.type===2?3:1,180+g.level*11,.32);
   e.reload=[2.5,2.65,2.15][e.type]+rand(0,.55)
  }
 }
}
function beginBoss(g){
 g.arena=true;g.cam=g.gate;g.intro=1.55;g.shots=[];g.enemies=[];
 let p=g.p;
 p.x=g.gate+92;p.y=435;p.vx=p.vy=p.skill=p.dash=p.hurt=0;p.on=g.floor.id;
 p.face=1;checkpointAt(g,g.floor);g.popup=null;
 let hp=[52,66,85,82,94,106][g.level];
 g.boss={x:g.gate+755,y:263,home:755,hp,max:hp,hit:0,phase:1,age:0,cycle:0,next:1.22,mode:'float',timer:0};
}
function laser(x,delay=.85,wide=20,kind='beam'){
 game.traps.push({x,delay,wide,kind,life:kind==='ice'?.65:.39})
}
function bossStep(g,dt){
 let b=g.boss,p=g.p,l=g.level,X=g.gate;
 b.age+=dt;b.hit-=dt;b.timer-=dt;
 if(b.hp<=b.max*.5&&b.phase===1){
  b.phase=2;g.shake=5;note('Phase 2',1.15);sfx('skill');p.hp=Math.min(g.max,p.hp+1)
 }
 let rage=b.phase===2,rate=rage?1.25:1;
 b.next-=dt*rate;
 if(b.mode==='float'){
  b.x+=(X+b.home+Math.sin(b.age*1.7)*75-b.x)*Math.min(1,dt*3);
  b.y+=(250+Math.sin(b.age*2.1)*84-b.y)*Math.min(1,dt*3);
 }else if(b.mode==='warn'){
  b.y+=(363-b.y)*dt*9;
  if(b.timer<=0){b.mode='rush';b.timer=.78;b.from=b.x;b.home=b.x>X+480?125:835}
 }else if(b.mode==='rush'){
  b.x=b.from+(X+b.home-b.from)*(1-Math.max(0,b.timer)/.78);
  if(b.timer<=0){b.mode='float';b.next=1.2}
 }else if(b.mode==='rise'){
  b.x+=(b.target-b.x)*dt*6;b.y+=(100-b.y)*dt*9;
  if(b.timer<=0){b.mode='slam';b.timer=.29}
 }else if(b.mode==='slam'){
  b.y=Math.min(370,b.y+dt*1050);
  if(b.timer<=0){
   b.mode='float';b.next=1.28;g.shake=9;sfx('pop');
   for(let sign of [-1,1]){
    emit(b.x,414,sign*330,0,'wave',16);
    if(rage)emit(b.x,414,sign*195,0,'wave',13)
   }
   particles(b.x,428,'#ff8b2b',26,230)
  }
 }else if(b.mode==='warp'&&b.timer<=0){
  b.mode='float';b.x=X+b.home;b.y=166;ring(b,rage?14:10,179,b.age);b.next=1.52;
 }
 if(b.next<=0&&b.mode==='float'){
  let i=b.cycle++;b.next=1.65;
  switch(l){
   case 0:if(i%3===2){b.mode='warn';b.timer=1.1}
    else volley(b,rage?5:3,rage?260:214,.28);break;
   case 1:if(i%3===0)ring(b,rage?14:10,174,b.age);
    else volley(b,rage?2:1,165,.6,'missile');b.next=1.55;break;
   case 2:if(i%2===0){
    for(let d=-2;d<=2;d++)laser(p.x+d*186,.96,rage?32:23);
   }else volley(b,rage?6:4,254,.27);break;
   case 3:if(i%3!==2){
    for(let j=0;j<7;j++)laser(X+60+j*140+rand(-35,35),.76+j*.095,18,'ice');
    g.wind=(i%2?1:-1)*(rage?115:82)
   }else{g.wind=0;volley(b,rage?7:5,256,.22)}break;
   case 4:if(i%2===0){b.mode='rise';b.target=clamp(p.x,X+110,X+850);b.timer=1.08}
    else {volley(b,rage?6:4,245,.28);b.next=1.35}break;
   case 5:if(i%3===0){b.mode='warp';b.timer=.83;b.home=b.x>X+480?185:775}
    else if(i%3===1){for(let d=-2;d<=2;d++)laser(p.x+d*202,.95,26,'void');if(rage)volley(b,2,176,.46,'missile')}
    else{volley(b,rage?7:5,288,.25);b.next=1.3}break;
  }
 }
 if(Math.hypot((p.x-b.x)*.92,p.y-26-b.y)<76&&b.mode!=='warp'&&b.mode!=='rise')hurt();
 for(let t of g.traps){
  t.delay-=dt;if(t.delay>0)continue;
  t.life-=dt;
  if(Math.abs(p.x-t.x)<t.wide+9&&(t.kind!=='ice'||Math.abs((.65-t.life)*830-p.y+25)<50))hurt()
 }
 g.traps=g.traps.filter(t=>t.life>0)
}
function shotsStep(g,dt,slow){
 let p=g.p;
 for(let s of g.shots){
  if(s.life<=0)continue;
  let friendly=s.kind==='bolt',d=friendly?dt:slow;
  s.life-=d;s.age+=d;
  if(s.kind==='missile'&&s.age<1.45){
   let diff=Math.atan2(p.y-28-s.y,p.x-s.x);
   s.vx+=(Math.cos(diff)*245-s.vx)*d*2.7;s.vy+=(Math.sin(diff)*245-s.vy)*d*2.7
  }
  s.x+=s.vx*d;s.y+=s.vy*d;
  if(s.x<g.cam-80||s.x>g.cam+1050||s.y>580||s.y<-55){s.life=0;continue}
  if(friendly){
   for(let o of g.shots)if(o.life>0&&o.kind==='missile'&&Math.hypot(o.x-s.x,o.y-s.y)<26){
    o.life=0;s.life=0;particles(o.x,o.y,'#a9fcff');break
   }
   if(!s.life)continue;
   for(let e of g.boss?[g.boss]:g.enemies){
    if(e.hp>0&&e.mode!=='warp'&&Math.hypot(s.x-e.x,s.y-e.y)<(e===g.boss?70:27)){
     s.life=0;hitEnemy(e,1);break
    }
   }
  }else if(Math.hypot((p.x-s.x)*1.15,(p.y-26-s.y)*.82)<s.r+15){
   s.life=0;particles(s.x,s.y,'#ff8899',4);hurt()
  }
 }
 g.shots=g.shots.filter(s=>s.life>0)
}
function simulate(dt){
 let g=game,p=g.p;
 g.flash=Math.max(0,g.flash-dt);g.shake=Math.max(0,g.shake-dt*33);
 if(g.popup){g.popup.s-=dt;if(g.popup.s<=0)g.popup=null}
 for(let d of g.dust){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=dt*400;d.life-=dt}
 g.dust=g.dust.filter(d=>d.life>0);
 if(g.end){
  g.end-=dt;if(g.end<=0){g.end=.001;sfx('gem');openPanel('won')}
  else if(g.end>.65&&Math.random()<.2)particles(g.boss.x+rand(-70,70),g.boss.y+rand(-70,70),'#fff365',15,240);
  return
 }
 if(g.intro>0){g.intro=Math.max(0,g.intro-dt);press.clear();return}
 g.time+=dt;
 let slow=dt*(p.skill>0&&p.gear===3?.37:1)*(saved.assist?.82:1);
 g.clock+=slow;updateWorld(g);playerStep(g,dt);press.clear();
 if(panel||g.intro||g.end)return;
 if(g.arena)bossStep(g,slow);else{hazards(g);enemyStep(g,slow)}
 if(!panel)shotsStep(g,dt,slow);
}
