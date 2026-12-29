'use strict';
const canvas=$('scene'),ctx=canvas.getContext('2d');
const bg=new Image(),sheet=new Image(),bossFrames=[],landscapes=[];
let ready=false;
function makeCanvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function loadArt(){
 bg.src='worlds.png';sheet.src='rogues.png';
 return Promise.all([bg.decode(),sheet.decode()]).then(()=>{
  const bounds=[[24,52,458,388],[517,27,486,446],[1050,15,445,434],[10,539,484,445],[501,535,494,418],[1039,513,477,494]];
  for(let i=0;i<6;i++){
   let [x,y,w,h]=bounds[i],c=makeCanvas(w,h),q=c.getContext('2d');
   q.drawImage(sheet,x,y,w,h,0,0,w,h);
   const pixels=q.getImageData(0,0,w,h),d=pixels.data;
   for(let j=0;j<d.length;j+=4){
    if(d[j]>140&&d[j+2]>142&&d[j+1]<84&&d[j]-d[j+1]>118){d[j+3]=0}
   }
   q.putImageData(pixels,0,0);bossFrames.push(c);
   let b=makeCanvas(671,380);
   b.getContext('2d').drawImage(bg,3+i%2*677,3+Math.floor(i/2)*387,671,380,0,0,671,380);landscapes.push(b)
  }
  ready=true;
 })
}
function portrait(c,i){
 let q=c.getContext('2d');q.imageSmoothingEnabled=false;
 let back=landscapes[i],scale=Math.max(c.width/back.width,c.height/back.height);
 q.drawImage(back,(c.width-back.width*scale)*.5,(c.height-back.height*scale)*.5,back.width*scale,back.height*scale);
 q.fillStyle='#0c1b4844';q.fillRect(0,0,c.width,c.height);
 let frame=bossFrames[i],h=c.height*.91,w=h*frame.width/frame.height;
 q.shadowColor='#11134077';q.shadowOffsetY=5;q.drawImage(frame,(c.width-w)/2,c.height*.05,w,h);
}
const ink='#0a143f',white='#fff',aqua='#58f8ff',gold='#ffdf40';
function rect(x,y,w,h,c){
 ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
}
function circ(x,y,r,c){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()
}
function line(x,y,u,v,w,c){
 ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
}
function poly(points,c){
 ctx.beginPath();ctx.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);ctx.closePath();ctx.fillStyle=c;ctx.fill()
}
function textGame(t,x,y,s=2,c=white,align='left',shadow=true){
 let full=String(t).toUpperCase(),w=full.length*6*s-s;
 x=Math.round(x-(align==='center'?w/2:align==='right'?w:0));y=Math.round(y);
 ctx.save();ctx.translate(x,y);
 for(let pass=shadow?0:1;pass<=1;pass++){
  ctx.fillStyle=pass?c:ink;
  let off=pass?0:s;
  for(let i=0;i<full.length;i++){
   let code=glyphs[full[i]];if(!code)continue;
   for(let j=0;j<7;j++){
    let b=parseInt(code.slice(j*2,j*2+2),16);
    for(let k=0;k<5;k++)if(b&16>>k)ctx.fillRect((i*6+k)*s,j*s+off,s+.25,s)
   }
  }
 }
 ctx.restore()
}
function stamp(type,x,y,size,c,outline=true){
 ctx.save();ctx.translate(Math.round(x-size*.5),Math.round(y-size*.5));ctx.scale(size/16,size/16);
 let path=new Path2D(icons[type]);
 if(outline){ctx.lineWidth=2.8;ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.stroke(path)}
 ctx.fillStyle=c;ctx.fill(path,'evenodd');ctx.restore()
}
function plate(x,y,w,h,fill='#091747e8'){
 rect(x+4,y,w-8,h,ink);rect(x,y+4,w,h-8,ink);rect(x+3,y+4,w-6,h-8,fill);rect(x+5,y+3,w-10,2,'#658af9')
}
function hero(p,t){
 if(p.hurt>0&&Math.floor(p.hurt*12)%2===0)return;
 ctx.save();
 let f=p.face,walk=p.on>=0&&Math.abs(p.vx)>20;
 let bob=p.on<0?0:walk?Math.round(Math.sin(p.step*2)*1.5):Math.round(Math.sin(5*t));
 ctx.translate(Math.round(p.x),Math.round(p.y));ctx.scale(f*2,2);
 const o='#101335',v='#777ab4',l='#ccd6fc',a='#ff9816',r='#e74e14',z='#f8ffff',b='#11264c',m='#f32841';
 let box=(x,y,w,h,c,s=o)=>{rect(x-1,y-1,w+2,h+2,s);rect(x,y,w,h,c)};
 function boot(x,y){
  box(x-2,y-4,4,5,v);
  box(x-3,y-2,7,4,a);rect(x-2,y-2,4,1,'#fff27c');
  box(x-2,y,7,3,l);rect(x-1,y,5,1,z);rect(x-2,y+2,6,1,v)
 }
 let offset=walk?Math.round(Math.sin(p.step)*4):p.on<0?3:0;
 boot(-4-offset,-4-(offset<0?2:0));boot(3+offset,-4-(offset>1?2:0));
 ctx.translate(0,bob);
 if(p.on<0||p.dash>0)for(let i=0;i<2;i++){let x=-6+i*9;rect(x-2,-1,4,2,aqua);rect(x-1,1,2,2+Math.floor(t*23)%3,'#1ac4ff')}
 // Backpack, body and scarf
 box(-9,-14,6,8,v);rect(-9,-13,2,5,a);
 box(-6,-14,11,9,l);rect(-3,-13,7,6,z);box(-1,-11,3,3,aqua,b);
 box(-10,-12,4,5,z);rect(-10,-9,4,2,a);
 
 for(let i=0;i<13;i++){
  let y=-15+Math.round(Math.sin(i*.37+t*9)*1.5)-Math.floor(i/5);
  rect(-18+i,y,2,4,'#8c1642');rect(-18+i,y,2,2,m)
 }
 // Ears and helmet
 function ear(x,y,tilt){
  for(let i=0;i<10;i++){
   let k=x-Math.floor(i*tilt);rect(k-1,y-i,7,1,o);rect(k,y-i,5,1,l);rect(k+1,y-i,4,1,z);
   if(i<8)rect(k+2,y-i,2,1,a)
  }
  let k=x-Math.floor(9*tilt);rect(k,y-10,5,1,o);rect(k+1,y-11,3,1,o);rect(k+1,y-10,3,1,z)
 }
 ear(-7,-23,walk?.88:.53);ear(2,-23,walk?.58:.14);
 box(-7,-25,13,12,l);box(-9,-23,17,9,l);rect(-7,-25,13,9,z);rect(-5,-26,8,1,o);
 rect(-5,-25,8,1,z);rect(-6,-14,12,1,v);
 box(-3,-22,12,7,b);rect(-2,-23,9,1,b);rect(0,-21,7,1,'#315075');
 rect(0,-20,2,4,aqua);rect(6,-20,2,4,aqua);rect(0,-20,2,1,z);rect(6,-20,2,1,z);
 box(-10,-21,5,6,r);rect(-10,-21,4,5,a);rect(-9,-20,2,3,'#ffea66');
 rect(-1,-25,5,2,a);rect(0,-23,3,1,r);rect(-5,-14,10,2,m);rect(-4,-14,6,1,'#ff7153');
 // Cannon
 box(5,-12,7,4,v);box(8,-13,7,6,a);rect(8,-13,6,1,z);rect(8,-8,6,1,r);
 box(13,-12,3,4,b);rect(14,-12,2,4,aqua);
 if(p.shoot>.096){rect(17,-12,3,4,aqua);rect(19,-11,3,2,z)}
 ctx.restore();
 if(p.skill>0){
  let r=p.gear===2?(1-p.skill/.4)*475:48+Math.sin(t*9)*3;
  ctx.beginPath();ctx.arc(p.x,p.y-29,r,0,Math.PI*2);ctx.fillStyle=['#42ffff37','#ff921437','#83ffff20','#846eff44'][p.gear];ctx.fill();
  ctx.lineWidth=3;ctx.strokeStyle=[aqua,gold,aqua,'#d497ff'][p.gear];ctx.stroke()
 }
}
function drone(e,t,p){
 if(e.hp<=0)return;
 ctx.save();ctx.translate(Math.round(e.x),Math.round(e.y));ctx.scale(p.x>e.x?2:-2,2);
 let col=e.hit>0?'#ffffff':['#ef415e','#c84ddd','#ff7d2d'][e.type],shade='#70214e',b='#373668';
 if(e.type===0){
  for(let i of [-1,1]){
   rect(i*6-4,4,7,6,ink);rect(i*6-3,6,5,3,b);rect(i*6-2,6,3,1,white)
  }
 }else if(e.type===1){
  for(let i of [-1,1]){
   let y=Math.sin(t*23)*4;rect(i*10-4,y-5,8,6,ink);rect(i*10-3,y-4,6,3,'#99edff');rect(i*11-2,y-3,4,1,white)
  }
  rect(-3,5,6,4,ink);rect(-2,8,4,2,'#ff732a');rect(-1,9,2,3,gold)
 }else{
  rect(-10,6,20,6,ink);rect(-8,7,16,3,b);rect(6,-3,8,6,ink);rect(11,-2,2,4,gold)
 }
 rect(-7,-9,14,16,ink);rect(-10,-6,20,11,ink);
 rect(-6,-8,12,14,col);rect(-9,-5,18,9,col);
 rect(-6,4,12,2,shade);rect(-5,-7,7,1,'#ffc197');
 rect(-5,-4,14,7,ink);rect(-4,-2,11,3,'#ee3050');rect(0,-2,5,3,gold);rect(1,-2,3,1,white);
 rect(-6,-4,6,2,ink);rect(-8,-2,2,4,shade);
 ctx.restore()
}
function platformDraw(a,g){
 const [hi,mid,shade,dirt,rock,dark]=g.def.soil;
 let x=Math.round(a.x),y=Math.round(a.y),w=a.w;
 if(x>g.cam+965||x+w<g.cam-5)return;
 let thin=a.upper||a.f==='x'||a.f==='y',bottom=thin?y+28:548;
 rect(x-2,y-2,w+4,bottom-y+4,ink);
 rect(x+2,y+6,w-4,bottom-y-6,dark);
 if(!thin){
  for(let j=0;j<Math.ceil((bottom-y)/22);j++){
   for(let i=0;i<w-9;i+=34){
    let k=(i*7+j*43+a.id*5)%29,u=i+((j%2)*13),v=y+16+22*j;
    if(u>w-12)continue;
    let n=Math.min(30,w-u-5);
    rect(x+u+2,v,n,19,k<9?dirt:k<19?rock:dark);
    rect(x+u+2,v,n,3,k<9?rock:dark);
    if(k%3===1)rect(x+u+5,v+4,Math.min(8,n-4),4,dark);
   }
  }
 }
 rect(x,y,w,16,shade);rect(x,y,w,9,mid);rect(x,y,w,4,hi);
 for(let i=0;i<w-10;i+=9){
  let k=Math.abs((i*i*23+a.id*153)%31);
  rect(x+i,y+5,7,3+k%7,mid);
  if(!thin&&k<12)rect(x+i,y+12,6,4+k,shade);
  if(k<12)rect(x+i,y,5,2,white);
  if(g.level===0&&!thin&&k<15&&a.f!=='s'){
   rect(x+i,y-5,3,6,mid);rect(x+i+3,y-8,3,8,hi);
   if(k<3){rect(x+i+1,y-11,7,5,'#ff7bc0');rect(x+i+3,y-10,3,3,gold)}
  }
 }
 if(thin){rect(x+4,y+19,w-8,4,rock);for(let u=9;u<w-5;u+=20)rect(x+u,y+19,6,3,hi)}
 let cx=x+w/2;
 if(a.f==='s')for(let j=-2;j<=2;j++){
  let u=cx+16*j;
  poly([u-10,y,u,y-26,u+10,y],ink);poly([u-7,y-2,u,y-22,u+7,y-2],'#ff4867');poly([u-5,y-5,u,y-21,u,y-6],white)
 }
 if(a.f==='v'){
  let phase=(g.clock+a.id)%3.3;
  rect(cx-26,y-3,52,9,ink);
  for(let i=-2;i<=2;i++)rect(cx+i*9-2,y,5,4,'#ff824a');
  if(phase>1.7&&phase<=2.48){
   rect(cx-24,y-156,48,155,'#ff532f44');textGame('!',cx,y-38,4,gold,'center')
  }
  if(phase>2.48){
   for(let i=-2;i<=2;i++)rect(cx+i*9-5,y-153+Math.abs(i)*12,11,153-Math.abs(i)*12,i%2?'#ff571e':'#ffe86b')
  }
 }
 if(a.f==='c'){
  let done=g.checkpoint?.id>=a.id;
  rect(x+29,y-79,6,79,ink);rect(x+30,y-77,2,76,white);
  rect(x+33,y-78,43,30,ink);rect(x+34,y-75,39,24,done?'#3bf1a0':'#f33968');stamp('bolt',x+52,y-63,17,gold)
 }
}
function hud(g){
 const p=g.p,ge=gadgets[p.gear];
 plate(19,17,Math.max(186,g.max*23+22),68);
 for(let i=0;i<g.max;i++){
  stamp('heart',42+i*23,38,18,i<p.hp?'#ff405b':'#3e467a');
  if(i<p.hp)rect(36+i*23,33,4,3,'#ffbcb0')
 }
 for(let i=0;i<3;i++)stamp('star',42+i*23,65,18,g.stars>i?gold:'#445085');
 textGame(String(g.score).padStart(5,'0'),Math.max(188,g.max*23+22),59,2,white,'right');
 plate(19,93,186,51);stamp('bolt',41,116,21,p.cool>0?'#7881a5':gold);
 textGame(ge.name,58,104,1.7,white);
 rect(58,124,133,7,'#2f3b6d');rect(58,124,133*(p.skill>0?p.skill/ge.dur:1-p.cool/ge.cd),7,p.skill>0?gold:aqua);
 if(!g.arena){
  plate(351,17,258,51);textGame('0'+(g.level+1)+'  '+g.def.name,480,28,2,white,'center');
  rect(365,52,230,6,'#47527d');rect(365,52,230*clamp(p.x/g.gate,0,1),6,g.def.color);
  stamp('bolt',365+230*clamp(p.x/g.gate,0,1),54,13,gold)
 }else{
  let b=g.boss;plate(279,17,403,61);textGame(g.def.boss,480,28,2,white,'center');
  rect(296,53,370,13,'#361d48');let w=370*Math.max(0,b.hp)/b.max;rect(296,53,w,13,'#ed305f');rect(296,53,w,4,'#ff8c72');
  rect(479,53,2,13,ink)
 }
 if(g.popup&&!g.intro){let n=g.popup.t.length*12+36;plate((960-n)/2,91,n,36);textGame(g.popup.t,480,102,2,gold,'center')}
 if(g.intro){
  rect(0,185,W,130,'#081341de');textGame('Boss 0'+(g.level+1),480,205,2,gold,'center');
  textGame(g.def.boss,480,235,4,white,'center');textGame('Power core located',480,283,2,aqua,'center')
 }
 if(!g.arena&&g.level===0&&g.p.x<745){
  let touch=matchMedia('(pointer:coarse),(hover:none),(max-aspect-ratio:1/1)').matches;
  let msg=touch?'Jump twice to double jump':'A D  Move    Space  Jump twice    J  Fire';
  let y=touch?motionY():492;
  plate(480-msg.length*6-20,y-12,msg.length*12+40,40);
  textGame(msg,480,y,2,white,'center')
 }else if(!g.arena&&g.level===0&&g.p.x<1670&&!matchMedia('(pointer:coarse),(hover:none)').matches){
  plate(268,480,424,40);textGame('Shift  Dash    E  Use gadget',480,492,2,white,'center')
 }
 function motionY(){return 154}
}
function draw(){
 let g=game,t=g.clock,p=g.p;
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(landscapes[g.level],-Math.round(96*g.cam/g.gate),-20,1056,598);
 rect(0,0,960,540,'#12226926');
 for(let i=0;i<43;i++){
  let px=((i*353-g.cam*.27-15*t)%970+970)%970,py=(i*139+Math.sin(t+i)*13+(g.level===3?52:-22)*t+99999*540)%540;
  rect(px,py,i%2+2,i%2+2,i%3?'#ffffffaf':g.def.color)
 }
 ctx.save();ctx.translate(-Math.round(g.cam)+Math.round(rand(-g.shake,g.shake)),Math.round(rand(-g.shake,g.shake)));
 if(!g.arena&&g.gate<g.cam+995){
  let x=g.gate;
  rect(x,91,8,344,'#10133b');rect(x+2,92,3,343,g.def.color);
  plate(x-43,87,94,42);textGame('Boss',x+4,101,2,'#ff7a80','center');
  for(let i=0;i<6;i++)stamp('dash',x+5,157+i*44,21,g.def.color)
 }
 for(let a of g.terrain)platformDraw(a,g);
 for(let it of g.items){
  let a=g.terrain[it.i],x=a.x+a.w*.5+it.off,y=a.y-38+Math.sin(t*3+it.id)*5;
  if(it.taken||x<g.cam-25||x>g.cam+1000)continue;
  ctx.save();ctx.shadowColor=it.kind==='star'?gold:aqua;ctx.shadowBlur=14;
  if(it.kind==='gem'){
   poly([x-11,y,x,y-17,x+11,y,x,y+17],ink);poly([x-8,y,x,y-12,x+8,y,x,y+12],aqua);poly([x,y,x,y+12,x+8,y],'#188cfc');rect(x-3,y-6,4,5,white)
  }else stamp(it.kind,x,y,it.kind==='star'?33:24,it.kind==='star'?gold:'#ff4d68');
  ctx.restore()
 }
 if(!g.arena){for(let e of g.enemies)if(e.x>=g.cam-40&&e.x<g.cam+1000)drone(e,t,p)}
 if(g.arena&&g.boss.hp>0){
  let b=g.boss,X=g.gate;
  if(b.mode==='warn'){
   rect(X,302,W,124,'#ff002c4a');rect(X,363,W,4,'#ff1948');
   for(let i=0;i<10;i++)stamp(b.x>X+480?'left':'right',X+24+i*100,360,25,'#ffbf42')
  }
  if(b.mode==='rise'||b.mode==='slam'){
   rect(b.target-74,78,148,355,'#ff08294a');rect(b.target-70,425,140,9,'#ff5424');textGame('!',b.target,369,5,gold,'center')
  }
  if(b.mode==='warp'){circ(X+b.home,166,76,'#982cff88');circ(X+b.home,166,50,'#341073')}
  if(g.wind)for(let i=0;i<22;i++){let xx=X+((i*157+t*g.wind*5)%960+960)%960;rect(xx,102+(i*77)%310,61,2,'#bcffffbb')}
  for(let a of g.traps){
   if(a.delay>0){rect(a.x-a.wide,0,2*a.wide,435,'#ff444947');rect(a.x-2,0,4,435,'#ffb323');textGame('!',a.x,115,3,gold,'center')}
   else if(a.kind==='ice'){
    let y=(.65-a.life)*830;poly([a.x-19,y-31,a.x,y+43,a.x+19,y-31],ink);poly([a.x-16,y-28,a.x,y+37,a.x+16,y-28],aqua)
   }else{rect(a.x-a.wide,0,a.wide*2,435,a.kind==='beam'?'#ff9413':'#ff21db');rect(a.x-a.wide*.55,0,a.wide*1.1,435,white)}
  }
  if(b.mode!=='warp'){
   let f=bossFrames[g.level],w=164,h=w*f.height/f.width;
   ctx.save();ctx.translate(Math.round(b.x),Math.round(b.y));ctx.scale(p.x>b.x?-1:1,1);
   if(b.hit>.048)ctx.filter='brightness(1.8)';
   ctx.drawImage(f,-w/2,-h/2,w,h);ctx.restore()
  }
 }
 hero(p,t);
 for(let s of g.shots){
  if(s.kind==='bolt'){
   let x=s.x-s.vx*.027,y=s.y-s.vy*.027;line(s.x,s.y,x,y,11,'#1945a8');line(s.x,s.y,x,y,8,aqua);
   circ(s.x,s.y,6,aqua);line(s.x,s.y,x,y,3,white)
  }else{
   let c=s.kind==='ring'?'#e933fe':'#ff2754';circ(s.x,s.y,s.r+3,'#4c0c37');circ(s.x,s.y,s.r+1,c);circ(s.x,s.y,s.r*.63,'#ffde77');circ(s.x-1,s.y-2,s.r*.34,white)
  }
 }
 for(let d of g.dust)rect(d.x,d.y,d.size,d.size,d.color);
 ctx.restore();hud(g);
 if(g.flash>0){ctx.fillStyle='rgba(255,50,60,'+g.flash+')';ctx.fillRect(0,0,W,H)}
}
