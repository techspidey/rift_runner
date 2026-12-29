'use strict';
const $=id=>document.getElementById(id);
const glyphs={
 A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',
 G:'0f10101711110f',H:'1111111f111111',I:'1f04040404041f',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',
 M:'111b1515111111',N:'11191513111111',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',
 S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'1111111515150a',X:'11110a040a1111',
 Y:'11110a04040404',Z:'1f01020408101f',0:'0e11131519110e',1:'040c040404040e',2:'1e01010e10101f',3:'1e01010e01011e',
 4:'02060a121f0202',5:'1f10101e01011e',6:'0e10101e11110e',7:'1f010204080808',8:'0e11110e11110e',9:'0e11110f01010e',
 '!':'04040404040004','/':'01010204081010','-':'0000001f000000','+':'0004041f040400','?':'0e110102040004',':':'00040000000400',
 '.':'00000000000606',"'":'04040000000000'
};
function label(t){
 let path='',x=0;
 for(let c of t.toUpperCase()){
  if(c===' '){x+=3.7;continue}
  let data=glyphs[c]||glyphs['?'];
  for(let y=0;y<7;y++){
   let bits=parseInt(data.slice(y*2,y*2+2),16);
   for(let i=0;i<5;i++)if(bits & (16>>i))path+='M'+(x+i).toFixed(1)+' '+y+'h1.38v1.14h-1.38Z';
  }
  x+=7;
 }
 return '<svg aria-hidden="true" class="letter" viewBox="0 0 '+(x-1.6)+' 7.15" fill="currentColor"><path d="'+path+'"/></svg>';
}
const icons={
 play:'M3 1H6V3H9V5H12V7H15V10H12V12H9V14H6V16H3Z',
 star:'M7 0H9V3H10V5H16V7H15V8H14V9H12V12H13V16H11V15H9V14H7V15H5V16H3V12H4V9H2V8H1V7H0V5H6V3H7Z',
 bolt:'M8 0H15L10 6H15L4 16L6 10H1Z',
 pad:'M3 2H7V4H9V2H13V3H15V6H16V14H13V13H12V11H4V13H3V14H0V6H1V3H3Z M3 5V7H1.6V8.6H3V10H5V8.6H6.5V7H5V5Z M9.5 7.8V9.8H11.5V7.8Z M12 5V7H14V5Z',
 map:'M0 3L5 1L11 3L16 1V13L11 15L5 13L0 15Z M5 3L5 11L6.5 11.5V3.5Z M10 4.8V13L11.5 13V4.8Z',
 home:'M0 7L8 0L16 7V9H14V16H10V10H6V16H2V9H0Z',
 expand:'M0 0H6V2H2V6H0Z M10 0H16V6H14V2H10Z M0 10H2V14H6V16H0Z M16 10V16H10V14H14V10Z',
 shrink:'M6 6H0V4H4V0H6Z M10 6V0H12V4H16V6Z M6 10V16H4V12H0V10Z M10 10H16V12H12V16H10Z',
 audio:'M0 5H3L8 1V15L3 11H0Z M10 5H12V11H10Z M12 2H14V4H12Z M14 4H16V12H14Z M12 12H14V14H12Z',
 mute:'M0 5H3L8 1V15L3 11H0Z M10 5H12L13 6L14 5H16V7L15 8L16 9V11H14L13 10L12 11H10V9L11 8L10 7Z',
 close:'M1 3L3 1L8 6L13 1L15 3L10 8L15 13L13 15L8 10L3 15L1 13L6 8Z',
 pause:'M2 1H6V15H2Z M10 1H14V15H10Z',
 lock:'M4 2H5V1H11V2H12V3H13V7H15V16H1V7H3V3H4Z M6 3V4H5V7H11V4H10V3Z M7 10V14H9V10Z',
 left:'M1 7L9 0V5H15V11H9V16H8L1 9Z',right:'M15 7L7 0V5H1V11H7V16H8L15 9Z',
 dash:'M0 2H4L10 8L4 14H0L6 8Z M7 2H11L17 8L11 14H7L13 8Z',
 up:'M7 1L0 9H5V15H11V9H16L9 1Z',fire:'M0 8L8 1H14V7L7 14L6 10Z M7 6L10 3H12V5L9 8Z M0 14L4 10L6 12L2 16H0Z',
 heart:'M0 3H2V1H6V3H10V1H14V3H16V9H14V11H12V13H10V15H6V13H4V11H2V9H0Z'
};
function icon(n){return '<svg class="icon '+n+'" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="'+icons[n]+'"/></svg>'}
function decorate(el,txt,ic){
 el.innerHTML=(ic?icon(ic):'')+(txt?label(txt):'');
 if(txt)el.setAttribute('aria-label',txt);
}
function logo(){
 // Each row of the logotype is drawn on an oblique pixel grid.
 const chars={
 R:['111111110','111111111','111000111','111000111','111111110','111111100','111011110','111001111','111000111'],
 I:['111111','111111','011110','011110','011110','011110','011110','111111','111111'],
 F:['11111111','11111111','11100000','11100000','11111110','11111110','11100000','11100000','11100000'],
 T:['111111111','111111111','000111000','000111000','000111000','000111000','000111000','000111000','000111000'],
 U:['111000111','111000111','111000111','111000111','111000111','111000111','111000111','111111111','011111110'],
 S:['011111111','111111111','111000000','111000000','011111110','000000111','000000111','111111111','111111110'],
 H:['111000111','111000111','111000111','111000111','111111111','111111111','111000111','111000111','111000111']
 };
 let lines=[['RIFT',35,9,['#fff','#ebffff','#b1f5ff','#58d5ff','#43aaff','#1d61d3']],['RUSH',23,61,['#ffffb1','#fff65b','#ffe43a','#ffb314','#ff7b11','#d93817']]];
 let out='<svg viewBox="0 0 246 125" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
 let layers=['','','','','',''];
 for(const [word,ox,oy,pal] of lines){
  let paths=['','','','','',''],path='';
  for(let row=0;row<45;row++){
   const line=word.split('').map(c=>chars[c][Math.floor(row/5)]).join('0');
   let x=ox+Math.floor((45-row)/4),y=row+oy;
   for(let m of line.matchAll(/1+/g)){
    let a=x+m.index*5,b=m[0].length*5;
    let d='M'+a+' '+y+'h'+b+'v1.08h-'+b+'Z';path+=d;
    let c=row<2?0:row<22?1:row<32?2:row<39?3:4;paths[c]+=d;
    paths[5]+='M'+a+' '+y+'h1.65v1.1h-1.65Z';
   }
  }
  for(let i=0;i<3;i++)layers[i]+='<path stroke-linejoin="round" transform="translate('+[0,0,0][i]+' '+[7,0,4][i]+')" fill="'+['#061138','#081644',pal[5]][i]+'" stroke="'+['#061138','#081644',pal[5]][i]+'" stroke-width="'+[10,10,1.4][i]+'" d="'+path+'"/>';
  paths.forEach((p,i)=>layers[3]+='<path fill="'+pal[i===5?0:i]+'" d="'+p+'"/>');
 }
 const bolt='M243 4H224L207 31H219L204 54L245 21H231Z';
 out+='<path d="M2 19H58L50 27H13Z M13 33H52L45 40H22Z M4 71H41L33 78H14Z M13 83H40L35 89H22Z" fill="#8eedff" stroke="#081644" stroke-width="4"/>';
 out+=layers.join('')+'<path d="'+bolt+'" fill="#ff7510" stroke="#07143c" stroke-width="7" transform="translate(0 3)"/><path d="'+bolt+'" fill="#fff22c" stroke="#07143c" stroke-width="5"/><path fill="#ffae11" d="M213 29H233L212 47L221 31H212Z"/><path fill="#fff9ad" d="M225 7H238L234 11H223Z"/>';
 for(let [x,y,n] of [[28,9,1],[233,48,.92],[13,106,.7],[238,84,.54],[69,4,.52]]){
  out+='<path transform="translate('+x+' '+y+') scale('+n+')" d="M-1 -7H1V-3H3V-1H7V1H3V3H1V7H-1V3H-3V1H-7V-1H-3V-3H-1Z" fill="#fff"/>';
 }
 $('logo').innerHTML=out+'</svg>';
}

