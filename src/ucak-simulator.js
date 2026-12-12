export const airplaneSimulatorHtml = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#11264a">
<meta name="description" content="Halka geçişli uçak simülatörünü ücretsiz oyna. Uçağı yönlendir, halkalardan geç ve süre kazan; telefonda veya bilgisayarda oynanır.">
<title>Uçak Simülatörü Oyna Ücretsiz | Bin Dolu Oyun</title>
<link rel="canonical" href="https://bindoluoyun.com/oyunlar/ucak-simulatoru/">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#edf3ff;color:#182846;font:16px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;display:flex;flex-direction:column;align-items:center;padding:18px}main{width:min(960px,100%)}a{color:#415b91;text-decoration:none;font-weight:700}.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:4px 0 12px}h1{margin:4px 0;color:#122b55;font-size:clamp(26px,5vw,38px)}.stats{display:flex;gap:9px;flex-wrap:wrap}.stats span{background:#fff;border:1px solid #dbe4f5;border-radius:12px;padding:7px 12px;font-weight:750}.frame{background:#101b36;border:3px solid #263e70;border-radius:18px;overflow:hidden;box-shadow:0 12px 32px #18284625}canvas{display:block;width:100%;height:auto;touch-action:none}.bar{display:flex;justify-content:center;padding:14px 8px}.bar button,.pad button{border:0;border-radius:12px;background:#193d68;color:#fff;font-size:16px;font-weight:800;padding:12px 20px;cursor:pointer;touch-action:none}.bar button:hover,.pad button:hover{background:#2b5a8f}.help{margin:0;color:#536781;text-align:center;font-size:14px}.pad{display:grid;grid-template-columns:repeat(3,58px);grid-template-rows:repeat(2,52px);gap:7px;justify-content:center;padding:14px 0 8px}.pad button{padding:0;font-size:21px}.pad .u{grid-column:2}.pad .l{grid-column:1;grid-row:2}.pad .d{grid-column:2;grid-row:2}.pad .r{grid-column:3;grid-row:2}.status{min-height:24px;text-align:center;color:#254c78;font-weight:700}
</style>
</head>
<body>
<main>
<div class="top"><a href="/">← Bin Dolu Oyun</a><div class="stats"><span id="score">Skor: 0</span><span id="time">Süre: 60</span><span id="best">En Yüksek: 0</span></div></div>
<h1>✈️ Uçak Simülatörü</h1>
<div class="frame"><canvas id="game" width="960" height="520" aria-label="Halka geçiş uçak simülatörü"></canvas></div>
<div class="bar"><button id="startBtn" type="button">Başlat / Yeniden Başlat</button></div>
<p class="help">↑ ↓ ← → ok tuşları: uçağı yönlendir • Mobilde ekrana dokun</p>
<div class="pad"><button class="u" data-dir="up" aria-label="Yukarı">↑</button><button class="l" data-dir="left" aria-label="Sola">←</button><button class="d" data-dir="down" aria-label="Aşağı">↓</button><button class="r" data-dir="right" aria-label="Sağa">→</button></div>
<p class="status" id="status" aria-live="polite">Halkaların içinden geç; her geçişte beş saniye kazan.</p>
</main>
<script>
(function(){
  var canvas=document.getElementById("game"),ctx=canvas.getContext("2d"),scoreEl=document.getElementById("score"),timeEl=document.getElementById("time"),bestEl=document.getElementById("best"),statusEl=document.getElementById("status"),startBtn=document.getElementById("startBtn");
  var w=960,h=520,plane={x:180,y:260},rings=[],score=0,best=0,time=60,running=false,last=0,timer=0,spawn=0,raf=0,keys={};
  try{best=Number(localStorage.getItem("bdoyun-ring-best"))||0}catch(e){}bestEl.textContent="En Yüksek: "+best;
  function resize(){var dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
  function drawPlane(){ctx.save();ctx.translate(plane.x,plane.y);ctx.fillStyle="#ffc857";ctx.beginPath();ctx.moveTo(-36,0);ctx.lineTo(15,-10);ctx.lineTo(39,0);ctx.lineTo(15,10);ctx.closePath();ctx.fill();ctx.fillStyle="#fff";ctx.beginPath();ctx.moveTo(-3,-7);ctx.lineTo(8,-31);ctx.lineTo(17,-10);ctx.fill();ctx.beginPath();ctx.moveTo(-3,7);ctx.lineTo(8,28);ctx.lineTo(17,10);ctx.fill();ctx.fillStyle="#65d8e8";ctx.beginPath();ctx.arc(15,0,4,0,Math.PI*2);ctx.fill();ctx.restore()}
  function draw(){var g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,"#172448");g.addColorStop(1,"#284d7e");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.strokeStyle="rgba(177,217,255,.14)";ctx.lineWidth=1;for(var x=0;x<w;x+=60){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}for(var y=0;y<h;y+=60){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}ctx.fillStyle="#d9efff";for(var i=0;i<42;i++){var sx=(i*197)%w,sy=(i*83)%h;ctx.fillRect(sx,sy,2,2)}for(var j=0;j<rings.length;j++){var r=rings[j];ctx.beginPath();ctx.ellipse(r.x,r.y,r.rx,r.ry,0,0,Math.PI*2);ctx.strokeStyle="#6be2cf";ctx.lineWidth=9;ctx.shadowColor="#56ebd1";ctx.shadowBlur=17;ctx.stroke();ctx.shadowBlur=0;ctx.beginPath();ctx.ellipse(r.x,r.y,r.rx-10,r.ry-10,0,0,Math.PI*2);ctx.strokeStyle="rgba(230,255,252,.6)";ctx.lineWidth=2;ctx.stroke()}drawPlane();if(!running){ctx.fillStyle="rgba(5,13,31,.64)";ctx.fillRect(0,0,w,h);ctx.fillStyle="#fff";ctx.textAlign="center";ctx.font="800 34px system-ui";ctx.fillText(score?"Uçuş sona erdi!":"Halka rotasına hazır mısın?",w/2,h/2-8);ctx.font="600 18px system-ui";ctx.fillText("Halkadan geçerek süreye +5 saniye ekle.",w/2,h/2+28);ctx.textAlign="left"}}
  function end(){window.BinOyun?.finish(Math.floor(score));running=false;cancelAnimationFrame(raf);statusEl.textContent="Uçuş bitti. Toplam skor: "+score;draw()}
  function frame(t){if(!running)return;var dt=Math.min((t-last)/1000,.04);last=t;timer+=dt;if(timer>=1){var dec=Math.floor(timer);timer-=dec;time=Math.max(0,time-dec);timeEl.textContent="Süre: "+time;if(time<=0){end();return}}
    if(keys.up)plane.y-=230*dt;if(keys.down)plane.y+=230*dt;if(keys.left)plane.x-=230*dt;if(keys.right)plane.x+=230*dt;plane.x=Math.max(55,Math.min(w-55,plane.x));plane.y=Math.max(45,Math.min(h-45,plane.y));spawn+=dt;
    if(spawn>1.35){spawn=0;rings.push({x:w+55,y:90+Math.random()*(h-180),rx:36,ry:54,speed:190+Math.min(score*2,120),counted:false})}
    for(var i=rings.length-1;i>=0;i--){var r=rings[i];r.x-=r.speed*dt;if(!r.counted&&r.x<plane.x+3){r.counted=true;if(Math.abs(r.y-plane.y)<r.ry-8){score+=1;time+=5;scoreEl.textContent="Skor: "+score;timeEl.textContent="Süre: "+time;statusEl.textContent="Harika! Halkadan geçtin: +5 saniye.";if(score>best){best=score;bestEl.textContent="En Yüksek: "+best;try{localStorage.setItem("bdoyun-ring-best",best)}catch(e){}}}else{statusEl.textContent="Halkayı kaçırdın. Sonrakine odaklan.";}}if(r.x<-60)rings.splice(i,1)}
    draw();raf=requestAnimationFrame(frame)}
  function start(){window.BinOyun?.start();score=0;time=60;timer=0;spawn=0;plane.x=180;plane.y=h/2;rings=[];keys={};running=true;scoreEl.textContent="Skor: 0";timeEl.textContent="Süre: 60";statusEl.textContent="Halkaların içinden geç; her geçişte beş saniye kazan.";last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
  var map={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"};window.addEventListener("keydown",function(e){var d=map[e.key];if(d){e.preventDefault();keys[d]=true}});window.addEventListener("keyup",function(e){var d=map[e.key];if(d)keys[d]=false});window.addEventListener("blur",function(){keys={}});startBtn.addEventListener("click",start);
  document.querySelectorAll(".pad button").forEach(function(b){var d=b.getAttribute("data-dir");b.addEventListener("pointerdown",function(e){e.preventDefault();keys[d]=true});["pointerup","pointercancel","pointerleave"].forEach(function(ev){b.addEventListener(ev,function(){keys[d]=false})})});
  var pointer=null;canvas.addEventListener("pointerdown",function(e){canvas.setPointerCapture(e.pointerId);var b=canvas.getBoundingClientRect();pointer={x:(e.clientX-b.left)/b.width*w,y:(e.clientY-b.top)/b.height*h};});canvas.addEventListener("pointermove",function(e){if(e.buttons&&pointer){var b=canvas.getBoundingClientRect();var x=(e.clientX-b.left)/b.width*w,y=(e.clientY-b.top)/b.height*h;keys.left=x<pointer.x-15;keys.right=x>pointer.x+15;keys.up=y<pointer.y-15;keys.down=y>pointer.y+15;pointer={x:x,y:y}}});canvas.addEventListener("pointerup",function(){pointer=null;keys={}});canvas.addEventListener("pointercancel",function(){pointer=null;keys={}});
  window.addEventListener("resize",resize);resize();
})();
</script>
</body>
</html>`;
