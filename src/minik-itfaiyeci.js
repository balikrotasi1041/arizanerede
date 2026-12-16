const jobs = [
  ["Mahalle parkı",5,"Parkın çitindeki alevi söndür.","#81bc76"],
  ["Çarşı meydanı",2,"Manavın yanındaki kasalara su tut.","#e6aa64"],
  ["Sahil sokağı",11,"İskelenin yanındaki alevleri bul.","#74bfc7"],
  ["Bahçe yolu",12,"Fidanlığın çitini birlikte koruyalım.","#92b76d"],
  ["Liman kavşağı",7,"İskeledeki sandıklara su yetiştir.","#82aebe"],
  ["Pazar sokağı",8,"Pazar tezgâhının yanını serinlet.","#efb06e"],
  ["İstasyon yolu",14,"Depo önündeki alevleri söndür.","#91aba7"],
  ["Okul bahçesi",1,"Bahçe kapısındaki son çağrı seni bekliyor.","#8ab778"]
];
const point = i => [480 + (i%4-Math.floor(i/4))*114, 104+(i%4+Math.floor(i/4))*57];
const group = (x,y,shape) => '<g transform="translate('+x+' '+y+')">'+shape+'</g>';
const poly = (p,c) => '<polygon points="'+p+'" fill="'+c+'"/>';
const oval = (x,y,w,h,c) => '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>';
const line = (d,c,w) => '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const tree = (x,y,k) => group(x,y,'<g transform="scale('+k+')">'+oval(4,1,14,5,'#739878')+line('M0 1v-19','#986748',5)+'<path d="M0-48C14-45 24-19 12-12Q-8-2-16-19Q-21-33-5-46Z" fill="#39876a"/><path d="M-4-44Q-17-40-14-24Q-10-34 2-39Z" fill="#8cca81"/></g>');
const flame = '<path d="M0 0C-25-1-23-22-15-32q-1 9 6 13Q-12-39 2-50q-2 16 8 23l4-10Q35-5 8 0Z" fill="#f56c36"/><path d="M0 0q-14-3-9-19l5 6q-1-11 6-18 0 11 6 16Q16-2 0 0Z" fill="#ffda57"/>';
const engine = oval(0,6,32,11,'#455965')+poly('-30,-12 -9,-23 25,-7 30,0 29,10 8,20 -30,2','#ab3836')+poly('-30,-12 -9,-23 25,-7 5,4','#ff8c60')+poly('5,4 24,-6 29,0 9,10','#b6e3eb')+poly('-29,-8 5,8 5,17 -29,1','#dc4738')+line('M-27-3 4 12','#ffda83',3)+oval(-19,5,4,6,'#263d4b')+oval(1,15,4,6,'#263d4b')+oval(-19,5,2,2.5,'#afc3c4')+oval(1,15,2,2.5,'#afc3c4')+line('m11 12 4-2m8-4 4-2','#fff1b0',3)+line('m-25-12 23 11 8-4-23-11Zm6-1 1 4m5-1 1 4m5-1 1 4','#f9e9cf',2)+'<path class="beacon" d="m7-9 8 4" stroke="#62e5ff" stroke-linecap="round" stroke-width="5"/>';
function house(x,y,n){
 const roof=['#dc7955','#418e86','#a05d5a','#697fa3'][n%4];
 let windows='';
 for(let i=0;i<3;i++) windows+=group(-34+11*i,-22+5.5*i,poly('0,0 7,3 7,12 0,9','#426978')+line('M1 1l4 2','#d1efe2',2));
 return group(x,y,poly('-40,0 0,20 0,-12 -40,-32','#f2dca8')+poly('0,20 38,1 38,-31 0,-12','#d59b73')+windows+poly('7,16 18,10 18,-6 7,-1','#427273')+poly('23,2 32,-3 32,-14 23,-9','#a7d9d4')+
 (n%2===0?poly('-44,-32 -24,-54 18,-34 0,-10',roof)+poly('-24,-54 14,-73 54,-53 18,-34',roof)+poly('18,-34 54,-53 40,-31 0,-10','#f6dfa5'):poly('-43,-33 -4,-53 42,-32 0,-11',roof)+line('M-42-32 0-11 41-32','#fce7bd',3))+
 (n%3===1?poly('-40,-22 0,-2 -4,5 -44,-15','#ef9861')+line('m-34-17 0 3m10 2 0 3m10 2 0 3','#fff1c5',4):''));
}
function mapArt(){
 let roads='',paving='',dash='',blocks='';
 for(let i=0;i<4;i++)for(let vertical of [false,true]){
  const start=point(vertical?i:i*4),end=point(vertical?12+i:i*4+3);
  const d='M'+start+'L'+end;
  paving+=line(d,'#d5cfab',39);roads+=line(d,'#556875',31);
  dash+='<path d="'+d+'" fill="none" stroke="#efe1ae" stroke-width="2" stroke-dasharray="10 12"/>';
 }
 for(let depth=0;depth<5;depth++)for(let i=0;i<3;i++){
  let j=depth-i;if(j<0||j>2)continue;
  let x=480+(i-j)*114,y=161+(i+j)*57,n=i+j*3;
  blocks+=group(x,y,poly('-77,0 0,-38 77,0 0,38','#c5d69c'));
  blocks+=(n===0||n===5?oval(x,y,32,14,'#e5d7a7')+oval(x,y,26,10,'#69b9bb')+tree(x-39,y,.78):house(x-8,y,n))+tree(x+43,y,.79)+tree(x+23,y+19,.45);
 }
 const boat=(x,y)=>group(x,y,poly('-19,0 21,0 12,7 -10,7','#bc7258')+poly('0,-30 0,-2 -15,-2','#fff4cb')+poly('3,-24 3,-2 16,-2','#f3a466'));
 return '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#9adddf"/><stop offset="1" stop-color="#e1f2d7"/></linearGradient><linearGradient id="sea" x2="0" y2="1"><stop stop-color="#86ccc0"/><stop offset="1" stop-color="#439a9e"/></linearGradient><pattern id="waves" width="83" height="33" patternUnits="userSpaceOnUse">'+line('M3 7q7 2 16 0m35 14h7','#aee0ce',2)+'</pattern></defs><rect width="960" height="550" fill="url(#sky)"/>'+oval(780,68,34,34,'#ffedb8')+'<path d="M0 131Q120 23 238 104T492 97Q624 39 774 107T960 80V200H0Z" fill="#96c8ad"/><path d="M0 150Q148 84 302 140T558 117Q698 86 817 135T960 112V205H0Z" fill="#77b5a2"/><path d="M0 159Q258 143 473 159T960 150V550H0Z" fill="url(#sea)"/><rect y="165" width="960" height="385" fill="url(#waves)"/>'+boat(107,209)+boat(900,367)+group(134,122,line('M0 0q8-6 15 2 7-10 13-9','#66989a',2)+line('m38-12q5-4 10 0 4-7 9-5','#66989a',2))+poly('44,278 480,61 916,278 916,291 480,510 44,291','#bc9979')+poly('44,278 480,61 916,278 480,496','#a6c98f')+paving+roads+dash+blocks;
}
const lighthouse = group(481,72,oval(0,1,13,5,'#829b79')+poly('-8,0 -4,-33 4,-33 9,0','#fff3cd')+poly('-6,-14 6,-14 7,-8 -7,-8','#dc7756')+poly('-6,-32 -6,-40 6,-40 6,-32','#527a82')+poly('-9,-40 0,-47 9,-40','#bc6550'));
const art=mapArt()+lighthouse;
const map = (active=true) => '<svg id="map" viewBox="0 0 960 550" xmlns="http://www.w3.org/2000/svg" aria-label="Kıyı mahallesinin oyun haritası">'+art+'<g id="marker" transform="translate(480 218)">'+oval(0,0,29,13,'#ffdd71')+oval(0,0,18,7,'#ef9858')+'<g transform="translate(0 -12) scale(.76)"><g class="flicker">'+flame+'</g></g></g><g id="rig" transform="translate(480 104)"><g id="facing">'+engine+'</g></g>'+(active?Array.from({length:16},(_,i)=>'<circle data-road="'+i+'" cx="'+point(i)[0]+'" cy="'+point(i)[1]+'" r="41" fill="transparent"/>').join(''):'')+'</svg>';
export const firePreview=map(false);
function foreground(n){
 const p=jobs[n], waterfront=n===2||n===4,shop=n===1||n===5,school=n===7;
 let scenery=waterfront?'<rect y="216" width="960" height="100" fill="#74babd"/>'+poly('540,234 810,234 771,270 585,270','#526f79')+poly('596,226 602,182 720,182 745,226','#faf0c9')+line('M638 185v-41m-21 54h17m16 0h17m16 0h17','#56819a',10):school||n===6?'<rect x="458" y="132" width="368" height="143" rx="5" fill="#f2cc91"/>'+poly('430,139 630,73 849,139','#b86552')+Array.from({length:6},(_,i)=>'<rect x="'+(480+55*i)+'" y="169" width="31" height="38" rx="4" fill="#699baf"/>').join(''):tree(620,258,2.1)+tree(805,265,2.9)+tree(490,245,1.5);
 let object=shop?'<rect x="412" y="224" width="402" height="110" rx="6" fill="#b77649"/>'+poly('397,233 443,161 779,161 833,233','#f6d697')+Array.from({length:5},(_,i)=>poly((419+i*79)+',226 '+(445+i*67)+',163 '+(478+i*67)+',163 '+(458+i*79)+',226','#dc7756')).join('')+line('M420 268h382','#eabd81',14):waterfront||n===6?Array.from({length:4},(_,i)=>group(417+95*i,246-(i%2)*14,'<rect width="90" height="77" rx="3" fill="#bc8451" stroke="#8b623e" stroke-width="4"/>'+line('m7 8 75 60m-75 0L80 8','#e1b077',7))).join(''):line('M391 274h435m-435 29h435','#b77952',10)+Array.from({length:13},(_,i)=>poly((390+34*i)+',318 '+(390+34*i)+',248 '+(400+34*i)+',239 '+(410+34*i)+',248 '+(410+34*i)+',318','#e9b981')).join('');
 let hero=group(222,357,oval(0,1,49,12,'#9aa17b')+line('M-16-45 -20-9 -34-5m49-40 6 35 13 5','#344c59',15)+'<path d="M-26-84Q0-98 19-78l14 44-58 3Z" fill="#d79b3e"/>'+line('M-24-45 27-47','#fcdf77',8)+oval(-3,-101,20,24,'#ba815b')+poly('-29,-109 -20,-127 -6,-134 10,-131 20,-117 26,-113 24,-107 -29,-104','#e8b13f')+line('M-27-107 23-111','#fff1aa',5)+oval(10,-102,2,2,'#344959')+line('M6-91q6 3 10-2','#84583f',2)+line('M6-76 22-62 47-71','#e9ae51',13)+line('M43-70 62-78','#4c6470',10));
 return '<rect width="960" height="420" fill="#bfe5dc"/>'+oval(830,58,32,32,'#fff1ba')+'<path d="M0 157Q120 73 258 147T544 131Q755 62 960 146V272H0Z" fill="#91bea0"/><rect y="247" width="960" height="173" fill="'+p[3]+'"/>'+scenery+object+'<path d="M0 333q360-45 960 5v82H0Z" fill="#dbcb9f"/>'+group(90,290,'<g transform="scale(3.1)">'+engine+'</g>')+line('M22 309Q9 365 101 359T216 353Q247 350 265 288','#956144',9)+line('M22 309Q9 365 101 359T216 353Q247 350 265 288','#e3aa63',5)+hero;
}
const clientRun=String.raw`function run(jobs,point,scenes,flame){
 const el=id=>document.getElementById(id),pos=(node,x,y)=>node.setAttribute('transform','translate('+x+' '+y+')');
 let audio=null,sound=false;
 function note(freq,duration,delay=0,type='sine'){
  if(!sound||!audio)return;const t=audio.currentTime+delay,osc=audio.createOscillator(),gain=audio.createGain();
  osc.type=type;osc.frequency.value=freq;gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.055,t+.025);gain.gain.exponentialRampToValueAtTime(.001,t+duration);osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+duration+.01)
 }
 el('sound').onclick=()=>{if(!sound){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio=audio||new AC();audio.resume().catch(()=>{})}sound=!sound;el('sound').setAttribute('aria-pressed',String(sound));el('sound').textContent=sound?'Ses açık':'Sesi aç';if(sound)note(520,.2)};
 let job=0,at=0,busy=false,mode='map',wet=new Set(),faces=1,hydrated=false;
 const dots=[...document.querySelectorAll('[data-road]')],dir=[...document.querySelectorAll('[data-step]')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pump=()=>job>=4?(jobs[job][1]+6)%16:-1;
 const station=()=>!hydrated&&pump()>=0?pump():jobs[job][1];
 function drawMap(){
  const goal=station(),[gx,gy]=point(goal),fill=goal!==jobs[job][1];
  pos(el('marker'),gx,gy);el('marker').style.display=fill?'none':'';
  pos(el('hydrant'),gx,gy);el('hydrant').style.display=fill?'':'none';
  el('task').textContent=jobs[job][0];el('count').textContent=(job+1)+' / 8';
  el('hint').textContent=fill?'Önce mavi su damlasına git ve depoyu doldur.':'Alevin olduğu kavşağa dokun veya oklarla sür.';
  dir.forEach(b=>{const d=Number(b.dataset.step),next=at+d;b.disabled=busy||next<0||next>15||Math.abs(next%4-at%4)+Math.abs((next>>2)-(at>>2))!==1});
 }
 function view(m){mode=m;el('mapwrap').hidden=m!=='map';el('firewrap').hidden=m==='map';el('pad').hidden=m!=='map';el('continue').hidden=m!=='done'}
 function start(){el('award').innerHTML='';busy=false;wet.clear();hydrated=job<4||at===pump();view('map');pos(el('rig'),...point(at));drawMap();el('status').textContent=jobs[job][2]}
 function drive(to){
  if(mode!=='map'||busy||at===to||to<0||to>15)return;
  const route=[];let k=at;
  while(k%4!==to%4){k+=Math.sign(to%4-k%4);route.push(k)}
  while(k!==to){k+=4*Math.sign(to-k);route.push(k)}
  busy=true;drawMap();
  function step(){
   const next=route.shift(),[x,y]=point(at),[tx,ty]=point(next),t=performance.now();
   faces=tx>=x?1:-1;el('facing').setAttribute('transform','scale('+faces+' 1)');
   function frame(now){let p=Math.min(1,(now-t)/(reduced?70:430));pos(el('rig'),x+(tx-x)*p,y+(ty-y)*p);if(p<1){requestAnimationFrame(frame);return}at=next;
    if(!hydrated&&at===pump()){hydrated=true;el('status').textContent='Su deposu doldu! Şimdi yangın yerine git.';drawMap()}
    if(at===jobs[job][1]&&hydrated){busy=false;arrival();return}
    if(route.length)step();else{busy=false;drawMap()}
   }requestAnimationFrame(frame)
  }step()
 }
 let targets=[],pending=[];
 function arrival(){pending=[];view('fire');note(523,.18);note(659,.23,.16);targets=job<2?[[620,290]]:job<5?[[510,281],[725,294]]:[[477,286],[646,264],[793,305]];
  el('background').innerHTML=scenes[job];el('targets').innerHTML=targets.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')" data-fire="'+i+'" role="button" tabindex="0" aria-label="'+(i+1)+'. aleve su sık"><rect x="-60" y="-105" width="120" height="130" fill="transparent"/><g transform="scale(1.55)"><g class="flicker">'+flame+'</g></g></g>').join('');
  el('status').textContent='Hortum hazır';el('hint').textContent='Hortumu sürükleyip alevin üzerinde bırak veya aleve dokun.';el('stream').setAttribute('d','');
  el('targets').querySelectorAll('[data-fire]').forEach(b=>{b.onclick=()=>spray(b);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();spray(b)}}})
 }
 const closeup=el('closeup');let pointer=null,aim=null;
 function aimAt(e){
  const m=closeup.getScreenCTM();if(!m)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());aim=[p.x,p.y];
  el('stream').setAttribute('d','M284 279 Q'+((p.x+284)/2)+' '+(Math.min(279,p.y)-78)+' '+p.x+' '+p.y);
 }
 closeup.onpointerdown=e=>{if(mode!=='fire'||busy||pointer!==null)return;pointer=e.pointerId;closeup.setPointerCapture(pointer);aimAt(e)};
 closeup.onpointermove=e=>{if(e.pointerId===pointer)aimAt(e)};
 closeup.onpointercancel=()=>{pointer=null;aim=null;if(!busy)el('stream').setAttribute('d','')};
 closeup.onpointerup=e=>{
  if(pointer!==e.pointerId)return;aimAt(e);pointer=null;el('stream').setAttribute('d','');if(!aim)return;
  const hit=targets.findIndex(([x,y],i)=>!wet.has(i)&&Math.hypot((aim[0]-x)/68,(aim[1]-y+34)/84)<=1);
  if(hit>=0)spray(el('targets').querySelectorAll('[data-fire]')[hit]);else el('hint').textContent='Suyu aleve doğru sürükle, alevin üzerinde bırak.';
 };
 function spray(b){
  const i=Number(b.dataset.fire);if(mode!=='fire'||wet.has(i))return;if(busy){if(!pending.includes(b))pending.push(b);return}busy=true;
  const [x,y]=targets[i],t=performance.now();
  function frame(now){const p=Math.min(1,(now-t)/(reduced?180:830));el('stream').setAttribute('d','M284 279 Q'+((x+284)/2)+' '+(Math.min(y,279)-78+Math.sin(p*21)*4)+' '+x+' '+(y-26));b.style.opacity=1-p;
   if(p<1){requestAnimationFrame(frame);return}b.style.visibility='hidden';wet.add(i);busy=false;el('stream').setAttribute('d','');
   if(wet.size===targets.length){view('done');
    const badges={1:'Hortum ustası',4:'Su ikmali ustası',7:'Mahalle kahramanı'};
    if(badges[job])el('award').innerHTML='<g transform="translate(480 79)"><rect x="-148" y="-27" width="296" height="54" rx="27" fill="#234d4b"/><circle cx="-115" cy="0" r="18" fill="#f3c560"/><path d="m-115-12 3 8 9 1-7 5 2 8-7-5-7 5 2-8-7-5 9-1Z" fill="#aa642e"/><text x="13" y="7" text-anchor="middle" font-family="system-ui" font-size="23" font-weight="700" fill="#fff1c9">'+badges[job]+'</text></g>';
    note(523,.18);note(659,.18,.15);note(784,.34,.29);el('status').textContent=job===7?'Sekiz çağrı tamamlandı!':'Yangın söndü!';el('hint').textContent=job===7?'Kıyı mahallesindeki bütün duraklara yardım ettin.':jobs[job][0]+' yeniden güvende.';el('continue').textContent=job===7?'Yeniden oyna':'Sonraki çağrı →';el('continue').focus({preventScroll:true})}
   else{el('status').textContent=wet.size+' / '+targets.length+' alev söndü';el('targets').querySelector('[data-fire]:not([style*="hidden"])')?.focus({preventScroll:true});while(pending.length&&!busy)spray(pending.shift())}
  }requestAnimationFrame(frame)
 }
 dots.forEach(b=>b.onclick=()=>drive(Number(b.dataset.road)));dir.forEach(b=>b.onclick=()=>drive(at+Number(b.dataset.step)));
 document.addEventListener('keydown',e=>{if(mode!=='map'||(document.activeElement!==document.body&&!el('mission').contains(document.activeElement)))return;let d={ArrowUp:-4,ArrowRight:1,ArrowDown:4,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();dir.find(b=>+b.dataset.step===d)?.click()});
 el('continue').onclick=()=>{if(job===7){job=0;at=0}else job++;start()};start()
}`;
const style = `
*{box-sizing:border-box}body{margin:0;background:#f6f1e5;color:#173b3a;font:16px system-ui,sans-serif}
#mission{max-width:940px;margin:auto;padding:18px 24px 10px}#mission a{color:#355c55;text-decoration:none;font-weight:650}
.game-head{display:flex;align-items:center;gap:15px;margin:16px 0}.badge{display:grid;place-items:center;background:#ca4e33;color:#fff2ce;width:60px;height:64px;clip-path:polygon(0 0,100% 0,95% 73%,50% 100%,5% 73%)}.badge svg{width:38px}
h1{font:850 clamp(30px,5vw,55px)/1.05 system-ui,sans-serif;letter-spacing:-.06em;margin:0}
.game-head p{margin:5px 0 0;color:#5b6556}.console{border-radius:22px;background:#173f40;overflow:hidden;box-shadow:0 12px 27px #20423724}.band,.controls{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 22px;color:#fff4d9}.band{border-bottom:3px solid #e6b560}.band span{font-size:.88rem;color:#e9d49e}.band strong{font-size:1.15rem}.switches{white-space:nowrap;flex-shrink:0;display:flex;gap:8px;align-items:center}#sound{border:1px solid #90aaa0;border-radius:8px;background:transparent;color:#fff1cf;font:650 14px system-ui;padding:7px 10px;min-height:38px;cursor:pointer}.band .number{font:700 15px monospace;background:#305657;border-radius:9px;padding:7px 13px;color:#fff3c7}.stage{background:#83c8bf}#closeup{touch-action:none}.stage svg{display:block;width:100%;height:auto;max-height:none}.controls{min-height:76px}.controls b{font-size:1.05rem}.controls p{color:#e2e9d9;font-size:.92rem;line-height:1.4;margin:4px 0}.pad{display:flex;gap:5px;flex-shrink:0}.pad button,#continue{border:0;border-radius:12px;background:#fff2d0;color:#1c4544;font:750 22px system-ui;min-width:46px;min-height:46px;cursor:pointer}.pad button:disabled{background:#40605d;color:#93a6a0;cursor:default}#continue{background:#ffd06f;font-size:16px;padding:8px 18px;flex-shrink:0}
[hidden]{display:none!important}button:focus-visible,[data-fire]:focus-visible{outline:3px solid #ffbc51;outline-offset:-3px}[data-road],[data-fire]{cursor:pointer}.flicker{transform-origin:0 0;animation:dance .75s ease-in-out infinite alternate}.beacon{animation:light 1.25s ease-in-out infinite alternate}#stream{stroke-dasharray:13 3;animation:flow .32s linear infinite}
@keyframes dance{to{transform:skewX(5deg) scale(.91,1.09)}}@keyframes light{to{stroke:#fbf4ab}}@keyframes flow{to{stroke-dashoffset:-32}}
@media(max-width:620px){#mission{padding:12px 9px}.game-head{margin:12px 4px;gap:9px}.game-head p{font-size:13px}.badge{width:44px;height:50px}.badge svg{width:29px}.band,.controls{padding:10px 13px}.band strong{font-size:1rem}.console{border-radius:16px}.stage svg{max-height:none}.controls{align-items:flex-start;flex-direction:column;gap:7px}.pad{width:100%}.pad button{flex:1}.controls p{margin:3px 0}.stage{overflow:hidden}#map{width:113%;margin-left:-6.5%}#closeup{width:109%;margin-left:-4.5%}}
@media(prefers-reduced-motion:reduce){.flicker,.beacon,#stream{animation:none}}
`;
const hyd='<g id="hydrant" style="display:none">'+oval(0,0,29,14,'#87e6f2')+'<path d="M0-43Q-28-15-9-8Q9 0 14-14Q15-25 0-43Z" fill="#217ab5" stroke="#fff4d3" stroke-width="3"/></g>';
export const fireHtml='<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Minik İtfaiyeci · Kıyı Mahallesi | Bin Dolu Oyun</title><link rel="canonical" href="https://bindoluoyun.com/oyunlar/minik-itfaiyeci/"><meta name="description" content="Kıyı mahallesinde itfaiye aracını sür, su deposunu doldur ve sekiz çağrıda hortumu alevlere yönelt."><style>'+style+'</style></head><body><main id="mission"><a href="/">← Oyunlara dön</a><header class="game-head"><span class="badge" aria-hidden="true"><svg viewBox="-24 -53 52 58">'+flame+'</svg></span><div><h1>Minik İtfaiyeci</h1><p>Kıyı Mahallesi İtfaiye Ekibi</p></div></header><section class="console"><div class="band"><div><span>Görev yeri &nbsp; / &nbsp;</span><strong id="task">Mahalle parkı</strong></div><div class="switches"><button id="sound" aria-pressed="false">Sesi aç</button><span class="number" id="count">1 / 8</span></div></div><div class="stage" id="mapwrap">'+map().replace('<g id="rig"',hyd+'<g id="rig"')+'</div><div class="stage" id="firewrap" hidden><svg id="closeup" viewBox="0 0 960 420" xmlns="http://www.w3.org/2000/svg" aria-label="Yangına müdahale alanı"><g id="background"></g><g id="targets"></g><path id="stream" fill="none" stroke="#8ee5fb" stroke-width="9" stroke-linecap="round" pointer-events="none"/><g id="award" pointer-events="none"></g></svg></div><div class="controls"><div aria-live="polite"><b id="status"></b><p id="hint"></p></div><div class="pad" id="pad">'+[[-1,'↖','Sol üst'],[-4,'↗','Sağ üst'],[4,'↙','Sol alt'],[1,'↘','Sağ alt']].map(([d,a,label])=>'<button data-step="'+d+'" aria-label="'+label+' kavşağa git">'+a+'</button>').join('')+'</div><button hidden id="continue">Sonraki çağrı →</button></div></section></main><script>('+clientRun+')('+JSON.stringify(jobs)+','+'i=>[480+(i%4-Math.floor(i/4))*114,104+(i%4+Math.floor(i/4))*57]'+','+JSON.stringify(jobs.map((_,i)=>foreground(i)))+','+JSON.stringify(flame)+')</script></body></html>';
