// Uzay Kolonisi · oyun alanı, atölye, kayıt ve kontrol kodu
export const spaceHtml=String.raw`<!doctype html>
<html lang="tr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Uzay Kolonisi – Gezegen Kurma Oyunu | Bin Dolu Oyun</title>
<meta name="description" content="Ömer Ali ile uzay kolonisi kur. 13 bölümde maden topla, buzları erit, oksijen üret ve bir gezegeni yaşanabilir hâle getir. Ücretsiz ve reklamsız oyna.">
<link rel="canonical" href="https://bindoluoyun.com/oyunlar/uzay-kolonisi/">
<meta property="og:image" content="https://bindoluoyun.com/oyunlar/uzay-kolonisi/koloni.jpg">
<meta property="og:url" content="https://bindoluoyun.com/oyunlar/uzay-kolonisi/">
<style>
body{margin:0;background:#eff4fc;color:#14254a;font:16px/1.4 ui-rounded,"Avenir Next",system-ui,sans-serif}
#uzay,#uzay *{box-sizing:border-box}
#uzay{--mint:#79f3cf;--night:#101f43;--gold:#ffda74;--edge:#45669b;width:min(1060px,97%);margin:auto;padding:6px 0 14px}
#uzay .top,#uzay .row{display:flex;align-items:center;gap:10px}
#uzay .top{justify-content:space-between;padding:0 5px 8px;flex-wrap:wrap}
#uzay .heading{display:flex;align-items:center;gap:12px}#uzay .ava{border-radius:50%;width:68px;height:68px;border:3px solid white;box-shadow:0 3px 12px #102f582b}
#uzay h1,#uzay h2,#uzay p{margin:0}#uzay h1{font-size:clamp(23px,3vw,32px);letter-spacing:-.04em;line-height:1.08}
#uzay .top p{font-size:14px;margin-top:3px}
#uzay button{font:inherit;font-weight:800;line-height:1.25;cursor:pointer;border:0;border-radius:14px;background:#2a416d;color:white;min-height:44px;padding:10px 14px;touch-action:manipulation;box-shadow:inset 0 -3px 0 #00153535;transition:filter .15s,transform .15s}
#uzay button:not(:disabled):hover{filter:brightness(1.12)}#uzay button:active{transform:translateY(2px)}#uzay :focus-visible{outline:3px solid #fd9654;outline-offset:2px}
#uzay .glass{background:#112346;border:2px solid #273f6b;border-radius:26px;overflow:hidden;box-shadow:0 9px 0 #0b1631,0 18px 28px #1d285b24;color:white}
#uzay .hud,#uzay .bottom{display:flex;align-items:center;gap:10px;padding:10px 14px}
#uzay .hud{background:linear-gradient(100deg,#132749,#24365e)}
#uzay #stage{font-size:14px;color:#c4ddff;display:block}
#uzay #project{font-weight:850;font-size:20px;letter-spacing:-.035em}
#uzay .grow{flex:1;min-width:0}#uzay .tools{display:flex;gap:6px}
#uzay .tools button{background:#344e79;font-size:14px;min-width:44px;padding:8px 12px}
#uzay .tools #science{color:var(--gold)}#uzay .scene{position:relative;line-height:0}
#uzay canvas{display:block;width:100%;height:auto;aspect-ratio:8/5;cursor:pointer;touch-action:manipulation}
#uzay .bottom{gap:8px;background:#132749}
#uzay .ore{display:grid;grid-template-columns:repeat(3,1fr);flex:1.6;gap:8px}
#uzay .ore button{padding:8px 5px;position:relative;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px;min-height:56px;border:1px solid #425c85}
#uzay .ore button b{font-size:17px}#uzay .ore button[data-full="1"]{background:#17565e;color:#a2ffe5;border-color:#37978c}
#uzay .ore button[data-busy="1"]{border-color:#ffe18a;background:#51446c}
#uzay .ore i,.gem{display:inline-block;background:var(--c);height:18px;width:15px;clip-path:polygon(52% 0,100% 34%,86% 82%,45% 100%,10% 75%,0 31%);flex-shrink:0}
#uzay button.gold{background:var(--gold);color:#15264a}#uzay button.mint{background:var(--mint);color:#0e3740}
#uzay #action{flex:1;min-height:56px;font-size:17px}
#uzay .say{padding:8px 14px 11px;font-size:15px;text-align:center;color:#dfeaff;min-height:38px}
#uzay .meters{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;background:#0f1d3d;padding:8px 15px}
#uzay .meters span{display:flex;align-items:center;justify-content:space-between;gap:3px;color:#e3edff;font-size:13px}
#uzay .meters i,#uzay .meter{display:block;height:6px;border-radius:8px;background:#445580;margin-top:4px;overflow:hidden}
#uzay .meters em,#uzay .meter i{display:block;height:100%;border-radius:8px;background:var(--c,#58eac0);transition:width .45s}
#uzay .tips{text-align:center;font-size:14px;margin:20px 5px 0;color:#485d79}
#uzay #save{font-size:12px;text-align:center;padding-top:5px}
#uzay dialog{color:white;background:#152a50;border:1px solid #627dad;border-radius:24px;width:min(480px,96%);max-height:92dvh;padding:20px;box-shadow:0 18px 56px #060a25a8;overscroll-behavior:contain}
#uzay dialog::backdrop{background:#060e28ad;backdrop-filter:blur(3px)}
#uzay dialog h2{font-size:22px;flex:1;letter-spacing:-.04em}#uzay dialog p{margin:12px 0;color:#e3ecff}
#uzay .wide{width:100%;margin-top:10px}#uzay button:disabled{opacity:.62;cursor:default}
#uzay .slot{border-radius:14px;background:#243c66;margin-top:9px;padding:12px;display:flex;align-items:center;gap:9px}
#uzay .slot div{flex:1}#uzay small{display:block;font-size:13px;font-weight:500;color:#d3e3ff}
#uzay .state{font-size:14px;font-weight:700;color:var(--mint)}#uzay #win{text-align:center;color:var(--mint);font-size:22px;font-weight:800}
#uzay .puzzle{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:14px 0}
#uzay .puzzle button{font-size:24px;min-width:52px;min-height:54px}
#uzay .puzzle button.done{opacity:1;background:#185756;color:#99ffd4}
#uzay .puzzle .space{flex:1;text-align:center;font-size:22px;min-width:62px}
#uzay .space strong{display:block;color:#ffe594;margin:4px 0}#uzay .space button{width:100%}
#uzay .pipe{display:grid;gap:6px;max-width:340px;margin:18px auto}#uzay .pipe button{padding:4px;display:grid;place-items:center;aspect-ratio:1;min-width:0}
#uzay .pipe svg{width:100%;height:auto}#uzay .pipe .wired{background:#126264}
#uzay .tab{display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid #3c5274;font-size:15px;padding:10px 0}#uzay .tab b{color:#76ecd3}
#uzay .banner{font-size:14px;font-weight:800;color:#ffde84;text-transform:uppercase;letter-spacing:.04em}
#uzay .presentation{width:100%;max-height:170px;object-fit:cover;border-radius:16px;margin-top:12px}
#uzay .pop{position:absolute;left:50%;top:4%;transform:translateX(-50%);border-radius:14px;background:#112247ed;color:white;font-weight:750;font-size:15px;padding:10px 14px;max-width:72%;line-height:1.3;width:max-content;text-align:center;pointer-events:none}
#uzay .pop:empty{display:none}
@media(min-width:761px){#uzay{width:min(97%,980px,max(670px,calc((100dvh - 308px)*1.6)))}#uzay .top{gap:3px}#uzay .top p{max-width:342px}}
@media(max-width:760px){#uzay .top{padding:0 5px 8px;gap:3px}#uzay .heading{gap:8px}#uzay .ava{width:51px;height:51px}#uzay .top p{font-size:13px}#uzay .glass{border-radius:18px}#uzay .hud{padding:9px;gap:5px}#uzay .tools{gap:4px}#uzay .tools button{font-size:12px;padding:6px;min-width:38px;border-radius:10px}#uzay #project{font-size:16px}#uzay #stage{font-size:12px}#uzay .bottom{display:grid;padding:8px}#uzay .ore{gap:6px}#uzay .ore button{font-size:13px;min-height:49px;gap:4px;padding:6px 2px}#uzay .ore button b{font-size:15px}#uzay .ore i{width:11px;height:14px}#uzay #action{min-height:48px;font-size:16px}#uzay .say{font-size:14px;padding:4px 9px 10px}#uzay .meters{gap:8px;padding:8px}#uzay .meters span{font-size:11px;flex-wrap:wrap}#uzay .pop{font-size:13px;padding:6px 9px}#uzay .tips{font-size:12px}#uzay dialog{padding:15px}}
@media(max-width:410px){#uzay .tools button{min-width:39px;padding:4px}#uzay .tools #atlas{min-width:66px}#uzay .tools #science{max-width:65px}#uzay #project{font-size:15px}#uzay .meters span{flex-direction:column;align-items:flex-start}#uzay .ore button{font-size:12px}#uzay .ore button b{font-size:14px}}
@media(prefers-reduced-motion:reduce){#uzay *{transition:none!important}}
#uzay .pilot{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 12px 6px}
#uzay .pilot button{font-size:14px;border:1px solid #47618f;min-height:44px;background:#20375f;color:#bfe7ff}
#uzay .pilot #workbench{color:#9affdf}
#uzay .tools button,#uzay .hud .grow{flex-shrink:0}
#uzay button[hidden],#uzay [hidden]{display:none!important}
#uzay .presentation{height:auto;max-height:none;display:block}
#uzay .tab{width:100%;padding:8px 12px;border-radius:9px;margin:4px 0;background:#233d6a}
#uzay .tab:disabled{opacity:.72}
#uzay #album{display:flex;justify-content:space-between;gap:8px}
#uzay .pop{left:2%;transform:none;font-size:clamp(12px,2.8vw,15px);padding:6px 10px;color:#fff4b3}
#uzay #say{padding-top:3px;min-height:50px}
#uzay .space{border-radius:14px;background-color:#233c65;padding:5px}
#uzay .puzzle.aim .space{min-width:44px;padding:4px}
#uzay .aim button{min-width:38px;padding:6px}
#uzay .puzzle.mix .space{min-width:76px;padding:3px}
#uzay .puzzle .space small{min-height:38px}
#uzay .puzzle .space button+button{margin-left:4px}
#uzay .scene canvas:focus-visible{outline-offset:-4px}
#uzay .slot button{min-width:72px}
#uzay .ribbon{height:5px;background:#293855}
#uzay .ribbon div{height:100%;background:linear-gradient(90deg,#7cc8ff,#8df4ca);transition:width .45s}
#uzay .hints{margin:6px auto;font-size:14px;color:#9bf4dc}
#uzay #flight-progress{font-size:14px;color:#9bf4dc;text-align:center;margin-bottom:4px}
#uzay .tools #atlas{white-space:nowrap}
#uzay .ore button[data-full="1"]{opacity:1}
#uzay #action:disabled{opacity:1;background:#354976;color:#d7e5fa}
#uzay :where(.tips,#save){line-height:1.35}
@media(max-width:760px){#uzay #bdo-site-brand img{height:54px;width:34px;flex-basis:34px}#uzay #bdo-site-brand strong{font-size:16px}#uzay .pilot{padding:0 8px 4px}#uzay .pilot button{font-size:13px;padding:5px}#uzay .tips{margin-top:18px}#uzay #say{min-height:52px}#uzay .heading h1{font-size:20px}#uzay .heading p{display:none}#uzay .ava{width:42px;height:42px}#uzay .heading{gap:5px}#uzay .top{padding:0 0 4px}#uzay .hud{padding:7px}#uzay .tools button{min-width:40px}}
@media(max-width:380px){#uzay .heading h1{font-size:17px}#uzay #bdo-site-brand strong{font-size:14px}#uzay #bdo-site-brand small{font-size:9px}#uzay .hud{flex-wrap:wrap;justify-content:center}#uzay .hud .grow{flex:1 0 108px}#uzay .tools button{font-size:11px}#uzay .tools #atlas{min-width:58px}#uzay #project{font-size:14px}#uzay .ore button{flex-wrap:wrap}#uzay .ore i{display:none}#uzay .puzzle{gap:4px}}
@media(min-width:761px) and (max-height:940px){#uzay{width:min(94%,1020px)}#uzay .glass{display:grid;grid-template-columns:minmax(0,1fr) 280px;grid-template-rows:auto auto auto 1fr auto auto;align-items:center}#uzay .hud,#uzay .ribbon{grid-column:1/-1}#uzay .scene{grid-row:3/7;grid-column:1}#uzay .meters{grid-template-columns:repeat(2,1fr)}#uzay .bottom{display:flex;flex-direction:column;align-items:stretch;padding:10px}#uzay .ore{display:flex;flex-direction:column;gap:6px}#uzay .ore button{min-height:40px;justify-content:space-between;padding:4px 16px}#uzay .ore button b{margin-left:auto}#uzay .pilot button{padding:6px;font-size:13px}#uzay #say{font-size:14px;min-height:65px}#uzay .top{padding-bottom:5px}#uzay #bdo-site-brand img{height:68px;width:43px;flex-basis:43px}}
@media(max-height:500px) and (orientation:landscape){#uzay{width:99%;padding:0}#uzay .glass{display:grid;grid-template-columns:minmax(0,1fr) 225px;grid-template-rows:auto auto 1fr auto auto}#uzay .hud,#uzay .ribbon{grid-column:1/-1}#uzay .hud{padding:3px 7px}#uzay .hud .grow{display:flex;align-items:center;gap:9px}#uzay .scene{grid-row:3/6;grid-column:1}#uzay .scene canvas{width:min(100%,(100svh - 64px)*1.6);margin:auto}#uzay .bottom{display:grid;padding:4px}#uzay .ore{flex-direction:row;gap:2px}#uzay .ore button{display:block;font-size:12px;padding:4px;flex:1}#uzay .ore i{display:none}#uzay .ore button b{display:block;font-size:13px}#uzay #action{min-height:42px}#uzay .meters{display:none}#uzay .pilot{padding:0 4px}#uzay .pilot button{font-size:12px;padding:4px}#uzay #say{font-size:12px;padding:4px}}
#uzay .confirmed{font-weight:850;color:#92f8d4;font-size:18px;text-align:center}
#uzay .hint-text{color:#ffecbd;background:#102344;padding:10px;border-radius:12px}
#uzay .aim button{padding:4px 2px}
#uzay .pipe{max-width:min(330px,51vh);margin:8px auto}
#uzay .pipe button{min-height:40px}
#uzay .pipe button.wired{box-shadow:0 0 0 2px #44ddc5 inset}
#uzay .ore button[data-busy="1"]{opacity:1}
#uzay .ore button[data-busy="1"] b{color:#ffe194}
#uzay .slot button.gold:not(:disabled){background:#ffda74}
#uzay .tools button{touch-action:manipulation}
@media(max-height:690px){#uzay dialog p{margin:6px 0;font-size:14px}#uzay .pipe{max-width:min(250px,44vh)}#uzay .presentation{max-height:32dvh;object-fit:contain}#uzay .wide{margin-top:7px}#uzay dialog{padding:12px}}
</style></head><body>
<main id="uzay">
<div class="top"><a href="/">← Bin Dolu Oyun</a><div class="heading"><img class="ava" src="/oyunlar/uzay-kolonisi/omer-ali.jpg" alt="Astronot Ömer Ali’nin elindeki ilk filiz"><div><h1>Uzay Kolonisi</h1><p>Ömer Ali ile bir gezegene hayat ver!</p></div></div></div>
<section class="glass" aria-label="Koloni kontrol merkezi">
<div class="hud"><div class="grow"><span id="stage"></span><div id="project"></div></div>
<div class="tools"><button id="atlas">Bölümler</button><button id="science">Geliştir</button><button id="how" aria-label="Nasıl oynanır?">?</button><button id="rest" aria-label="Mola ver">Ⅱ</button></div></div>
<div class="ribbon" aria-hidden="true"><div id="route"></div></div><div class="scene"><canvas id="valley" width="1440" height="900" tabindex="0" aria-label="Vadi. Madene, buza veya kristale dokun. Klavyede 1, 2, 3 tuşlarıyla kaynak seç."></canvas><div class="pop" id="event" role="status"></div></div>
<div class="meters" id="meters"></div>
<div class="bottom"><div id="resources" class="ore"></div><button class="gold" id="action"></button></div>
<div class="pilot"><button id="dispatch">Sırayı doldur</button><button id="workbench">Atölye</button></div>
<div id="say" class="say" aria-live="polite"></div></section>
<div class="tips">Kaynağa dokun ya da 1, 2, 3 ile seç. Boşluk ile önerilen işi yap, E ile enerji topla.</div><div id="save"></div>
<dialog id="sheet" aria-labelledby="heading"><div class="row"><h2 id="heading"></h2><button id="exit" aria-label="Kapat">✕</button></div><div id="inside"></div></dialog>
</main><script>
(()=>{
'use strict';
// Bölüm sırası aynı zamanda haritaya eklenen tesislerin sırası.
// Her satırda maliyet (maden, buz, kristal), dört yaşam göstergesi, görev ve değişim var.
const plans=[
 ['Güneş panelleri',[2,0,2],[5,0,0,0],'aim','Panelleri güneşe çevirelim. Böylece aracımız şarj olacak.','Üs ışıklandı. Güneş panelleri keşif aracını şarj ediyor.'],
 ['Isı kulesi',[4,2,2],[35,0,0,0],'mix','Isıtıcıya güç verelim. Donmuş toprağın çözülmesi için ısı gerekiyor.','Kulenin çevresindeki buz çözülmeye başladı.'],
 ['Basınç pompası',[4,2,4],[42,32,0,0],'pipe','Pompanın borularını birleştirip atmosferi kalınlaştıralım.','İlk ince bulutlar göründü. Yardımcı robot artık kaynak taşıyor.'],
 ['Buz eritici',[4,6,2],[60,45,0,0],'mix','Buz örneklerini eritmek için ısıyı ayarla.','Depoya ilk su doldu. Biraz daha ısı ve basınçla yağmur yağabilir.'],
 ['Yağmur istasyonu',[4,6,4],[72,60,0,4],'aim','Su buharını toplayacak yansıtıcıları ayarla.','İlk yağmur yağdı. Dağların önündeki çukur göle dönüştü!'],
 ['Yosun havuzu',[6,6,4],[76,65,20,16],'pipe','Gölden havuza su getir. Yosunlar ışıkta oksijen üretecek.','Kıyıda yeşil yosunlar belirdi. Oksijen artmaya başladı.'],
 ['Tohum serası',[6,6,6],[80,70,34,30],'seed','Su ve ışık isteyen tohumlar için uygun yerleri bul.','İlk filizler büyüdü. Seradan dışarıya yeni tohumlar taşıyabiliriz.'],
 ['Rüzgâr türbini',[8,4,7],[87,82,42,36],'aim','Kanatları rüzgâra göre ayarla. Türbin ikinci bir enerji kaynağı olacak.','Türbin devrede. Aracının pili artık daha hızlı doluyor.'],
 ['Sulama ağı',[6,9,6],[90,88,54,55],'pipe','Gölden tarlalara su taşıyacak ikinci bir hat kur.','Çimenler vadiye yayıldı. Yeni fidanların kökleri suya ulaştı.'],
 ['Meyve bahçesi',[7,10,6],[95,90,68,73],'seed','Fidanları yerleştir. Yeni komşularımız için yiyecek yetiştirelim.','İlk meyveler dallarda. Çiçekler kelebekleri kendine çekiyor.'],
 ['Hava istasyonu',[10,6,9],[100,100,90,80],'mix','Seranın ve ormanın havasını ölç. Son ayarları birlikte yapalım.','Isı ve basınç hedefe ulaştı. Kalan oksijeni orman üretecek.'],
 ['Yaşam kubbeleri',[12,9,8],[100,100,100,95],'pipe','Yeni evlerin su hattını kur.','Gök artık mavi, orman büyüdü. Evlerimiz ve temiz suyumuz hazır.'],
 ['İniş istasyonu',[12,10,12],[100,100,100,100],'aim','Antenleri hizala ve yeni komşularımıza iniş sinyali gönder.','gezegeniniz diğer insanların da yaşamasına uygun hale getirildi.']
].map(([name,cost,life,type,goal,result])=>({name,cost,life,type,goal,result}));
const ores=['Maden','Buz','Kristal'],colors=['#ffb83e','#65ecff','#ee91ff'],fields=['Isı','Basınç','Oksijen','Canlılık'],tints=['#ff995e','#c49eff','#68e4ff','#79f3a6'];
const upgrades=[['Keşif aracı','Araç daha hızlı yol alır.'],['Taşıma haznesi','Her seferde 1 fazla kaynak getirir.'],['Güneş pili','Şarj süresini kısaltır.'],['Yardımcı robot','Robot her uçuşta 1 fazla kaynak taşır.']];
const KEY='bdo.uzay-kolonisi.v1';
const fresh=()=>({level:0,stock:[0,0,0],up:[0,0,0,0],charge:3,sound:false,task:null,delivery:0});
const validInt=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
const validList=(a,len,max)=>Array.isArray(a)&&a.length===len&&a.every(v=>validInt(v,max));
const total=a=>a.reduce((s,n)=>s+n,0);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const $=id=>document.getElementById(id);
let s=fresh(),canSave=true,resumeTrips=[];
try{
 const o=JSON.parse(localStorage.getItem(KEY)||'null');
 if(o&&validInt(o.level,13)&&validList(o.stock,3,100)&&validList(o.up,4,3)&&total(o.up)<=o.level&&Number.isFinite(o.charge)){
  s={...fresh(),level:o.level,stock:o.stock,up:o.up,charge:clamp(o.charge,0,3),sound:o.sound===true,delivery:validInt(o.delivery,9999)?o.delivery:0};
  if(Array.isArray(o.queue)&&validList(o.queue,o.queue.length,2)&&o.queue.length<=4)resumeTrips=o.queue;
  if(o.task&&o.task.stage===o.level&&validList(o.task.values,o.task.values?.length,50)&&o.task.values.length<=20)s.task=o.task;
 }
}catch{canSave=false}
const finished=()=>s.level===13,plan=()=>plans[Math.min(s.level,12)],stars=()=>Math.min(s.level,12)-total(s.up);
const stats=()=>s.level?plans[s.level-1].life:[0,0,0,0];
const deficit=i=>finished()?0:Math.max(0,plan().cost[i]-s.stock[i]);
const ready=()=>!finished()&&ores.every((_,i)=>!deficit(i));
const capacity=()=>2+s.up[1],speed=()=>260+s.up[0]*68;
const chargeTime=()=>s.level===0?3:(s.level>=8?2.55:3.65)-.48*s.up[2];
const save=()=>{
 if(canSave)try{localStorage.setItem(KEY,JSON.stringify({...s,queue:trip?[trip.i,...orders]:orders,charge:trip?Math.min(3,s.charge+1):s.charge}))}catch{canSave=false}
 $('save').textContent=canSave?'İlerleme bu tarayıcıya kaydedildi.':'Bu tarayıcıda kayıt yapılamıyor. Sayfayı açık tut.'
};
const field=$('valley'),ctx=field.getContext('2d'),modal=$('sheet'),inside=$('inside');
const lite=matchMedia('(prefers-reduced-motion: reduce)').matches;
const home={x:465,y:392},sites=[{x:125,y:442},{x:478,y:526},{x:827,y:443}];
let rover={...home,face:-1},trip=null,orders=resumeTrips,drone=null,dTime=0,clock=0,changed=true,screen='',lastToast=0,comets=[],burst=0,arrived=0,sound;
function notify(msg,secs=2){$('event').textContent=msg;lastToast=clock+secs}
function blip(pitch=600){
 if(!s.sound||window.familyMuted)return;
 try{
 sound??=new AudioContext();if(sound.state==='suspended')sound.resume();
 const o=sound.createOscillator(),g=sound.createGain(),t=sound.currentTime;
 o.type='sine';o.frequency.setValueAtTime(pitch,t);o.frequency.linearRampToValueAtTime(pitch*1.32,t+.1);
 g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.18);
 o.connect(g).connect(sound.destination);o.start();o.stop(t+.2)
 }catch{}
}
// Düğmeler, klavye ve sahne aynı sipariş sırasını kullanır.
const reserved=i=>orders.filter(n=>i===n).length*capacity()+(trip?.i===i?trip.load:0)+(drone?.i===i?drone.load:0);
const need=i=>Math.max(0,deficit(i)-reserved(i));
const next=()=>[0,1,2].filter(i=>need(i)).sort((a,b)=>need(b)-need(a))[0];
function send(i){
 if(finished()||modal.open||celebration)return;
 if(!need(i))return notify(deficit(i)?'Bu kaynak zaten yolda.':'Bu kaynak tamam!');
 if(orders.length>=3)return notify('Sırada üç sefer var.');
 orders.push(i);depart();changed=true;save();blip(420)
}
// Hızlı planlama tek dokunuşla, yalnızca eksik olan kaynaklar için sefer ekler.
function queueNext(){
 while(!finished()&&!modal.open&&!celebration&&orders.length<3&&next()!==undefined)send(next());
 changed=true
}
function depart(){
 if(trip||!orders.length||s.charge<1)return;
 let i=orders.shift();if(deficit(i)<=0)return depart();
 s.charge-=1;trip={i,load:capacity(),phase:0,wait:0};
 changed=true
}
function collect(i,n,by){
 const amount=Math.min(n,deficit(i));
 if(amount){s.stock[i]+=amount;s.delivery++;notify(by+' +'+amount+' '+ores[i].toLocaleLowerCase('tr-TR'),1);blip(740)}
 changed=true;save()
}
function advance(dt){
 clock+=dt;
 if(clock>lastToast&&$('event').textContent)$('event').textContent='';
 if(finished())return;
 if(ready())cell=null;
 if(!ready()&&!cell&&(trip||orders.length)&&clock>=nextCell){
  cell={x:[305,480,690,828][(s.level+s.delivery)%4]};changed=true
 }
 if(boost>0){boost=Math.max(0,boost-dt);dt*=1.65;if(!boost)changed=true}
 if(next()===undefined&&!ready())dt*=1.55;
 s.charge=Math.min(3,s.charge+dt/chargeTime());
 depart();
 if(trip){
  const p=trip.phase===2?home:sites[trip.i],x=p.x-rover.x,y=p.y-rover.y,d=Math.hypot(x,y),step=speed()*dt;
  if(Math.abs(x)>2)rover.face=Math.sign(x);
  if(trip.phase===1){trip.wait+=dt;if(trip.wait>.52)trip.phase=2}
  else if(d<=step){
   rover.x=p.x;rover.y=p.y;
   if(!trip.phase){trip.phase=1;blip(300)}
   else{const done=trip;trip=null;collect(done.i,done.load,'Araç');depart()}
  }else{rover.x+=step*x/d;rover.y+=step*y/d}
 }
 if(s.level>=3&&!ready()){
  if(drone){
   drone.t+=dt;
   if(drone.t>=3.4){collect(drone.i,drone.load,'Robot');drone=null;dTime=0}
  }else if((dTime+=dt)>5){
   const i=next();if(i!==undefined){drone={i,t:0,load:1+s.up[3]};changed=true}
  }
 }
}
function upgrade(i){
 if(!stars()||s.up[i]===3||i===3&&s.level<3)return;
 s.up[i]++;save();changed=true;blip();lab()
}
function commission(){
 if(!ready()||!solved()||celebration)return;
 s.stock=s.stock.map((v,i)=>v-plan().cost[i]);s.level++;s.task=null;
 trip=drone=null;orders=[];dTime=0;s.charge=3;rover={...home,face:-1};
 cell=null;boost=0;nextCell=clock+2;burst=clock;arrived=clock;changed=true;save();closeSheet();blip(910);
 notify(finished()?'İlk komşuların geliyor!':plans[s.level-1].name+' hazır!  +1 ★',2.1);
 celebration=finished()?4.3:2.15
}
let celebration=0;
// İsteğe bağlı enerji kapsülü, kaçırıldığında hiçbir malzeme eksilmez.
let cell=null,boost=0,nextCell=0;
function energy(){
 if(!cell||finished()||modal.open||celebration)return;
 s.charge=Math.min(3,s.charge+1);boost=4;cell=null;nextCell=clock+6;changed=true;
 notify('Enerji! Pil +1 · Turbo açık',1.5);blip(980)
}
function cellPos(){return {x:cell.x+(lite?0:Math.sin(clock*1.8)*27),y:122+(lite?0:12*Math.sin(clock*2.5))}}


// Dört atölye türü. Görevler süre tutmaz ve çocuk seçimlerini değiştirebilir.
function puzzleSpec(){
 const n=s.level,kind=plan().type;
 if(kind==='aim'){
  const target=n===0?[1,0,3]:n===4?[0,2,3,1]:n===7?[2,1,3,0]:[3,1,0,2,3];
  return {kind,target,start:target.map((v,i)=>(v+1+(i+n)%3)%4)}
 }
 if(kind==='mix'){
  const target=n===1?[4]:n===3?[5,3]:[3,5,4];
  return {kind,target,start:target.map((v,i)=>i%2?6:1)}
 }
 if(kind==='seed'){
  const target=n===6?[1,0,0,1,1,0]:[0,1,1,0,1,0,1,0,0];
  return {kind,target,start:target.map(()=>0)}
 }
 // Yol birinci sıranın solundan başlar, son sıranın ucundan çıkar.
 const w=n===2?2:n===5?3:4,h=n<8?2:3,route=[];
 for(let r=0;r<h;r++)for(let c=0;c<w;c++)route.push(r*w+(r%2?w-1-c:c));
 if(n===11)route.splice(0,12,0,4,8,9,5,1,2,6,10,11,7,3);
 const target=[];
 const side=d=>d===1?1:d===-1?3:d===w?2:0;
 route.forEach((cell,i)=>{
  const a=i===0?3:side(route[i-1]-cell),b=i===route.length-1?(h===2?3:1):side(route[i+1]-cell);
  target[cell]=(1<<a)|(1<<b)
 });
 return {kind,w,h,route,target,start:target.map((v,i)=>i%4===2?v:turnPipe(v))}
}
function turnPipe(mask){return (mask<<1&15)|(mask>>3)}
function equal(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i])}
// Su, karşılıklı uçları birleşen borulardan ilerler.
function flow(p,a){
 const path=[],line=[];let i=0,enter=3;
 while(i>=0&&i<a.length&&!line[i]&&(a[i]&(1<<enter))){
  line[i]=true;path.push(i);
  const exit=[0,1,2,3].find(k=>k!==enter&&(a[i]&(1<<k)));
  if(exit===undefined)break;
  const goal=p.route[p.route.length-1];
  if(i===goal&&exit===(goal%p.w?1:3)&&path.length===a.length)return {line,ok:true};
  if((exit===1&&i%p.w===p.w-1)||(exit===3&&i%p.w===0))break;
  i+=[-p.w,1,p.w,-1][exit];enter=(exit+2)%4
 }
 return {line,ok:false}
}
function solved(){
 if(!s.task||s.task.stage!==s.level)return false;
 const p=puzzleSpec();return p.kind==='pipe'?flow(p,s.task.values).ok:equal(s.task.values,p.target)
}
function syncParts(){
 const info=$('flight-progress');if(!info)return;
 const pending=next()!==undefined&&orders.length<3;
 info.textContent=ready()?'Tüm malzemeler geldi ✓':ores.map((name,i)=>deficit(i)?name+' '+s.stock[i]+'/'+plan().cost[i]:'').filter(Boolean).join(' · ');
 const btn=$('build');
 if(btn){
  btn.disabled=!ready()&&!pending;
  btn.textContent=ready()?plan().name+' · Kur ✓':pending?'Kaynak toplamaya dön →':'Son malzemeler yolda…';
  btn.onclick=ready()?commission:closeSheet
 }
}
function resetTask(){
 const spec=puzzleSpec();s.task={stage:s.level,values:spec.start};save()
}
function startTask(){
 if(finished()||celebration)return;
 const p=puzzleSpec(),a=s.task?.values;
 if(!a||a.length!==p.start.length||a.some((v,i)=>p.kind==='pipe'?![p.start[i],turnPipe(p.start[i]),turnPipe(turnPipe(p.start[i])),turnPipe(turnPipe(turnPipe(p.start[i])))].includes(v):v>(p.kind==='seed'?1:p.kind==='aim'?3:6)))resetTask();
 show('puzzle',plan().name,'');renderTask()
}
function renderTask(focusIndex){
 const p=puzzleSpec(),a=s.task.values,n=s.level,done=solved(),kind=p.kind;
 const intro=kind==='pipe'?'Borulara dokunarak döndür. Mavi hattı başlangıçtan sona kadar tüm karelerden geçir.':
 kind==='aim'?'Her oku, üstündeki sarı okla aynı yöne gelene kadar çevir.':
 kind==='mix'?'Artı ve eksiyle her çubuğu gösterilen hedefe getir.':
 'Sadece hem güneş hem su bulunan yerlere '+(n===6?'tohum ek.':'fidan dik.')+' Tekrar dokunarak geri alabilirsin.';
 inside.innerHTML='<div class="banner">Bölüm '+(n+1)+' / 13</div><p>'+plan().goal+'</p><p class="hint-text">'+intro+'</p>';
 const box=document.createElement('div');box.className='puzzle';inside.append(box);
 function update(i,v,focus){a[i]=v;blip(350+45*i);save();renderTask(focus)}
 const mark=['↑','→','↓','←'],directions=['yukarı','sağa','aşağı','sola'];
 let line=[];
 if(kind==='mix'||kind==='aim')box.classList.add(kind);
 if(kind==='pipe'){
  box.className='pipe';box.style.gridTemplateColumns='repeat('+p.w+',1fr)';
  box.insertAdjacentHTML('beforebegin','<b class="state">Başla → Sol üst köşe</b>');
  const end=p.route[p.route.length-1];
  box.insertAdjacentHTML('afterend','<b class="state">Bitiş '+(end===p.w-1?'→ Sağ üst':end%p.w?'→ Sağ alt':'← Sol alt')+' köşe</b>');
  line=flow(p,a).line;
 }
 if(kind==='seed'){box.style.display='grid';box.style.gridTemplateColumns='repeat(3,1fr)'}
 a.forEach((v,i)=>{
  const correct=v===p.target[i],label='Parça '+(i+1);
  if(kind==='aim'){
   const d=document.createElement('div');d.className='space';box.append(d);
   d.innerHTML='<strong style="font-size:30px;line-height:1.1">'+mark[p.target[i]]+'</strong>';
   const b=button('',()=>update(i,(v+1)%4,i),correct?'done':'',d);
   b.innerHTML='<svg viewBox="0 0 58 58" aria-hidden="true" width="100%" style="max-width:62px;display:block;margin:auto"><circle cx="29" cy="29" r="27" stroke="'+(correct?'#77f9c4':'#8aaae4')+'" fill="#0b2043" stroke-width="2"/><g transform="rotate('+v*90+' 29 29)"><path d="M29 6 44 42 29 36 14 42Z" fill="'+(correct?'#69ffd2':'#daeaff')+'"/><path d="M29 8V36L14 42Z" fill="'+(correct?'#2fbd9a':'#71b3ff')+'"/></g><circle cx="29" cy="29" r="3" fill="#122749"/></svg>';
   b.setAttribute('aria-label',label+' '+directions[v]+'. Hedef '+directions[p.target[i]])
  }else if(kind==='mix'){
   const d=document.createElement('div');d.className='space';box.append(d);
   const unit=n===10?['Isı','Basınç','Oksijen'][i]:['Isı','Su'][i];
   d.innerHTML='<small>'+unit+' · Hedef '+p.target[i]+'</small><strong style="color:'+(correct?'#72f8cf':'#ffdd88')+'">'+v+(correct?' ✓':'')+'</strong><div class="meter"><i style="width:'+v/6*100+'%"></i></div><div style="height:6px"></div>';
   for(let j=0;j<2;j++){
    const b=button(j?'＋':'−',()=>update(i,clamp(v+2*j-1,0,6),2*i+j),'',d);
    b.style.width='46%';b.style.minWidth='30px';b.style.padding='4px';b.setAttribute('aria-label',unit+(j?' artır':' azalt'))
   }
  }else if(kind==='seed'){
   const clues=p.target[i]?(i%2?'💧☀️':'☀️💧'):(i%2?'☀️':'💧');
   const b=button('',()=>update(i,1-v,i),v?'done':'',box);
   b.innerHTML='<span style="font-size:17px">'+clues+'</span><br>'+(v?(n===6?'🌱':'🌳'):'＋');
   b.setAttribute('aria-pressed',String(!!v));b.setAttribute('aria-label',label+' '+(p.target[i]?'güneş ve su':i%2?'güneş':'su'))
  }else{
   const b=button('',()=>update(i,turnPipe(v),i),line[i]?'wired':'',box);
   const dirs=[[32,0],[64,32],[32,64],[0,32]],active=dirs.filter((_,j)=>v&(1<<j));
   const path=active.map(([x,y])=>'M32 32L'+x+' '+y).join('');
   b.innerHTML='<svg aria-hidden="true" viewBox="0 0 64 64"><path d="'+path+'" stroke="#081a34" stroke-width="23" stroke-linecap="round"/><path d="'+path+'" stroke="'+(line[i]?'#60ffe4':'#bde3ff')+'" stroke-width="14" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="white"/></svg>';
   b.setAttribute('aria-label',label+' '+directions.filter((_,j)=>v&(1<<j)).join(' ve ')+(line[i]?' bağlı':''))
  }
 });
 const status=document.createElement('div');status.id='flight-progress';status.setAttribute('role','status');inside.append(status);
 if(done){
  const congrats=document.createElement('div');congrats.className='confirmed';congrats.textContent=['aim','mix','pipe','seed'].map((key,i)=>kind===key?['Yönler doğru!','Ayarlar tamam!','Hat bağlandı!','Dikim tamam!'][i]:'').join('');status.before(congrats);
  button(plan().name+' · Kur ✓',commission,'wide mint').id='build';
  syncParts();$('build').focus()
 }else{
  button('Bir adım yardım et',()=>{const i=(p.route||a.map((_,i)=>i)).find(j=>a[j]!==p.target[j]);update(i,p.target[i])},'wide gold').id='hint';
  button('Baştan dene',()=>{resetTask();renderTask()},'wide');
  syncParts();
  if(focusIndex!==undefined)box.querySelectorAll('button')[focusIndex]?.focus({preventScroll:true})
 }
}

function show(id,title,content){
 screen=id;$('heading').textContent=title;inside.innerHTML=content;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function closeSheet(){modal.close();screen='';changed=true;field.focus({preventScroll:true})}
function button(label,fn,cls='',parent=inside,disabled=false){
 const b=document.createElement('button');b.textContent=label;b.className=cls;b.disabled=disabled;b.onclick=fn;parent.append(b);return b
}
function help(){
 show('help','Yeni bir dünya','<p>Vadiye hoş geldin! Bir kaynağı seç. Aracın oraya gidip yükü üsse getirsin. Diğer seferleri kendin seçebilir ya da “Sırayı doldur” ile birlikte planlayabilirsin. Araç yoldayken Atölye’yi açıp bulmacaya başlayabilirsin.</p><p>Gökyüzünde şimşekli bir kapsül görünce üzerine dokun ya da E tuşuna bas. Aracın hızlanır ve bir pil dolar. Üç pilin var. Her seferde bir pil kullanılır. Boş piller kendiliğinden dolar. Üçüncü bölümden sonra yardımcı robot da malzeme taşır.</p><p>Malzemeler geldiyse ve bulmaca hazırsa tesisi kur. Takılırsan “Bir adım yardım et” düğmesini kullan.</p><p>Her yeni tesiste vadi değişir. Kazandığın yıldızları Geliştir menüsünden harca. Süre sınırı yok.</p><p>1 maden, 2 buz, 3 kristal. Boşluk ile önerilen işi yap, P ile mola ver. Menülerde Tab ve Enter kullanabilirsin.</p>');
 button('Vadiye dön',closeSheet,'wide mint')
}
function lab(){
 show('lab','Geliştir · '+stars()+' ★','<p>Her geliştirme 1 yıldız. Yeni bir tesis kurdukça yıldız kazanırsın.</p>');
 upgrades.forEach(([label,desc],i)=>{
  const max=s.up[i]===3,locked=i===3&&s.level<3;
  const row=document.createElement('div');row.className='slot';row.innerHTML='<div><b>'+label+' · '+s.up[i]+'/3</b><small>'+(locked?'3. bölüm bitince açılır.':desc)+'</small></div>';inside.append(row);
  const b=button(max?'Tamam':locked?'Kilitli':'1 ★ kullan',()=>upgrade(i),'gold',row,locked||max||!stars());b.setAttribute('aria-label',label+' geliştir')
 });
 button('Vadiye dön',closeSheet,'wide mint')
}
// Fotoğraf albümü geçmiş aşamaları çizer, kaydedilmiş ilerlemeyi değiştirmez.
function picture(n){
 const shot=document.createElement('canvas');shot.width=1440;shot.height=900;shot.className='presentation';
 shot.setAttribute('role','img');shot.setAttribute('aria-label',n?n+' tesisli vadi':'İlk keşif günü');
 inside.prepend(shot);draw(n,shot.getContext('2d'))
}
function album(n){
 show('album',n?n+'. '+plans[n-1].name:'İlk keşif','<p>'+(n?plans[n-1].result:'Kızıl toprak, buz ve kristaller. Bir gün burada ağaçlar yetişecek.')+'</p><div id="album"></div>');
 picture(n);button('← Önceki',()=>album(n-1),'',$('album'),!n);button('Sonraki →',()=>album(n+1),'',$('album'),n===s.level);
 button('Günlüğe dön',atlas,'wide mint')
}
function atlas(){
 show('atlas','Koloni günlüğü','<p>'+s.level+' tesis kuruldu · '+s.delivery+' teslimat</p><p>Vadinin eski hâlini görmek için tamamladığın bir bölümü seç. Evrenimiz hayal ürünü. Yüzdeler oyun hedeflerini gösterir.</p>');
 button('İlk keşif gününe bak',()=>album(0),'wide gold');
 plans.forEach((p,i)=>{
  const row=button('',()=>album(i+1),'tab',inside,i>=s.level);row.innerHTML='<span>'+(i+1)+'. '+p.name+'</span><b>'+(i<s.level?'Gör →':i===s.level?'Sırada':'Kilitli')+'</b>'
 });
 button('Vadiye dön',closeSheet,'wide mint')
}
function pause(){
 show('pause','Mola zamanı','<p>Sen dönene kadar keşif aracı ve robot bekler.</p>');
 button('Devam et',closeSheet,'wide mint');
 button(window.familyMuted?'Aile ayarından sessiz':s.sound?'Sesi kapat':'Sesi aç',()=>{s.sound=!s.sound;blip();save();pause()},'wide',inside,!!window.familyMuted);
 button('Nasıl oynanır?',help,'wide');button('Yeni koloni kur',resetConfirm,'wide')
}
function resetConfirm(){
 show('reset','Başa dönelim mi?','<p>Bu tarayıcıdaki Uzay Kolonisi kaydın silinir ve ilk bölüme dönersin.</p>');
 button('Kaydımı koru',closeSheet,'wide mint');
 button('Sıfırla ve yeniden başla',()=>{s=fresh();cell=null;nextCell=boost=0;orders=[];trip=drone=null;rover={...home,face:-1};dTime=burst=arrived=celebration=0;closeSheet();save();notify('İlk sefer için maden seç.')},'wide')
}
function result(){
 const p=plans[s.level-1];if(!p)return;
 if(finished()){
  show('final','13 / 13 · Koloni hazır!','<p id="win">'+p.result+'</p><p>Ömer Ali ile 13 tesis kurdun. Yeni komşularını karşılamak için vadiye dönebilirsin.</p>');
  picture(13);button('Gezegenimi gör',closeSheet,'wide mint');button('Yeniden oyna',resetConfirm,'wide');return
 }
 show('result',s.level+'. bölüm tamam!','<p>'+p.result+'</p><div class="slot"><div><b>Yeni hedef · '+plan().name+'</b><small>'+plan().goal+'</small></div></div>');
 picture(s.level);button('Sonraki bölüme geç',closeSheet,'wide mint');
 if(stars())button('Geliştir · '+stars()+' ★',lab,'wide gold')
}
function primary(){
 if(celebration)return;
 if(finished())return result();
 if(ready())return startTask();
 const i=next();if(i!==undefined)send(i);else notify('Seferler bitince atölye açılacak.')
}
const buttons=ores.map((name,i)=>{
 const b=button('',()=>send(i),'',$('resources'));b.innerHTML='<i style="--c:'+colors[i]+'"></i>'+name+' <b></b>';return b
});
$('meters').innerHTML=fields.map((name,i)=>'<div><span>'+name+' <b></b></span><i><em style="--c:'+tints[i]+'"></em></i></div>').join('');
function ui(){
 const n=next(),go=ready(),end=finished();
 $('stage').textContent='Bölüm '+Math.min(13,s.level+1)+' / 13';
 $('project').textContent=end?'Koloni hazır':plan().name;
 $('science').textContent='Geliştir '+stars()+'★';
 [...$('meters').children].forEach((d,i)=>{const value=stats()[i];d.querySelector('b').textContent='%'+value;d.querySelector('em').style.width=value+'%'});
 buttons.forEach((b,i)=>{
  const count=end||!plan().cost[i]?'✓':s.stock[i]+'/'+plan().cost[i];
  b.querySelector('b').textContent=count;b.dataset.full=deficit(i)?'0':'1';b.dataset.busy=reserved(i)?'1':'0';
  b.setAttribute('aria-label',ores[i]+' '+count);b.disabled=end||!need(i)||!!celebration||orders.length>=3
 });
 $('route').style.width=(100*s.level/13)+'%';
 $('dispatch').parentElement.hidden=end||go||!!celebration;
 $('dispatch').disabled=orders.length>=3||n===undefined;
 $('dispatch').textContent=orders.length?'Sırada '+orders.length+' / 3':'Sırayı doldur';
 if(!$('dispatch').disabled&&orders.length)$('dispatch').textContent='Sırayı doldur · '+orders.length;
 $('workbench').textContent=solved()?'Bulmaca hazır ✓':'Atölyeyi aç';
 const b=$('action');b.disabled=!!celebration||(!end&&!go&&(n===undefined||orders.length>=3));
 b.className=go||end?'mint':'gold';
 b.textContent=celebration?'Tesis kuruluyor…':end?'Sonucu gör':go?(solved()?'Kuruluma geç →':'Atölyeyi aç →'):orders.length>=3?'Sefer sırası dolu':n===undefined?'Araçları bekle…':ores[n]+' topla →';
 $('say').textContent=end?plans[12].result:go?(solved()?'Malzemeler tamam. Tesisi kurabilirsin!':plan().goal):trip||orders.length?
  (trip?'Araç '+ores[trip.i].toLocaleLowerCase('tr-TR')+' topluyor.':'Piller dolunca araç yola çıkacak.')+(orders.length?' Sırada '+orders.map(i=>ores[i]).join(' › '):' Bir sonraki kaynağı seçebilirsin.'):
  drone?'Robot '+ores[drone.i].toLocaleLowerCase('tr-TR')+' getiriyor.':s.level===0?'Sarı madene ve mor kristale dokun. Araç yükünü üsse getirsin.':plan().goal;
 if(cell&&!go&&!end&&!celebration)$('say').textContent='Gökyüzündeki ⚡ kapsülüne dokun. Araç hızlansın!';
 if(celebration){if(end)b.textContent='İnişe hazır…';$('project').textContent=plans[s.level-1].name;$('stage').textContent='Bölüm '+s.level+' / 13';$('say').textContent=end?'Yeni komşuların geliyor…':plans[s.level-1].result}
 for(const k of ['atlas','how','rest','science'])$(k).disabled=!!celebration;
 changed=false
}
$('how').onclick=help;$('rest').onclick=pause;$('science').onclick=lab;$('atlas').onclick=atlas;$('exit').onclick=closeSheet;
$('dispatch').onclick=queueNext;
$('workbench').onclick=startTask;
$('action').onclick=()=>{field.focus({preventScroll:true});primary()};
modal.addEventListener('close',()=>{screen='';changed=true});
let press;
field.addEventListener('pointerdown',e=>{if(e.isPrimary)press=[e.clientX,e.clientY]});
field.addEventListener('pointerup',e=>{
 if(!press||Math.hypot(e.clientX-press[0],e.clientY-press[1])>19)return;press=null;
 if(!e.isPrimary||e.button!==0||modal.open||celebration)return;
 field.focus({preventScroll:true});
 const r=field.getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*600/r.height;
 if(cell){
  const q=cellPos();if(Math.hypot(x-q.x,y-q.y)<73)return energy()
 }
 const i=sites.findIndex(p=>Math.abs(x-p.x)<125&&Math.abs(y-p.y+18)<113);
 if(finished()||ready())primary();else if(i>=0)send(i);else notify('Parlayan kayalardan birini seç.')
});
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||modal.open||celebration||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 const i=['1','2','3'].indexOf(e.key);
 if(i!==-1){e.preventDefault();send(i)}
 else if(e.code==='KeyP')pause();
 else if(e.code==='KeyE')energy();
 else if(e.code==='Space'&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A'){e.preventDefault();primary()}
});
addEventListener('pagehide',save);
addEventListener('pageshow',e=>{if(e.persisted)changed=true});

// Çizim birimleri 960 × 600. Hareket eden öğeler Canvas üzerinde ayrı ayrı çizilir.
const art=['vadi','gol','orman'].map(n=>{const img=new Image();img.src='/oyunlar/uzay-kolonisi/'+n+'.jpg';return img});
let C=ctx;const ink='#1b3154',sun='#ffa334',sea='#1ccac6',ice='#defaff',tau=Math.PI*2;
function paint(fill,border,w=2.5){
 if(fill){C.fillStyle=fill;C.fill()}if(border){C.strokeStyle=border;C.lineWidth=w;C.stroke()}
}
function grad(x,y,a,b,...colors){
 let g=C.createLinearGradient(x,y,a,b);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
}
function rect(x,y,w,h,r,fill,border,l){C.beginPath();C.roundRect(x,y,w,h,r);paint(fill,border,l)}
function oval(x,y,a,b,c,border,l){C.beginPath();C.ellipse(x,y,a,b,0,0,tau);paint(c,border,l)}
function circle(x,y,r,c,b,l){oval(x,y,r,r,c,b,l)}
function line(x,y,a,b,color,w=3){C.beginPath();C.moveTo(x,y);C.lineTo(a,b);paint(null,color,w)}
function poly(pts,c,b,w){C.beginPath();C.moveTo(...pts[0]);pts.slice(1).forEach(p=>C.lineTo(...p));C.closePath();paint(c,b,w)}
function local(x,y,k,fn){C.save();C.translate(x,y);C.scale(k,k);fn();C.restore()}
function txt(s,x,y,size,c='#fff',align='center'){C.fillStyle=c;C.textAlign=align;C.font='800 '+size+'px system-ui,sans-serif';C.fillText(s,x,y)}
function sparkle(x,y,r,color){
 poly([[x,y-r],[x+r*.2,y-r*.2],[x+r*.75,y],[x+r*.2,y+r*.2],[x,y+r],[x-r*.2,y+r*.2],[x-r*.75,y],[x-r*.2,y-r*.2]],color)
}
const alloy=()=>grad(-54,0,54,0,'#7b9cba','#ecfbff','#fffefa','#b7ccdc','#6d87a9');
const glass=()=>grad(0,-112,0,-30,'#f6ffff','#72e2ff','#1486af','#195584');
function pad(w=66){
 oval(6,2,w+7,12,'#47224644');
 rect(-w,-15,w*2,18,9,'#566b8d',ink,3);
 rect(-w+3,-16,2*w-6,10,4,alloy(),ink,2);
 for(let i=-w+18;i<w-9;i+=26)rect(i,-9,9,4,2,'#74fff1')
}
// Altı özgün parça tek saydam dokuda. Dosya açılmazsa vektör çizimleri devreye girer.
const sprites=new Image();sprites.src='/oyunlar/uzay-kolonisi/tesis.webp';
const parts=[[20,8,309,295],[363,76,269,211],[670,35,298,260],[57,339,223,291],[333,396,301,219],[686,362,266,259]];
function miniature(i,width,x=0,y=0){
 if(!sprites.naturalWidth)return false;
 const [sx,sy,sw,sh]=parts[i],h=width*sh/sw;
 if(i!==5)oval(x+2,y-4,.49*width,.081*width,'#1c2d4845');
 C.drawImage(sprites,sx,sy,sw,sh,x-width/2,y-h,width,h);return true
}
function dome(farm=false){
 if(miniature(farm?2:0,163))return;
 pad(79);
 for(let i of [-1,1]){rect(i*69-11,-59,23,44,7,'#bbcbe1',ink);rect(i*69-11,-46,23,10,3,farm?sea:sun,ink)}
 rect(-63,-67,126,53,12,alloy(),ink,3);
 C.beginPath();C.arc(0,-62,58,Math.PI,tau);C.closePath();paint(glass(),ink,4);
 if(farm)for(let i=-2;i<3;i++)tree(i*16,-65,.42+Math.cos(i)*.13,false);
 C.beginPath();C.ellipse(0,-62,30,57,0,Math.PI,tau);paint(null,'#ffffffa8',3);
 line(-49,-86,49,-86,'#d7ffffa8',3);
 oval(-23,-100,10,5,'#ffffffcf');
 rect(-69,-68,138,13,6,alloy(),ink,3);rect(-63,-52,126,9,2,farm?sea:sun);
 for(let x of [-45,45]){circle(x,-36,11,ink);circle(x,-36,7,'#54e1ee');circle(x-2,-39,3,'white')}
 rect(-21,-50,42,37,9,ink);rect(-15,-44,30,31,4,'#284568');rect(-11,-39,22,6,2,'#ffdf7a');
 line(0,-32,0,-15,ink,3);poly([[-16,-15],[16,-15],[30,1],[-30,1]],'#839db6',ink);
 for(let i=0;i<3;i++)line(-17-i*3,-11+i*4,17+i*3,-11+i*4,'#d8ebf7',2);
 if(!farm){line(0,-120,0,-144,ink,4);circle(0,-144,6,'#ff9542',ink);circle(-1,-145,2,'white')}
}
function panels(){
 if(miniature(4,167))return;
 for(let i=0;i<2;i++)local(-42+86*i,0,1,()=>{
  pad(30);rect(-7,-54,14,40,4,alloy(),ink);C.transform(1,0,-.25,1,0,0);
  rect(-53,-85,80,54,4,'#fcf3d9',ink,3);
  for(let j=0;j<4;j++)for(let h=0;h<3;h++)rect(-48+18*j,-80+15*h,16,13,1,grad(0,-80,0,-33,'#55bbf8','#3951be','#273279'));
  poly([[-45,-82],[-19,-82],[-36,-35],[-51,-35]],'#ffffff49')
 })
}
function tower(type,t){
 const tint=type===1?'#ff8644':type===2?'#c58afa':'#64edee';
 pad(43);
 rect(-30,-93,60,80,10,alloy(),ink,3);
 rect(-22,-78,44,50,10,ink);
 for(let i=0;i<5;i++)rect(-17,-72+9*i,34,6,2,(t*2+i)%5>1?tint:'#456186');
 rect(-34,-98,68,17,6,tint,ink);
 for(let i=-1;i<=1;i++)rect(-9+i*19,-113,17,18,4,alloy(),ink,2);
 if(!lite)for(let i=0;i<6;i++){
  const n=(t*.5+i*.17)%1;
  circle(11*Math.sin(i*4+n*5),-115-n*56,3+8*n,'rgba(226,252,255,'+((1-n)*.78)+')')
 }
}
function turbine(t){
 pad(31);poly([[-5,-127],[6,-127],[13,-14],[-14,-14]],alloy(),ink,3);
 local(0,-125,1,()=>{C.rotate(t*1.5);
 for(let i=0;i<3;i++){C.rotate(tau/3);poly([[-5,0],[-11,-25],[3,-74],[7,-73],[8,-20],[5,0]],'#fcffff',ink,2.2);poly([[0,-62],[3,-73],[7,-72],[7,-61]],sun)}
 circle(0,0,12,'#e4f8ff',ink);circle(0,0,6,sun)})
}
function tank(){
 pad(45);
 rect(-35,-80,70,67,18,alloy(),ink,3);rect(-26,-74,52,55,12,'#153a63',ink);
 rect(-22,-58,44,35,8,'#46d3ef');line(-18,-56,16,-56,'white',3);
 for(let i=0;i<5;i++)line(14,-64+i*8,20,-64+i*8,'#d8faff',2);
 rect(-21,-89,42,10,4,sea,ink);circle(-11,-39,4,'#c8f9ff');circle(-6,-48,2,'white')
}
function dish(t){
 pad(37);rect(-7,-73,14,65,6,alloy(),ink);
 local(0,-83,1,()=>{
 C.rotate(-.58+Math.sin(t*.7)*.12);C.beginPath();C.arc(0,0,43,0,Math.PI);C.closePath();paint(alloy(),ink,3);
 oval(0,0,43,10,'#83c5dc',ink);line(0,1,0,-28,ink,6);circle(0,-25,7,sun,ink);
 for(let i=0;i<2;i++){C.beginPath();C.arc(0,-25,17+i*10+(t%1)*6,-2.28,-.9);paint(null,'#ebffff',3)}
 })
}
function tree(x,y,k,fruit){
 local(x,y,k,()=>{
  oval(4,0,26,6,'#18472f54');line(0,0,0,-45,'#744533',8);
  for(let [x,y,r] of [[4,-42,25],[-14,-39,17],[14,-48,19],[-4,-58,21]]){
   circle(x,y,r,grad(x,y-r,x+8,y+r,'#d9f34a','#52bc4e','#1b724c'),'#205b43',1)
  }
  if(fruit)for(let j=0;j<5;j++)circle(-17+j*8,-46+12*Math.cos(j*4),5,'#ff7750','#b74929',1.2)
 })
}
function bed(t){
 pad(55);rect(-46,-28,92,18,5,'#e19052',ink);oval(0,-29,46,12,'#75564a',ink);
 for(let i=0;i<4;i++)tree(-31+i*20,-24,.35,false);
 line(0,-30,0,-65,ink,4);
 for(let m of [-1,1])for(let n=0;n<6;n++){const v=(t*.9+n/6)%1;circle(m*v*52,-65-12*Math.sin(v*3.14)+37*v*v,3,'#a8faff','#248eb0',1)}
}
function rocket(){
 if(miniature(3,115))return;
 oval(0,1,57,9,'#20143855');
 for(let d of [-1,1])poly([[d*16,-72],[d*46,-37],[d*46,0],[d*17,-24]],'#ff7743',ink,3);
 rect(-18,-32,36,28,5,ink);rect(-26,-116,52,96,23,alloy(),ink,3);
 poly([[-23,-104],[0,-150],[23,-104]],sun,ink,3);
 circle(0,-79,16,ink);circle(0,-79,12,'#1a9acc');circle(-4,-82,5,'#a3f8ff');rect(-26,-50,52,9,3,sea,ink,2)
}
function suit(x,y,k,flag,t){
 local(x,y,k,()=>{
  oval(1,1,27,6,'#41304044');
  for(const d of [-1,1]){rect(d*9-6,-22,13,22,5,ice,ink);rect(d*9-7,-7,15,8,3,ink)}
  rect(-18,-45,36,30,10,'#fcf6dd',ink,3);rect(-11,-37,22,13,4,flag,ink);
  for(const d of [-1,1]){line(d*17,-36,d*26,d<0?-21:-39+8*Math.sin(t*4),ink,13);line(d*17,-36,d*26,d<0?-21:-39+8*Math.sin(t*4),ice,8)}
  circle(0,-58,25,'#f5f6e7',ink,3);
  rect(-21,-71,42,30,14,grad(0,-72,0,-41,'#67cde9','#10305b','#24305c'),ink,3);
  oval(-9,-65,6,3,'#d8fcff');for(let d of [-1,1])oval(d*7,-55,2.5,4,'#96ffed');
  rect(-13,-38,26,5,2,flag)
 })
}
function car(t){
 local(rover.x,rover.y,1,()=>{
  C.scale(rover.face,1);oval(2,0,65,13,'#3d254856');
  if(trip&&!lite&&trip.phase!==1)for(let i=0;i<4;i++){const p=(t*2+i/4)%1;circle(-42-37*p,-4-14*p,10*p,'#fff1ce80')}
  if(miniature(1,118,0,trip&&trip.phase!==1?1.6*Math.sin(t*19):0)){
   if(trip?.phase===2)for(let i=-1;i<=1;i++)poly([[-37+i*12,-60],[-30+i*12,-74+4*Math.abs(i)],[-23+i*12,-60]],colors[trip.i],ink,2);
   if(trip?.phase===1)for(let i=0;i<6;i++){const v=(i/6+t*2)%1;circle(46-77*v,-23-53*Math.sin(v*2.15),5,colors[trip.i],ink,1)}
   if(trip&&trip.phase!==1)for(const wx of [-36,0,35])local(wx,-18,1,()=>{C.rotate(t*14);line(-6,0,6,0,'#ffd887',2)});
   return
  }
  rect(-42,-42,82,31,8,alloy(),ink,3);rect(-49,-58,42,38,9,sun,ink,3);
  if(trip?.phase===2){for(let i=-1;i<2;i++)circle(-28+i*10,-59+6*Math.abs(i),9,colors[trip.i],ink,2)}
  else for(let i=0;i<3;i++)line(-40,-47+i*7,-17,-47+i*7,'#834b39',3);
  suit(17,-28,.68,sea,t);
  rect(-52,-35,107,23,10,'#ffe3a0',ink,3);rect(39,-31,14,10,5,'#e6fffa',ink,2);
  for(let x of [-34,0,34])local(x,-12,1,()=>{
   if(trip&&trip.phase!==1)C.rotate(t*8);
   circle(0,0,15,'#263455','#151e39',3);circle(0,0,9,'#9eb9cc',ink,2);line(-5,0,5,0,ink,4);line(0,-5,0,5,ink,4);circle(0,0,3,sun)
  });
  if(trip?.phase===1)line(45,-25,70,-41,'#b7fffb',6)
 })
}
function bot(t){
 const p=drone?sites[drone.i]:null,phase=drone?Math.sin(Math.PI*drone.t/3.4):0;
 const x=620+(p?p.x-620:0)*phase,y=302+(p?p.y-302:0)*phase;
 oval(x,y,29,6,'#24313c40');
 local(x,y-95+6*Math.sin(t*4)-25*Math.sin(phase*Math.PI),.83,()=>{
  if(miniature(5,101,0,54)){
   if(drone?.t>1.6)circle(0,55,11,colors[drone.i],ink,2);return
  }
  for(const d of [-1,1]){line(d*15,-6,d*39,-19,ink,6);oval(d*39,-22,15+6*Math.cos(t*55),4,'#7cf4ee',ink)}
  rect(-28,-24,56,43,16,'#fdfbdf',ink,4);rect(-22,-16,44,24,9,ink);for(let d of [-1,1])oval(d*8,-5,3,5,'#91fff1');
  rect(-13,15,26,9,3,sun,ink);if(drone?.t>1.6)rect(-10,23,20,17,4,colors[drone.i],ink)
 })
}

function deposit(i,t){
 const p=sites[i],active=need(i)>0,busy=reserved(i)>0,tint=colors[i];
 local(p.x,p.y,1,()=>{
  oval(0,0,78,23,'#46254248');oval(0,-6,74,22,null,active?'#fff2b9':busy?'#83fff1':'#23294244',active?3.5:2);
  if(active&&!lite){const r=(t*.76+i*.3)%1;C.globalAlpha=1-r;oval(0,-6,74+20*r,22+9*r,null,'#fff9d7',4);C.globalAlpha=1}
  for(const [x,w,h] of [[-32,22,54],[27,26,66],[-4,27,90],[-23,16,39],[22,18,33]]){
   const tip=x+x*.24;
   poly([[x-w,-8],[x-w,-h*.68],[tip,-h],[x+w,-h*.69],[x+w,-14],[x+1,1]],tint,ink,3);
   poly([[x,0],[x+w,-15],[x+w,-h*.68],[x,-h*.57]],['#d4662e','#3285dd','#9543d4'][i]);
   poly([[x-w+1,-h*.67],[tip,-h+2],[x+w-1,-h*.68],[x,-h*.57]],'#ffffff8f');
   line(x-w+4,-h*.58,x-w+4,-h*.28,'#ffffffbd',3)
  }
  if(active){sparkle(-30,-79,10+4*Math.sin(t*3),'#fff');sparkle(29,-65,6,'#fff')}
  const width=142;
  rect(-width/2,11,width,43,19,active?'#172644':busy?'#674a78':'#19584e',active?tint:'#b9f5db',3);
  txt(ores[i]+(!deficit(i)?' ✓':busy?' •':''),0,40,24)
 })
}
function draw(n=s.level,snapshot=null){
 C=snapshot||ctx;
 C.setTransform(1.5,0,0,1.5,0,0);C.lineJoin=C.lineCap='round';
 const t=lite||snapshot?0:clock,scene=n>=9?2:n>=5?1:0;
 const img=art[scene]?.naturalWidth?art[scene]:art[0];
 if(img.naturalWidth){
  const earlier=art[scene-1],blend=lite||snapshot||!celebration?1:clamp((clock-burst)/1.6,0,1);
  if(blend<1&&(n===5||n===9)&&earlier?.naturalWidth){C.drawImage(earlier,0,0,960,600);C.globalAlpha=blend}
  C.drawImage(img,0,0,960,600);C.globalAlpha=1
 }else{C.fillStyle='#db9372';C.fillRect(0,0,960,600)}
 if(n<5){
  for(let i=0;i<25;i++)sparkle((i*83)%956,(i*37)%164,2.8+1.7*Math.sin(t*2+i*41),'#fdf3ff');
  if(n>=3)for(let i=0;i<5;i++){
   const x=(i*239+t*6)%1130-85;
   oval(x,148+Math.cos(i*13)*35,60,5,'#fdf5ff77')
  }
 }else{
  for(let i=0;i<23;i++){const x=(i*271)%957,y=scene===1?271+((i*79)%32):265+((i*33)%10);line(x,y,x+8+Math.sin(t*3+i)*6,y,'#ffffffab',2)}
  if(n===5&&!lite)for(let j=0;j<62;j++){
   const x=(j*113+clock*56)%960,y=(j*313+clock*380)%560;
   line(x,y,x+2,y+11,'#c9faffaa',2)
  }
 }
 if(n>=6&&n<9)for(let i=0;i<22;i++)oval(i*46,317+6*Math.cos(i*45),18+i%7,5,'#6bb665');
 // Tesisleri uzaklık sırasına göre çiz.
 if(n>=9){
  for(let i=0;i<14;i++){const x=i<7?12+i*28:940-(i-7)*28;tree(x,309+12*Math.cos(i*20),.53+.12*(i%4),n>=10)}
  for(let i=0;i<100;i++){const x=(i*129)%958,y=336+(i*53)%267;circle(x,y,2+i%2,i%3?'#fff6c0':'#ff859a')}
  if(n>=10)for(let i=0;i<7;i++){
   const x=100+i*109+Math.sin(t*1.8+i)*47,y=197+38*Math.cos(i+t*1.4);
   for(let d of [-1,1])oval(x+d*5,y,3+1.7*Math.sin(t*9),6,i%2?'#ffd45d':'#ff95b1',ink,1)
  }
 }else for(let i=0;i<68;i++)oval((i*173)%960,317+(i*39)%284,2+(i%5),1+i%3,'#7e3e3d36');
 // Kesik çizgiler seçilen seferin yönünü gösterir.
 if(!snapshot&&n!==13)for(let i=0;i<3;i++){
  let p=sites[i];C.setLineDash([5,12]);line(home.x,home.y,p.x,p.y,trip?.i===i?'#fffcec':'#3e2c4936',5);C.setLineDash([])
 }
 if(n>=1){line(449,354,276,352,ink,6);line(449,354,276,352,'#7bf5eb',2)}
 if(n>=2){line(523,355,660,348,ink,6);line(523,355,660,348,'#ffe090',2)}
 function build(id,x,y,size,fn){
  const v=id===n&&!snapshot&&celebration&&!lite?clamp((clock-burst)/1.18,0,1):1;
  if(v===1)return local(x,y,size,fn);
  // İnşaatın alttan yukarı görünmesini sağlayan tarama çizgisi.
  const top=y+13-213*v;
  oval(x,y,90,15,'#55edf54f','#8affef',3);
  C.save();C.beginPath();C.rect(x-115,top,230,230);C.clip();local(x,y,size,fn);C.restore();
  line(x-83,top,x+83,top,'#66ffff66',10);line(x-83,top,x+83,top,'#e4ffff',3)
 }
 if(n>=8)build(8,75,309,.87,()=>turbine(t));
 if(n>=11)build(11,904,307,.94,()=>tower(3,t));
 if(n>=3)build(3,335,308,.84,()=>tower(2,t));
 if(n>=5)build(5,578,301,.8,()=>dish(t));
 if(n>=12){build(12,218,299,.60,()=>dome());build(12,763,299,.60,()=>dome())}
 if(n>=1)build(1,228,354,.78,panels);
 if(n>=2)build(2,653,348,.92,()=>tower(1,t));
 if(n>=4)build(4,360,365,.68,tank);
 if(n>=6)build(6,740,365,.75,()=>bed(t));
 local(479,354,1.17,()=>dome(false));
 if(n>=7)build(7,268,442,.79,()=>dome(true));
 if(n>=9)build(9,668,438,.93,()=>bed(t));
 if(n>=10){tree(348,474,.94,true);tree(610,472,.85,true);build(10,216,560,1.1,()=>tree(0,0,1,true));build(10,757,551,1.15,()=>tree(0,0,1,true))}
 if(n<13){
  if(!snapshot)[0,2,1].forEach(i=>deposit(i,t));
  if(!snapshot){car(t);if(n>=3)bot(t)}
 }else{
  const z=lite||snapshot||!celebration?1:clamp((clock-arrived)/3.2,0,1);
  local(490,508,1.22,()=>pad(84));
  const y=507-720*(1-z)**2;
  if(z<1){
   const fire=Math.min(1,(1-z)*4);
   for(let i=0;i<10;i++)oval(490+(i-4.5)*17,506-9*Math.cos(i*2),19+3*Math.cos(t*3+i),7+3*Math.cos(i),'#fff2c999');
   poly([[466,y-16],[514,y-16],[490,y+fire*(66+13*Math.sin(t*30))]],'#ff9648');
   poly([[477,y-12],[503,y-12],[490,y+fire*49]],'#fff6bb')
  }
  local(490,y,1.04,rocket);
  if(!snapshot)local(-280,126,.90,()=>car(t));
  if(z>.9)for(let i=0;i<5;i++)suit(355+69*i,551+Math.cos(i*3)*13,.85,[sea,sun,'#ff85af'][i%3],t+i);
  for(let i=0;i<3;i++){tree(80+i*37,510+Math.cos(i)*36,1.3,true);tree(877-i*37,510+Math.sin(i)*36,1.2,true)}
 }
 if(snapshot){C=ctx;return}
 if(cell&&!ready()&&!celebration&&n<13){
  const q=cellPos();
  local(q.x,q.y,1,()=>{
   const fog=C.createRadialGradient(0,0,7,0,0,72);
   fog.addColorStop(0,'#fffde7');fog.addColorStop(1,'#ffdb4200');
   circle(0,0,72,fog);circle(0,0,40+3*Math.sin(t*4),'#fff1ab44','#fff8d7',3);
   circle(0,0,34,grad(0,-35,0,34,'#ffe273','#fa9c27','#c25924'),ink,3);
   poly([[3,-25],[-18,4],[-4,4],[-9,26],[17,-6],[4,-6],[13,-25]],'#fffbd0',ink,2.4);
   sparkle(32,-32,10,'white')
  })
 }
 if(boost>0&&!ready()&&n!==13){rect(721,80,190,38,19,'#142647e8');txt('TURBO  '+Math.ceil(boost)+' sn',816,107,22,'#ffdf82')}
 if(n===13)return;
 if(celebration&&n>0&&n<13&&!lite){
  const [px,py]=[[234,328],[653,289],[335,265],[370,339],[578,263],[740,336],[280,375],[75,240],[668,408],[216,500],[904,250],[758,270]][n-1];
  const r=clock-burst;
  for(let i=0;i<8;i++)sparkle(px+Math.cos(i*tau/8+r)*84,py+Math.sin(i*tau/8+r)*62,6+3*Math.sin(r*6+i),'#fff5a5')
 }
 if(burst&&clock-burst<2&&!lite){
  const v=(clock-burst)/2;
  for(let i=0;i<47;i++){
   C.save();C.translate(480+Math.cos(i*7)*v*460,300+Math.sin(i*6)*v*390-510*v+520*v*v);C.rotate(i+9*v);
   C.globalAlpha=1-v;rect(-5,-8,10,16,2,[sea,'#ffdc66','#ff7352','white'][i%4]);C.restore()
  }
 }
 rect(699,20,236,52,24,'#0a1e40e0','#bdefff9c',2);
 txt('Pil',743,55,25,'#fff');
 for(let i=0;i<3;i++){
  rect(780+i*47,34,39,24,6,'#2c496d','#8acbea',2);
  const v=clamp(s.charge-i,0,1);if(v>0)rect(783+i*47,37,33*v,18,4,v<1?'#f9d582':'#6af0bb')
 }
 if(n===0&&!trip&&!orders.length&&!ready()){
  const i=next();if(i!==undefined){const x=sites[i].x,y=sites[i].y-125+4*Math.sin(t*4);
  poly([[x-16,y-10],[x+16,y-10],[x,y+7]],'#fff3ba',ink,3)}
 }
}
let last=0,lastRender=0;
function frame(now){
 const dt=clamp((now-last)/1000,0,.075);last=now;
 if((!modal.open||screen==='puzzle')&&!document.hidden){
  if(celebration){
   clock+=dt;celebration=Math.max(0,celebration-dt);
   if(!celebration){changed=true;result()}
  }else advance(dt);
  if(changed){ui();if(screen==='puzzle'&&modal.open)syncParts()}
  if(now-lastRender>=1000/32){draw();lastRender=now}
 }
 requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>{last=performance.now();if(document.hidden)save()});
save();ui();requestAnimationFrame(frame);
})();
</script></body></html>`;
