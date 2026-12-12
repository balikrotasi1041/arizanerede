export const airplaneGameHtml = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#bfe9ff">
<meta name="description" content="Ücretsiz uçak oyunu oyna: uçağı yönlendir, bulutlardan sıyrıl ve skorunu yükselt. Telefonda dokunmatik kontrollerle de oynanır.">
<title>Uçak Oyunu Oyna Ücretsiz | Bin Dolu Oyun</title>
<link rel="canonical" href="https://bindoluoyun.com/oyunlar/ucak-oyunu/">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#eef8ff;color:#132644;font:16px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;display:flex;flex-direction:column;align-items:center;padding:18px}main{width:min(900px,100%)}a{color:#36578b;text-decoration:none;font-weight:700}.top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:4px 0 12px}h1{margin:4px 0;color:#19355f;font-size:clamp(26px,5vw,38px)}.stats{display:flex;gap:10px;flex-wrap:wrap}.stats span{background:#fff;border:1px solid #d7e8f7;border-radius:12px;padding:7px 12px;font-weight:750}.frame{position:relative;background:#9ddfff;border:3px solid #1e4975;border-radius:18px;overflow:hidden;box-shadow:0 12px 32px #18345b1c}canvas{display:block;width:100%;height:auto;touch-action:none}.bar{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 8px}.bar button,.pad button{border:0;border-radius:12px;background:#193d68;color:#fff;font-size:16px;font-weight:800;padding:12px 20px;cursor:pointer;touch-action:none}.bar button:hover,.pad button:hover{background:#2b5a8f}.help{margin:0;color:#536781;text-align:center;font-size:14px}.pad{display:flex;gap:10px;justify-content:center;padding:4px 0 18px}.pad button{width:62px;height:54px;padding:0;font-size:22px}.status{min-height:24px;text-align:center;color:#254c78;font-weight:700}
</style>
</head>
<body>
<main>
<div class="top"><a href="/">← Bin Dolu Oyun</a><div class="stats"><span id="score">Skor: 0</span><span id="best">En Yüksek: 0</span></div></div>
<h1>✈️ Uçak Oyunu</h1>
<div class="frame"><canvas id="game" width="900" height="500" aria-label="Uçak oyunu alanı"></canvas></div>
<div class="bar"><button id="startBtn" type="button">Başlat / Yeniden Başlat</button></div>
<p class="help">↑ ↓ ok tuşları veya ekrana dokunup yukarı/aşağı kaydır • Mobilde basılı tut</p>
<div class="pad"><button id="up" aria-label="Uçağı yukarı taşı">↑</button><button id="down" aria-label="Uçağı aşağı taşı">↓</button></div>
<p class="status" id="status" aria-live="polite">Başlamak için düğmeye bas.</p>
</main>
<script>
(function(){
  var canvas=document.getElementById("game"),ctx=canvas.getContext("2d"),scoreEl=document.getElementById("score"),bestEl=document.getElementById("best"),statusEl=document.getElementById("status"),startBtn=document.getElementById("startBtn");
  var w=900,h=500,plane={x:145,y:250},obstacles=[],clouds=[],score=0,best=0,running=false,last=0,spawn=0,raf=0,held=0,pointerY=null;
  try{best=Number(localStorage.getItem("bdoyun-air-best"))||0}catch(e){} bestEl.textContent="En Yüksek: "+best;
  function resize(){var dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
  function cloud(x,y,s){ctx.fillStyle="rgba(255,255,255,.72)";ctx.beginPath();ctx.ellipse(x,y,s,12*s/22,0,0,Math.PI*2);ctx.ellipse(x-s*.45,y+5,s*.6,9*s/22,0,0,Math.PI*2);ctx.ellipse(x+s*.4,y+4,s*.55,9*s/22,0,0,Math.PI*2);ctx.fill()}
  function planeDraw(){ctx.save();ctx.translate(plane.x,plane.y);ctx.fillStyle="#f14f55";ctx.beginPath();ctx.moveTo(-42,0);ctx.lineTo(18,-9);ctx.lineTo(42,0);ctx.lineTo(18,9);ctx.closePath();ctx.fill();ctx.fillStyle="#184777";ctx.beginPath();ctx.moveTo(-5,-6);ctx.lineTo(6,-32);ctx.lineTo(15,-9);ctx.fill();ctx.beginPath();ctx.moveTo(-7,6);ctx.lineTo(4,25);ctx.lineTo(14,8);ctx.fill();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(15,0,4,0,Math.PI*2);ctx.fill();ctx.restore()}
  function draw(){ctx.clearRect(0,0,w,h);var sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,"#67c8f2");sky.addColorStop(1,"#d7f4ff");ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);for(var i=0;i<6;i++)cloud((i*190+((Date.now()/60)%190))%1000,65+(i*73)%360,24+(i%3)*5);ctx.fillStyle="rgba(255,255,255,.84)";ctx.fillRect(20,18,150,42);ctx.fillStyle="#164371";ctx.font="bold 20px system-ui";ctx.fillText("GÖKYÜZÜ",36,46);for(var j=0;j<obstacles.length;j++){var o=obstacles[j];ctx.fillStyle="#438d62";ctx.beginPath();ctx.ellipse(o.x,o.y,o.r*1.2,o.r,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#65b878";ctx.beginPath();ctx.ellipse(o.x-5,o.y-5,o.r*.55,o.r*.42,0,0,Math.PI*2);ctx.fill()}planeDraw();if(!running){ctx.fillStyle="rgba(15,42,75,.58)";ctx.fillRect(0,0,w,h);ctx.fillStyle="#fff";ctx.textAlign="center";ctx.font="800 34px system-ui";ctx.fillText(score?"Tur daha bitti!":"Uçuşa hazır mısın?",w/2,h/2-5);ctx.font="600 18px system-ui";ctx.fillText("Başlat düğmesine bas ve bulut kümelerinden sıyrıl.",w/2,h/2+30);ctx.textAlign="left"}}
  function end(){window.BinOyun?.finish(Math.floor(score));running=false;cancelAnimationFrame(raf);statusEl.textContent="Uçuş tamamlandı. Skorun: "+Math.floor(score);draw()}
  function frame(t){if(!running)return;var dt=Math.min((t-last)/1000,.04);last=t;score+=dt*10;scoreEl.textContent="Skor: "+Math.floor(score);if(Math.floor(score)>best){best=Math.floor(score);bestEl.textContent="En Yüksek: "+best;try{localStorage.setItem("bdoyun-air-best",best)}catch(e){}}
    if(held)plane.y+=held*235*dt;if(pointerY!==null)plane.y+=(pointerY-plane.y)*Math.min(1,dt*8);plane.y=Math.max(40,Math.min(h-40,plane.y));spawn+=dt;if(spawn>1.05){spawn=0;obstacles.push({x:w+35,y:75+Math.random()*(h-150),r:20+Math.random()*12,speed:245+Math.min(score,180)})}
    for(var i=obstacles.length-1;i>=0;i--){var o=obstacles[i];o.x-=o.speed*dt;if(Math.abs(o.x-plane.x)<42&&Math.abs(o.y-plane.y)<o.r+16){end();return}if(o.x<-40)obstacles.splice(i,1)}
    draw();raf=requestAnimationFrame(frame)}
  function start(){window.BinOyun?.start();score=0;plane.y=h/2;obstacles=[];spawn=0;running=true;scoreEl.textContent="Skor: 0";statusEl.textContent="Bulutların arasından güvenle ilerle.";last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
  function move(dir){held=dir;clearTimeout(window.__bdAirHold);window.__bdAirHold=setTimeout(function(){held=0},240)}
  startBtn.addEventListener("click",start);document.getElementById("up").addEventListener("pointerdown",function(){move(-1)});document.getElementById("down").addEventListener("pointerdown",function(){move(1)});["up","down"].forEach(function(id){document.getElementById(id).addEventListener("pointerup",function(){held=0});document.getElementById(id).addEventListener("pointerleave",function(){held=0})});
  window.addEventListener("keydown",function(e){if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();held=e.key==="ArrowUp"?-1:1}});window.addEventListener("keyup",function(e){if(e.key==="ArrowUp"||e.key==="ArrowDown")held=0});
  canvas.addEventListener("pointerdown",function(e){canvas.setPointerCapture(e.pointerId);var b=canvas.getBoundingClientRect();pointerY=(e.clientY-b.top)/b.height*h});canvas.addEventListener("pointermove",function(e){if(e.buttons){var b=canvas.getBoundingClientRect();pointerY=(e.clientY-b.top)/b.height*h}});canvas.addEventListener("pointerup",function(){pointerY=null});canvas.addEventListener("pointercancel",function(){pointerY=null});
  window.addEventListener("resize",resize);resize();
})();
</script>
</body>
</html>`;
