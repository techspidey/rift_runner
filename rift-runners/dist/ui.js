'use strict';
let ac,toastTimer,lastShot=0,chosen=0,dialogReturn='',frameTime=0,accum=0;
function wakeAudio(){
 if(saved.muted)return;
 try{ac ||=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}
}
function sfx(id){
 if(saved.muted||!ac)return;
 const now=ac.currentTime;
 if(id==='fire'&&now-lastShot<.13)return;
 if(id==='fire')lastShot=now;
 const [a,b,d,volume,type]=({
  click:[470,820,.065,.045,'square'],jump:[225,728,.135,.042,'square'],
  dash:[810,75,.14,.06,'triangle'],fire:[870,123,.087,.05,'triangle'],
  pop:[215,36,.22,.082,'sawtooth'],hurt:[270,57,.22,.064,'square'],
  gem:[890,1660,.18,.055,'sine'],skill:[140,1160,.32,.057,'triangle']
 })[id];
 let o=ac.createOscillator(),v=ac.createGain();
 o.type=type;o.frequency.setValueAtTime(a,now);o.frequency.exponentialRampToValueAtTime(b,now+d);
 v.gain.setValueAtTime(.001,now);v.gain.linearRampToValueAtTime(volume,now+.009);v.gain.exponentialRampToValueAtTime(.0001,now+d);
 o.connect(v);v.connect(ac.destination);o.start(now);o.stop(now+d+.01)
}
function soundUI(){
 let s=$('sound');s.innerHTML=icon(saved.muted?'mute':'audio');
 s.title=saved.muted?'Enable sound (M)':'Mute sound (M)';s.setAttribute('aria-label',s.title)
}
function toggleSound(){
 saved.muted=!saved.muted;soundUI();save();wakeAudio();sfx('click');
 let b=$('audioPause');if(b)b.textContent=saved.muted?'Sound off':'Sound on'
}
function toast(t){
 $('toast').textContent=t;$('toast').style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').style.display='',2400)
}
async function fullscreen(){
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{toast('Fullscreen is unavailable here. Open the game in a browser tab.')}
}
document.addEventListener('fullscreenchange',()=>{
 let b=$('full');b.innerHTML=icon(document.fullscreenElement?'shrink':'expand');b.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Fullscreen')
});
function stars(n){
 return '<span class="stars" aria-label="'+n+' of 3 stars">'+[1,2,3].map(i=>icon('star').replace('icon star','icon star'+(i>n?' empty':''))).join('')+'</span>'
}
function show(view){
 clearKeys();panel='';$('veil').hidden=true;screenView=view;
 for(let id of ['home','levels','play']){$(id).hidden=view!==id;$(id).inert=false}
 $('tools').hidden=view!=='home';$('tools').inert=false;
 if(view==='levels')makeCards();
 if(view==='home')decorate($('start'),progress()===6?'Play again':progress()?'Continue':'Start game','play')
}
function makeCards(){
 $('total').innerHTML=icon('star')+label(starsTotal()+'/18');
 $('cards').innerHTML=worlds.map((w,i)=>{
  let locked=progress()<i;
  return '<button aria-label="Level '+(i+1)+' '+w.name+(locked?', locked':'')+'" class="card '+(i===Math.min(5,progress())?'current':'')+'" data-action="card" data-id="'+i+'" data-locked="'+locked+'"><canvas width="470" height="248"></canvas><span class="num">'+label('0'+(i+1))+'</span>'+(locked?'<span class="lockbox">'+icon('lock')+'</span>':'')+'<span class="cardname">'+label(w.name)+stars(saved.best[i]?.stars||0)+'</span></button>'
 }).join('');
 document.querySelectorAll('#cards canvas').forEach((c,i)=>portrait(c,i))
}
function btn(action,txt,primary=false,ic=''){
 return '<button class="btn small '+(primary?'gold':'')+'" data-action="'+action+'" aria-label="'+txt+'">'+(ic?icon(ic):'')+label(txt)+'</button>'
}
function row(a,b){return '<div class="row"><span>'+a+'</span><b>'+b+'</b></div>'}
function timeLabel(seconds){return Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')+'.'+Math.floor(10*(seconds%1)+.001)}
function openPanel(name){
 clearKeys();let prev=panel;panel=name;
 let heading='',body='',actions='',canClose=true,portraitIndex=-1;
 if(name==='guide'){
  dialogReturn=prev==='pause'?'pause':'';
  heading='Controls';
  body='<p>Recover the six stolen power cores. Reach the gate at the right of each world and defeat its guardian.</p>'+
   row('Move','<kbd>A</kbd> <kbd>D</kbd> or arrows')+
   row('Jump twice','<kbd>Space</kbd> or <kbd>W</kbd>')+
   row('Hold to shoot','<kbd>J</kbd> or <kbd>X</kbd>')+
   row('Dash through danger','<kbd>Shift</kbd> or <kbd>K</kbd>')+
   row('Use equipped gadget','<kbd>E</kbd>')+
   row('Pause','<kbd>Esc</kbd> or <kbd>P</kbd>')+
   '<p>Face enemies to aim. Boss targeting is automatic. Blue crystals recharge gadgets. Every six stars add a heart.</p><p>On touchscreens, use the on-screen buttons. Landscape gives you the best view.</p>';
  actions=btn('close','Got it',true)
 }else if(name==='brief'){
  let w=worlds[chosen],best=saved.best[chosen];heading=w.name;portraitIndex=chosen;
  body='<canvas class="view" width="520" height="250"></canvas><p>'+w.line+'</p><p><strong>'+w.boss+'</strong> &nbsp; '+w.tip+'</p>';
  if(best)body+=row(stars(best.stars),'Best '+timeLabel(best.time)+' &nbsp; / &nbsp; '+best.score+' pts');
  if(chosen>progress()){
   body+='<p>Beat '+worlds[chosen-1].boss+' to unlock this world.</p>';actions=btn('close','Back')
  }else actions=btn('lab','Gadget lab')+btn('launch','Play',true,'play')
 }else if(name==='lab'){
  if(prev!=='lab')dialogReturn=prev==='brief'?'brief':'';
  heading='Gadget lab';
  body='<p>Choose one gadget for your next run. Press <strong>E</strong> or tap the lightning bolt to use it.</p>';
  gadgets.forEach((k,i)=>{
   let locked=k.need>progress();
   body+='<button data-action="equip" data-id="'+i+'" class="row pick '+(saved.gear===i?'chosen':'')+'" '+(locked?'disabled':'')+'>'+icon(locked?'lock':'bolt')+'<span><b>'+k.name+'</b>'+(locked?'Beat '+worlds[k.need-1].boss+' to unlock.':k.desc)+'</span>'+(locked?'':saved.gear===i?'Equipped':k.cd+'s')+'</button>'
  });
  body+='<button class="row pick" data-action="assist">'+icon('heart')+'<span><b>Assist mode</b>Three extra hearts and slower enemies.</span>'+(saved.assist?'On':'Off')+'</button>';
  actions=btn('close','Done',true)
 }else if(name==='pause'){
  heading='Paused';
  body='<p><strong>'+game.def.name+'</strong> &nbsp; / &nbsp; '+timeLabel(game.time)+'</p><p>'+game.def.tip+'</p>'+
    row(gadgets[game.p.gear].name,'<button data-action="audio" id="audioPause">'+(saved.muted?'Sound off':'Sound on')+'</button>')+
    '<div class="actions">'+btn('guide','Controls')+btn('restart','Restart')+'</div>';
  actions=btn('levels','Levels')+btn('close','Resume',true)
 }else if(name==='lost'){
  canClose=false;heading='Power down';
  body='<p><strong>'+game.def.name+'</strong></p><p>'+game.def.tip+'</p><p>'+(game.checkpoint?'Your checkpoint is ready. ':'')+'For extra hearts, turn on Assist mode in the Gadget Lab.</p>';
  actions=btn('levels','Levels')+btn('retry',game.checkpoint?'Retry here':'Try again',true)
 }else if(name==='won'){
  canClose=false;heading=game.level===5?'Rift sealed!':'Core saved!';
  body=stars(game.stars)+'<p><strong>'+game.def.boss+' defeated</strong></p><p>'+(game.level===5?'All six worlds are safe. Bolt can finally head home.':'The route to '+worlds[game.level+1].name+' is open.')+'</p>'+
  row('Score',game.score)+row('Time',timeLabel(game.time));
  if(game.unlock>0)body+='<p><strong>'+gadgets[game.unlock].name+' unlocked and equipped.</strong><br>'+gadgets[game.unlock].desc+'</p>';
  actions=btn('levels','Levels')+(game.level===5?btn('home','Home',true):btn('next','Next level',true))
 }
 $('dialog').innerHTML=(canClose?'<button class="x" aria-label="Close" data-action="close">'+icon('close')+'</button>':'')+'<h2 id="dialogtitle" aria-label="'+heading+'">'+label(heading)+'</h2>'+body+'<div class="actions">'+actions+'</div>';
 if(portraitIndex>=0){
  let frame=$('dialog').querySelector('canvas');
  frame.dataset.boss=portraitIndex;
  new ResizeObserver(function(_,obs){
   if(!frame.isConnected){obs.disconnect();return}
   if(!frame.clientWidth)return;
   frame.width=frame.clientWidth*2;frame.height=frame.clientHeight*2;portrait(frame,portraitIndex)
  }).observe(frame);
 }
 $('veil').hidden=false;$(screenView).inert=true;$('tools').inert=true;$('veil').scrollTop=0;
}
function closePanel(){
 if(panel==='lost'||panel==='won')return;
 if((panel==='guide'||panel==='lab')&&dialogReturn){openPanel(dialogReturn);return}
 panel='';$('veil').hidden=true;$(screenView).inert=false;$('tools').inert=false;clearKeys()
}
function launch(i,cp=null){chosen=i;build(i,cp);show('play');draw()}
function action(name,id){
 if(!ready&&['levels','start','card','launch'].includes(name)){toast('Loading worlds…');return}
 if(name!=='audio')sfx('click');
 switch(name){
  case 'audio':toggleSound();break;
  case 'full':fullscreen();break;
  case 'start':if(progress()===6)show('levels');else launch(progress());break;
  case 'home':show('home');break;
  case 'levels':show('levels');break;
  case 'guide':case 'pause':case 'lab':openPanel(name);break;
  case 'close':closePanel();break;
  case 'card':chosen=id;openPanel('brief');break;
  case 'launch':if(chosen<=progress())launch(chosen);break;
  case 'equip':if(gadgets[id].need<=progress()){saved.gear=id;save();openPanel('lab')}break;
  case 'assist':saved.assist=!saved.assist;save();openPanel('lab');break;
  case 'retry':launch(game.level,game.checkpoint);break;
  case 'restart':launch(game.level);break;
  case 'next':chosen=game.level+1;show('levels');openPanel('brief');break;
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-action]');if(!b)return;
 wakeAudio();action(b.dataset.action,Number(b.dataset.id))
});
$('veil').addEventListener('click',e=>{if(e.target===$('veil'))closePanel()});
const bindings={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',KeyJ:'fire',KeyX:'fire',KeyK:'dash',ShiftLeft:'dash',ShiftRight:'dash',KeyW:'jump',Space:'jump',ArrowUp:'jump',KeyZ:'jump',KeyE:'skill'};
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 let code=e.code,k=bindings[code];
 if(!e.repeat)wakeAudio();
 if(screenView==='play'&&!panel&&k){e.preventDefault();if(!e.repeat)down(k);return}
 if(e.repeat)return;
 if(code==='KeyM')toggleSound();
 if(code==='KeyF')fullscreen();
 if(code==='Escape'||code==='KeyP'){
  if(panel)closePanel();else if(screenView==='play'&&!game.end)openPanel('pause');else if(screenView==='levels')show('home')
 }
 if(code==='Enter'&&document.activeElement?.tagName!=='BUTTON'){
  let b=panel?$('dialog').querySelector('.actions .gold,.actions button:only-child'):screenView==='home'?$('start'):screenView==='levels'?document.querySelector('.current'):null;
  if(b){e.preventDefault();b.click()}
 }
});
document.addEventListener('keyup',e=>held.delete(bindings[e.code]));
function pauseBlur(){clearKeys();if(screenView==='play'&&!panel&&!game.end)openPanel('pause')}
window.addEventListener('blur',pauseBlur);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseBlur()});
for(let b of document.querySelectorAll('[data-key]')){
 const release=()=>{held.delete(b.dataset.key);b.classList.remove('held')};
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);wakeAudio();down(b.dataset.key);b.classList.add('held')});
 for(let evt of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(evt,release);
 b.addEventListener('contextmenu',e=>e.preventDefault())
}
function loop(ts){
 let dt=Math.min((ts-frameTime)*.001,.066);frameTime=ts;
 if(screenView==='play'&&!panel){
  accum+=dt;
  while(accum>=1/120&&!panel){simulate(1/120);accum-=1/120}
  draw()
 }else accum=0;
 requestAnimationFrame(loop)
}
for(let el of document.querySelectorAll('[data-icon],[data-text]'))decorate(el,el.dataset.text,el.dataset.icon);
for(let i=0;i<39;i++){
 let el=document.createElement('i'),size=rand(5,18);
 el.className='spark';el.style.cssText='top:'+rand(4,94)+'%;left:'+rand(2,98)+'%;height:'+size+'px;width:'+size+'px;animation-delay:-'+rand(0,4)+'s;animation-duration:'+rand(2.7,5.7)+'s';$('sparkles').append(el)
}
logo();soundUI();show('home');
loadArt().catch(()=>toast('Could not load game art. Reload to try again.'));
requestAnimationFrame(loop);
