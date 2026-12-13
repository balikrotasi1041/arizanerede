import { schoolArt } from "./okul-gorselleri.js";
export { schoolPreviewSvg } from "./okul-gorselleri.js";

export const schoolGameHtml = String.raw`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#def3ff">
<title>Ömer Ali Okul Yolunda | Trafik Oyunu Oyna | Bin Dolu Oyun</title>
<meta name="description" content="Montunu giy, çantanı al ve Ömer Ali’yi 13 bölümde okula götür. Kaldırımda yürü, yaya geçitlerini kullan ve okul çıkışında eve dön. Ücretsiz, tek kişilik trafik oyunu.">
<link rel="canonical" href="https://bindoluoyun.com/oyunlar/omer-ali-okul-yolunda/">
<meta property="og:title" content="Ömer Ali Okul Yolunda | Bin Dolu Oyun">
<meta property="og:description" content="Ömer Ali ile 13 bölümde okula git, yaya geçitlerini kullan ve eve güvenle dön.">
<meta property="og:url" content="https://bindoluoyun.com/oyunlar/omer-ali-okul-yolunda/">
<meta property="og:type" content="website">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"VideoGame","name":"Ömer Ali Okul Yolunda","inLanguage":"tr-TR","url":"https://bindoluoyun.com/oyunlar/omer-ali-okul-yolunda/","image":"https://bindoluoyun.com/oyunlar/omer-ali-okul-yolunda/mahalle.svg","genre":"Trafik eğitimi","gamePlatform":"Web tarayıcısı","playMode":"https://schema.org/SinglePlayer","isAccessibleForFree":true}</script>
<style>
:root{color-scheme:light;--ink:#1c365b;--blue:#1267b9;--teal:#007862;--muted:#486786;font-family:ui-rounded,"Avenir Next","Trebuchet MS",system-ui,sans-serif;color:var(--ink);background:#e5f5ff}
*{box-sizing:border-box}body{margin:0;min-height:100vh;min-height:100svh;background:radial-gradient(#549dcb1a 1.5px,transparent 1.6px) center/23px 23px,linear-gradient(155deg,#ddf5ff,#ebf6ff 56%,#d6f0ff)}
main{width:min(1180px,96%,max(860px,calc((100svh - 266px)*2.09)));margin:auto;padding:clamp(8px,1.5vh,20px) 0 10px;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}.icons{width:0;height:0;position:absolute}.ic{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex:none}
button,a{font:inherit;font-weight:800;color:inherit;display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;cursor:pointer;touch-action:manipulation;text-decoration:none;background:transparent}
button{transition:transform .14s,box-shadow .14s,background .14s;padding:0}button:disabled{cursor:default}button:focus-visible,a:focus-visible{outline:4px solid #bd4c14;outline-offset:3px}
header{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;margin:0 2px clamp(10px,1.7vh,18px)}
header a{font-size:1rem;justify-self:start;letter-spacing:-.3px}header a .ic{width:32px;height:32px;transform:rotate(-9deg);stroke-width:1.7}
h1{font-size:clamp(1.45rem,3.1vw,2.05rem);letter-spacing:-1.4px;line-height:1.1;margin:0;font-weight:1000;text-shadow:0 2px white}h1 span{color:#076fbd}
.tools{justify-self:end;display:flex;gap:9px}.tools button,#exit{width:42px;height:42px;border-radius:15px;background:white;box-shadow:0 3px 0 #b6d6ee;border:1px solid #bfdbee}
.tools button:disabled{opacity:.48}.tools .ic{width:22px;height:22px}
.game{overflow:hidden;border:3px solid #25416a;border-radius:26px;background:white;box-shadow:0 6px #25416a,0 14px 0 #b3d5ec,0 23px 38px #5b8dba2b}
.hud{display:grid;grid-template-columns:1fr 30% 1fr;align-items:center;height:60px;padding:0 22px;background:#fff}
.level,.clock,.journey,.journey span,#chase>div,.prep,.drive,.notes,.modalHead{display:flex;align-items:center}
.level,.clock{gap:9px;font-size:1rem;font-weight:850;white-space:nowrap}.level .ic{width:27px;height:27px}.level b,.clock strong{font-weight:950;letter-spacing:-.45px}
#district,#phase{font-size:.94rem;font-weight:700;color:var(--muted)}#district{border-left:1px solid #ccdeed;padding-left:11px;margin-left:2px}
.clock{justify-content:flex-end;font-variant-numeric:tabular-nums}.clock strong{font-size:1.45rem;min-width:2.8em;text-align:right}.clock .ic{order:1;width:26px;height:26px}.clock strong{order:2}.clock.wait strong{color:#228373}.clock.low strong{color:#c63536}
.journey{justify-content:center;gap:6px}.journey .ic{stroke-width:1.7;width:24px;height:24px}.journey>div{width:28%;height:8px;background:#dbe6ef;border-radius:8px;overflow:hidden}.journey i{display:block;height:100%;width:0;background:#19b38b;border-radius:8px}.journey span:last-child{opacity:.55}
#chase{color:#aa3919;width:100%;line-height:1.1;font-size:.94rem}#chase>div{gap:6px}#chase svg{width:22px;height:22px}#dogTime{margin-left:auto;font-variant-numeric:tabular-nums}
progress{display:block;width:100%;height:10px;accent-color:#ee772e;border:0;border-radius:1rem;overflow:hidden;margin-top:4px;background:#ffe3bd}
progress::-webkit-progress-bar{background:#ffe3bd}progress::-webkit-progress-value{background:#ee772e;border-radius:1rem}
.stage{position:relative;aspect-ratio:1120/536;overflow:hidden;background:#73cdf9;touch-action:none}#town{display:block;width:100%;height:100%;touch-action:none}
.prep,.drive{padding:16px 22px 19px;gap:14px;justify-content:space-between;background:#fff;min-height:102px}
.prompt,.advice{display:grid;gap:4px}.prompt{margin-right:auto}.prompt b,.advice b{font-size:1.23rem;font-weight:950;line-height:1.15;letter-spacing:-.5px}
.prompt span,.advice span{font-size:.95rem;font-weight:600;color:var(--muted);line-height:1.3}
.gear,.action{border:2px solid #adcbe3;border-radius:17px;height:62px;padding:0 16px 0 9px;gap:9px;box-shadow:0 4px 0 #c4d9ec;background:#f1f8ff;line-height:1.14;font-size:1.04rem;letter-spacing:-.2px;font-weight:850}
.item{width:46px;height:46px;flex:none;filter:drop-shadow(0 2px 0 #21395920)}.tick{display:grid;place-items:center;border:2px solid #94aecb;border-radius:50%;width:22px;height:22px;background:white}.tick .ic{visibility:hidden;width:18px;height:18px}
.gear[aria-pressed=true]{border-color:#25ae83;background:#e4fff1;box-shadow:0 4px 0 #87d6bc;color:#09694f}.gear[aria-pressed=true] .tick{background:#008566;border-color:#008566;color:#fff}.gear[aria-pressed=true] .tick .ic{visibility:visible}
.action{background:#ffc638;color:#23324b;border-color:#934527;box-shadow:0 4px 0 #a45428,inset 0 3px 0 #ffe984;min-width:170px;justify-content:center;padding:0 18px;font-size:1.15rem;font-weight:950;gap:7px}
.action:disabled{background:#e9f0f6;color:#57718a;border-color:#c1d2e1;box-shadow:0 4px 0 #ccdae4}
.notes{margin:23px 6px 0;gap:12px;justify-content:space-between;font-weight:650;font-size:.92rem;color:var(--muted)}.notes button{color:#225883;white-space:nowrap}.notes .ic{height:19px;width:19px}
.drive{padding-block:8px 11px;gap:12px}.advice{flex:1;text-align:center}#cross{width:190px;height:61px;font-size:1rem;touch-action:none}
#stick{width:174px;height:101px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:5px;position:relative;touch-action:none;flex:none}
.dir{border-radius:14px;background:#e9f5ff;box-shadow:0 3px 0 #95badb;border:2px solid #8eb6de;touch-action:none;color:#20446a;-webkit-touch-callout:none}
.dir svg{width:23px;height:23px;pointer-events:none}.d0{grid-column:2}.d1{grid-area:2/3}.d2{grid-area:2/2}.d3{grid-area:2/1}
.d1 svg{transform:rotate(90deg)}.d2 svg{transform:rotate(180deg)}.d3 svg{transform:rotate(270deg)}
@media(hover:hover){button:not(:disabled):hover{transform:translateY(-2px);filter:brightness(1.03)}}
button:not(:disabled):active,.dir.held{transform:translateY(3px);box-shadow:none}.dir.held{background:#b8dffa}
dialog{color:var(--ink);background:#fffef9;border:3px solid #243d60;border-radius:25px;box-shadow:0 6px 0 #20385b,0 15px 38px #132a4a50;width:min(440px,93vw);padding:21px 25px 28px;text-align:center;max-height:90svh}
dialog::backdrop{background:#132c4b88;backdrop-filter:blur(3px)}.modalHead{justify-content:space-between;min-height:28px;font-weight:850;font-size:1rem;color:#1464a2}
#exit{height:34px;width:34px;border-radius:12px}#exit .ic{width:18px;height:18px}
h2{font-weight:950;font-size:1.68rem;line-height:1.1;letter-spacing:-.8px;margin:12px auto}
#details{color:#3d5773;font-size:1rem;font-weight:600;line-height:1.44;margin:14px auto 20px}#details p{margin:.65em 0}#details ol{text-align:left;padding-left:1.4em;margin:0}#details li{margin:.45em 0}#details li::marker{font-weight:900;color:#087567}
#primary{height:52px}.selection{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:16px}.selection button{aspect-ratio:1;border:2px solid #5185b7;border-radius:14px;background:#e5f4ff;font-size:1.1rem;position:relative}.selection button:disabled{color:#8192aa;background:#f3f5f7;border-color:#dbe3ed}.selection button[aria-current]{background:#ffe17a;color:#3f3650;border-color:#ca6d18}.selection .ic{width:18px;position:absolute;bottom:-10px;right:-5px}.award{width:66px;height:66px}
#pin,.floaty{animation:bob 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}.walk{--leg:stride;--bob:hop}.legL,.legR{animation:var(--leg,none) .24s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0}.legR{animation-delay:-.24s}.body{animation:var(--bob,none) .25s ease-in-out infinite alternate}.runDog{animation:hop .25s ease-in-out infinite alternate}.tail{transform-origin:-21px -20px;animation:wag .52s ease-in-out infinite alternate}.eyes{transform-origin:0 -52px;animation:blink 3.45s infinite}.wearBag{display:var(--pack,none)}.wearCoat{display:var(--coat,none)}
@keyframes bob{50%{transform:translateY(-6px)}}@keyframes stride{from{transform:rotate(-27deg)}to{transform:rotate(28deg)}}@keyframes hop{to{transform:translateY(-3px)}}@keyframes wag{to{transform:rotate(-36deg)}}@keyframes blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
@media(prefers-reduced-motion:reduce){*,::before,::after{transition:none!important;animation:none!important}}
.level{min-width:0}#district{overflow:hidden;text-overflow:ellipsis}
@media(min-width:751px){
  #cross{padding-inline:9px;min-width:195px}
}
@media(min-width:751px) and (max-height:870px){
  main{padding:8px 0 4px;width:min(1180px,96%,max(830px,calc((100svh - 272px)*2.09)))}
  header{margin-bottom:10px}.tools button{height:38px;width:38px}
  .hud{height:52px;padding-inline:15px}
  .prep,.drive{min-height:0;padding:9px 15px 13px;gap:10px}
  .prep{min-height:100px}.drive{padding-block:6px 10px}
  #stick{height:94px;width:164px}.notes{margin-top:19px}
  .gear{padding-inline:7px 11px;gap:6px}
}
@media(max-width:960px){
  .prep,.drive{gap:9px;padding-inline:12px}.gear{font-size:.96rem;padding:0 10px 0 5px;gap:5px}.item{width:40px}.action{min-width:128px}.hud{padding-inline:12px}#district{display:none}.prompt span{font-size:.85rem}
  .stage{aspect-ratio:auto;height:clamp(320px,55svh,455px)}
}
@media(min-width:751px) and (min-height:561px) and (max-height:680px){
  .stage{aspect-ratio:auto;height:calc(100svh - 272px)}
}
@media(max-width:750px){
  main{width:97%;padding-block:9px 7px}.game{border-radius:20px;border-width:2.5px}header{display:flex;justify-content:space-between;margin:0 3px 10px}header a span{display:none}header a .ic{width:30px;height:30px}h1{font-size:clamp(1.06rem,3.9vw,1.55rem);letter-spacing:-.8px}h1 span{display:inline-block}.tools{gap:5px}.tools button{width:36px;height:36px;border-radius:12px}.tools .ic{width:19px;height:19px}
  .level,.clock{gap:5px;font-size:.88rem}.level .ic,.clock .ic{width:20px;height:20px}.clock strong{font-size:1.16rem}.journey{gap:3px}.journey .ic{width:19px;height:19px}.hud{height:51px;grid-template-columns:1fr 34% 1fr;padding-inline:9px}
  #phase{display:none}#chase{font-size:.84rem}#chase svg{width:17px;height:17px}#chase>div{gap:3px}#chase progress{height:7px}
  .prep,.drive{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px;padding:10px 12px 14px}
  .prompt,.advice{grid-column:1/-1;grid-row:1;text-align:center;width:100%;gap:3px;min-height:45px;align-content:center}
  .prompt b,.advice b{font-size:1.07rem}.prompt span,.advice span{font-size:.9rem}
  .gear{height:53px;gap:5px}.action{height:49px}.prep .action{grid-column:1/-1;margin-top:4px}.notes{font-size:.88rem;margin:20px 6px 0;justify-content:center}#keys{display:none}#stick{width:162px;height:104px}.drive{grid-template-columns:auto 1fr}#cross{width:100%;max-width:200px;justify-self:end;padding:0 10px;min-width:0}
  .advice{min-height:58px}.stage{height:clamp(245px,calc(100svh - 376px),440px)}
}
@media(max-width:510px){
  h1 span{display:block}h1{letter-spacing:-.6px;flex:1;padding-left:4px}.gear{font-size:.88rem;min-width:0;gap:4px;padding:0 5px}.item{width:34px}.tick{width:19px;height:19px;flex:none}#dogLabel{font-size:0}#dogLabel:after{content:"Kaçış";font-size:.83rem}
}
@media(max-width:425px){
  .level .ic{display:none}.hud{grid-template-columns:1fr 35% 1fr;padding-inline:7px}
}
@media(max-width:375px){
  .level .ic,.clock .ic,.tick,#chase svg{display:none}#stick{width:145px}#cross .ic{display:none}.drive,.prep{padding-inline:6px}.gear{font-size:.84rem}.tools button{width:32px}
}
@media(max-height:560px) and (orientation:landscape){
  main{width:99%;padding:3px;position:relative;max-width:1080px}header{margin:0 4px 5px}header a span,h1,#keys,.notes,.level .ic,#phase,#district{display:none}
  header a .ic,.tools button{width:32px;height:32px}.tools button{border-radius:10px}.tools .ic{width:18px;height:18px}
  .game{box-shadow:0 3px #25416a;border-radius:16px}.hud{position:absolute;top:0;left:47px;right:138px;height:38px;padding:0 5px;background:none;grid-template-columns:1fr 38% 1fr}
  header{display:flex;justify-content:space-between}
  .level,.clock{font-size:.84rem}.clock strong{font-size:1.08rem}.clock .ic{width:18px;height:18px}.journey .ic{width:19px;height:19px}#chase{font-size:.83rem}#chase svg{width:14px;height:14px}#chase progress{height:6px}
  .stage{height:clamp(166px,calc(100svh - 154px),390px)}
  .prep,.drive{display:flex;padding:7px 10px 10px;gap:7px;min-height:90px}
  .gear,.action{height:53px;font-size:.91rem;min-width:0;gap:4px;padding:0 9px}.item{width:30px;height:34px}.tick{display:none}.prompt{width:auto;text-align:left}.prompt b,.advice b{font-size:1rem}.prompt span,.advice span{font-size:.85rem}#stick{width:138px;height:82px}#cross{width:135px;min-width:110px;height:52px;font-size:.9rem}#cross .ic,.action .ic{display:none}
}
@media(max-width:650px) and (orientation:landscape){.prompt span,.clock .ic,.gear .item{display:none}.level{font-size:.78rem}}

.autumn #leaf stop:first-child{stop-color:#ffea81}
.autumn #leaf stop:nth-child(2){stop-color:#ffb14b}
.autumn #leaf stop:last-child{stop-color:#e6773a}
.autumn #tree path:nth-child(4){stroke:#b85136;fill:#d5743c}
.autumn #tree path:nth-child(6){stroke:#fff0a1}
.autumn #tree path:nth-child(7){stroke:#e47d32}
</style>
</head>
<body>
<svg xmlns="http://www.w3.org/2000/svg" class="icons" aria-hidden="true"><defs>
  <symbol id="pad" viewBox="0 0 24 24"><path d="M6 5Q3 5 2 13L1 17Q1 22 5 20L9 16H15L19 20Q23 22 23 17L22 13Q21 5 18 5Z" fill="#4a96f5"/><path d="M5 11h5M7.5 8.5v5m9-3.4v.1m2 2.4v.1" stroke="white" stroke-width="2.4"/></symbol>
  <symbol id="map" viewBox="0 0 24 24"><path d="M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3zm6-3v17m8 3V5"/></symbol>
  <symbol id="soundOn" viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/></symbol>
  <symbol id="soundOff" viewBox="0 0 24 24"><path d="M3 9h4l5-5v16l-5-5H3Z" fill="currentColor"/><path d="M16 9l6 6m0-6-6 6"/></symbol>
  <symbol id="pauseI" viewBox="0 0 24 24"><path d="M8 5v14m8-14v14" stroke-width="5"/></symbol>
  <symbol id="flag" viewBox="0 0 24 24"><path d="M4 3v19" stroke-width="2.8"/><path d="M5 4q4-3 8-1t8 0v10q-4 2-8 0t-8 1Z" fill="#ff7957" stroke="#cb4538"/></symbol>
  <symbol id="clockI" viewBox="0 0 24 24"><path d="M9 2h6m-3 0v3m6 2 2-2"/><circle cx="12" cy="13" r="9" fill="#ffda57"/><path d="M12 8v5l3 2"/></symbol>
  <symbol id="ok" viewBox="0 0 24 24"><path d="m5 12 5 5 10-11" stroke-width="3.4"/></symbol>
  <symbol id="play" viewBox="0 0 24 24"><path d="M6 4v16l14-8Z" fill="currentColor"/></symbol>
  <symbol id="homeI" viewBox="0 0 24 24"><path d="M4 11v10h6v-6h4v6h6V11" fill="#ffdb8a"/><path d="M2 11 12 2l10 9-2 1-8-7-8 7Z" fill="#f67454"/></symbol>
  <symbol id="schoolI" viewBox="0 0 24 24"><path d="M2 21V9h20v12Zm5 0V6l5-4 5 4v15Z" fill="#ffcc69"/><path d="M10 20v-5h4v5"/><circle cx="12" cy="9" r="2" fill="white"/></symbol>
  <symbol id="info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-5m0-4v.2" stroke-width="2.6"/></symbol>
  <symbol id="closeI" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
  <symbol id="star" viewBox="0 0 24 24"><path d="m12 1 3.3 6.8 7.6 1.1-5.5 5.3 1.3 7.6-6.7-3.6-6.7 3.6 1.3-7.6-5.5-5.3 7.6-1.1Z" fill="#ffcf35" stroke="#d18013"/></symbol>
  <symbol id="step" viewBox="0 0 24 24"><circle cx="14" cy="4" r="2" fill="currentColor"/><path d="m4 13 2-4 6-2 3 5 5 1M12 8l-2 6 5 3 1 5m-6-8-2 4-5 3" stroke-width="3"/></symbol>
</defs></svg>
<main>
  <header>
    <a href="/#oyunlar" aria-label="Bin Dolu Oyun, tüm oyunlar"><svg class="ic" aria-hidden="true"><use href="#pad" /></svg><span>Bin Dolu Oyun</span></a>
    <h1>Ömer Ali <span>Okul Yolunda</span></h1>
    <div class="tools">
      <button id="levels" aria-label="Bölümleri aç" title="Bölümler"><svg class="ic" aria-hidden="true"><use href="#map" /></svg></button>
      <button id="audio" aria-label="Sesi kapat" title="Sesi kapat"><svg class="ic" aria-hidden="true"><use href="#soundOn" id="speaker"/></svg></button>
      <button id="pause" aria-label="Duraklat" title="Duraklat" disabled><svg class="ic" aria-hidden="true"><use href="#pauseI" /></svg></button>
    </div>
  </header>
  <div class="game">
    <div class="hud">
      <div class="level"><svg class="ic" aria-hidden="true"><use href="#flag" /></svg><b id="stage">Bölüm 1 / 13</b><span id="district">İlk zil</span></div>
      <div class="journey" id="journey"><span><svg class="ic" aria-hidden="true"><use href="#homeI" /></svg></span><div><i id="outward"></i></div><span><svg class="ic" aria-hidden="true"><use href="#schoolI" /></svg></span><div><i id="inward"></i></div><span><svg class="ic" aria-hidden="true"><use href="#homeI" /></svg></span></div>
      <div id="chase" hidden><div><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#paw"/></svg><b id="dogLabel">Köpek peşinde!</b><b id="dogTime"></b></div><progress max="100" value="0" id="escape" aria-label="Köpeğin takibi bırakmasına kadar geçen süre"></progress></div>
      <div class="clock" id="timer"><svg class="ic" aria-hidden="true"><use href="#clockI" /></svg><span id="phase">Sabah</span><strong id="time" role="timer">00:45</strong></div>
    </div>
    <div class="stage" id="stageBox">
      <svg id="town" viewBox="0 0 1120 536" preserveAspectRatio="none" role="img" aria-label="Ömer Ali'nin evi, kaldırımlar, yaya ışıkları, çizgili geçitler ve okul">
        ${schoolArt}
        <defs><g id="dilan" stroke="#35425a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
          <ellipse cy="0" rx="13" ry="3" fill="#73584d" opacity=".22" stroke="none"/>
          <path d="M-7-19v16h5l3-15 2 15h5v-16" fill="#263f62"/><path d="M-7-4h5v4h-9q0-3 4-4m10 0h5q4 1 4 4H3z" fill="#42364a"/>
          <path d="M-7-39q6-5 14 0l5 22h-24z" fill="#78519c"/><path d="m-4-40 4 7 4-7" fill="#fff7ef"/>
          <path d="m6-37 7 5 5-8" fill="none" stroke="#78519c" stroke-width="6"/><circle cx="19" cy="-42" r="3.4" fill="#ffe4d4"/>
          <path d="m-7-35-6 13" stroke="#78519c" stroke-width="6"/><rect x="-17" y="-27" width="10" height="13" rx="2" fill="#e5ac57"/>
          <path d="M-11-45q-4-24 10-24 16-1 12 25z" fill="#11bbca"/>
          <ellipse cy="-53" rx="9.5" ry="12" fill="#ffe4d4"/><path d="M-11-55q-1-14 10-14 12-1 13 14-8-2-11-8-3 6-12 8z" fill="#21d4dc"/>
          <g fill="#35425a" stroke="none"><circle cx="-3.6" cy="-53" r="1.1"/><circle cx="3.6" cy="-53" r="1.1"/></g><path d="M-3-48q3 3 6 0" fill="none"/>
        </g></defs>
        <g id="world">
          <g id="street"></g>
          <use id="dilanAtSchool" href="#dilan" visibility="hidden" pointer-events="none"/>
          <g id="traffic"></g>
          <g id="guide"></g>
          <g id="objects"></g>
          <g id="player"><ellipse cy="1" rx="24" ry="6.5" fill="#6b4851" opacity=".24"/><g id="face"><use href="#ali"/></g>
            <g id="pin"><path d="M-11-104h22L0-92Z" stroke="#153252" fill="#ffdb39" stroke-width="3.6" stroke-linejoin="round"/></g>
          </g>
          <g id="effect"></g>
        </g>
      </svg>
    </div>
    <div class="prep" id="prep">
      <div class="prompt"><b>Okula hazırlan!</b><span id="readyText" role="status">Montunu giy, çantanı al.</span></div>
      <button class="gear" id="jacketButton" aria-pressed="false"><svg class="item" viewBox="-31 -31 62 62" aria-hidden="true"><use href="#jacket"/></svg><span>Montunu giy</span><span class="tick" data-key="1"><svg class="ic" aria-hidden="true"><use href="#ok" /></svg></span></button>
      <button class="gear" id="satchelButton" aria-pressed="false"><svg class="item" viewBox="-31 -31 62 62" aria-hidden="true"><use href="#satchel"/></svg><span>Çantanı al</span><span class="tick" data-key="2"><svg class="ic" aria-hidden="true"><use href="#ok" /></svg></span></button>
      <button class="action" id="depart" disabled><svg class="ic" aria-hidden="true"><use href="#play" /></svg>Yola çık</button>
    </div>
    <div class="drive" id="drive" hidden>
      <div id="stick" role="group" aria-label="Yön tuşları">
        <button class="dir d0" data-i="0" aria-label="Yukarı"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13 10 6l7 7" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button><button class="dir d1" data-i="1" aria-label="Sağa"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13 10 6l7 7" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button><button class="dir d2" data-i="2" aria-label="Aşağı"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13 10 6l7 7" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button><button class="dir d3" data-i="3" aria-label="Sola"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13 10 6l7 7" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button>
      </div>
      <div class="advice" role="status"><b id="instruction"></b><span id="tip"></span></div>
      <button id="cross" class="action" disabled><svg class="ic" aria-hidden="true"><use href="#step" /></svg><span id="crossText">Yolu kontrol et</span></button>
    </div>
  </div>
  <div class="notes">
    <span id="keys">Mont ve çantayı seç. Hazır olunca yola çık.</span>
    <button id="how"><svg class="ic" aria-hidden="true"><use href="#info" /></svg>Nasıl oynanır?</button>
  </div>
  <dialog id="modal" aria-labelledby="dialogTitle">
    <div class="modalHead"><span id="chapter"></span><button id="exit" aria-label="Kapat"><svg class="ic" aria-hidden="true"><use href="#closeI" /></svg></button></div>
    <h2 id="dialogTitle"></h2><div id="details"></div>
    <button id="primary" class="action">Devam et</button>
  </dialog>
</main>
<noscript>Oyunu oynamak için JavaScript'i aç.</noscript>
<script>
(function(){
"use strict";
function routes(){
  // Obstacles use the section between two crossings, a position along it and a side of the pavement.
  // -1 is the far edge and 1 the near edge. Each obstacle leaves a clear way past.
  return [
    ["İlk zil",2,45,[]],
    ["Yağmurdan sonra",2,46,[["puddle",1,.35,1],["puddle",1,.72,-1]]],
    ["Bahçedeki dost",2,45,[["dog",1,.5,-1]]],
    ["Bisiklet parkı",2,48,[["bike",1,.23,-1],["dog",1,.57,1],["bike",1,.82,-1]]],
    ["Meyve tezgâhı",2,48,[["crate",1,.24,1],["crate",1,.48,-1],["dog",1,.76,1]]],
    ["Uzun cadde",4,68,[["cone",1,.42,-1],["dog",2,.48,1],["puddle",3,.52,-1]]],
    ["Parkta maç",4,68,[["ball",1,.55,1],["bike",2,.43,-1],["dog",3,.5,-1]]],
    ["Kaldırım çalışması",4,70,[["barrier",1,.43,1],["dog",2,.4,-1],["cone",2,.74,1],["barrier",3,.44,-1]]],
    ["İki meraklı pati",4,70,[["dog",1,.45,1],["crate",2,.32,-1],["crate",2,.68,1],["dog",3,.45,-1]]],
    ["Islak sokak",4,70,[["puddle",1,.32,1],["dog",1,.72,-1],["puddle",2,.33,-1],["ball",2,.68,1],["dog",3,.56,1]]],
    ["Çınarlı bulvar",6,90,[["bike",1,.55,-1],["dog",2,.45,1],["ball",3,.56,-1],["dog",4,.5,-1],["crate",5,.52,1]]],
    ["Mahalle şenliği",6,89,[["crate",1,.32,-1],["cone",1,.68,1],["dog",2,.54,-1],["barrier",3,.32,-1],["puddle",3,.71,1],["dog",4,.52,1],["ball",5,.55,1]]],
    ["Güvenli yol ustası",6,88,[["dog",1,.36,1],["bike",1,.72,-1],["ball",2,.32,1],["crate",2,.7,-1],["dog",3,.5,-1],["puddle",4,.32,-1],["barrier",4,.71,1],["dog",5,.3,1],["cone",5,.71,-1]]]
  ];
}

function neighbourhood(count){
  const gap = count === 2 ? 528 : 420, width = 592 + gap*(count-1);
  const crossings=Array.from({length:count},(_,i)=>296+gap*i);
  const stops=[110,...crossings,width-110];
  return {width,crossings,stops};
}

function skyDetails(width,day){
  let sky="";
  for(let x=0;x<width;x+=1120){
    if(day===2||day===10){
      // The rain has stopped. Draw the rainbow behind the distant houses and hills.
      const bands=["#fa776c","#ffac56","#ffdf66","#64d892","#5dbbfa","#a792fc"];
      sky+='<g opacity=".82" transform="translate('+(x+478)+' 160)">';
      for(let i=0;i<bands.length;i++){
        const r=139-9*i;
        sky+='<path d="M-'+r+' 0 A'+r+' '+r+' 0 0 1 '+r+' 0" stroke="'+bands[i]+'" stroke-width="9.4" fill="none"/>';
      }
      sky+='</g>';
    }
    if([4,6,7,8,13].includes(day)){
      const kx=x+270+(day*95)%310, ky=day%2?39:57;
      sky+='<g transform="translate('+kx+' '+ky+') rotate(-14)"><path d="M0 17q25 24 8 45t16 56" stroke="#63708a" fill="none" stroke-width="1.6"/><path d="M-16-1 0-20 16-1 0 20Z" fill="#fc695d" stroke="#964349" stroke-width="2"/><path d="M0-20 16-1H0V20L-16-1H0" fill="#ffde55"/><path d="M7 32l14-4 2 10ZM3 50l13-8 5 9Z" fill="#fc695d"/></g>';
    }
    if(day===12||day===13){
      const palette=["#ff634f","#ffca40","#1ac3a5","#5387f3","#ee7599"];
      for(let i=0;i<4;i++){
        const start=x+i*280;
        sky+='<path d="M'+start+' 0q140 87 280 0" stroke="#416487" fill="none" stroke-width="2.4"/>';
        for(let j=0;j<10;j++){
          const t=(j+.5)/10, y=174*t*(1-t);
          sky+='<path d="M-11 0H11L0 19Z" fill="'+palette[(i+j)%5]+'" transform="translate('+(start+t*280)+' '+y+') rotate('+Math.atan(.62*(1-2*t))*57.3+')"/>';
        }
      }
    }
  }
  return sky;
}

function drawStreet(map,back,day=3){
  const {width:W,crossings:cross}=map;
  const use=(item,x,y,scale=1,extra="")=>'<use href="#'+item+'" transform="translate('+x+' '+y+') scale('+scale+')" '+extra+'/>';
  const box=(x,y,w,h,fill,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
  let v=box(0,0,W,220,back?"url(#dusk)":"url(#sky)");
  for(let x=0;x<W;x+=1120){
    v+=use("sun",x+(back?315:690),50,.87);
    for(const [cx,y,scale] of [[-30,18,.8],[206,33,.93],[478,16,.62],[757,48,.87],[1040,21,.7]])v+=use("cloud",x+cx,y,scale);
    v+=use("swallow",x+384,45,.8)+use("swallow",x+408,35,.63)+use("swallow",x+890,41,.72);
  }
  v+=skyDetails(W,day);
  for(let i=0;i<W+210;i+=180){
    v+='<ellipse cx="'+i+'" cy="198" rx="188" ry="'+(97+(i%8)*4)+'" fill="'+(back?"#c3bcb0":"#83d8c5")+'"/>';
  }
  for(let i=0;i<W;i+=47){
    const h=50+((i*13)%43);
    v+=box(i,182-h,43,h,"#eff9db",3)+box(i+31,185-h,12,h,"#a2dbce");
    for(let j=0;j<3;j++)v+=box(i+5+j*9,190-h,5,9,"#a2d1d1",1)+box(i+5+j*9,207-h,5,9,"#a2d1d1",1);
  }
  v+=box(0,158,W,46,"#78be62");
  for(let i=-40;i<W;i+=86)v+=use("bush",i,168,1.2);
  v+=box(0,170,W,27,"#aeda64")+box(0,167,W,5,"#fff5d8")+box(0,181,W,4,"#fff5d8")+box(0,160,W,30,"url(#picket)");
  for(let i=0;i<W;i+=99)v+=use(i%2?"tree":"pine",i,184,.53+(i%5)*.057);
  for(const [x,y,k] of [[9,188,1.04],[209,187,.78],[W-232,186,1.06],[W-7,188,.87]])v+=use("tree",x,y,k);
  for(let i=0;i<cross.length-1;i++){
    const x=(cross[i]+cross[i+1])/2;
    v+=use("tree",x-117,187,.82)+use("pine",x+112,183,.86);
    v+=i%2?use("house",x,179,.78):use("bench",x,186,1.1);
    v+=use("lamp",x+68,190,.88);
    v+=use("bush",x-163,194,.95)+use("bush",x+101,194,.86);
    v+=use("flower",x-139,176,.76)+use("flower",x+122,180,.72);
  }
  v+=use("house",110,177)+use("school",W-110,177)+use("lamp",248,190,.88);
  v+=use("bush",-23,195,.95)+use("bush",157,195,.93)+use("bush",W-247,195,.88)+use("bush",W-64,196,.92);
  for(const x of [15,43,179,221,W-221,W-42])v+=use("flower",x,178,.73);
  v+=box(0,197,W,5,"#c9ae8d")+box(0,201,W,92,"url(#walk)")+box(0,201,W,92,"url(#paving)");
  v+=box(0,292,W,124,"url(#asphalt)")+box(0,291,W,7,"url(#kerb)")+box(0,298,W,6,"#384863");
  v+=box(0,409,W,8,"url(#kerb)")+box(0,417,W,102,"url(#walk)")+box(0,417,W,102,"url(#paving)");
  v+=box(0,514,W,22,"#8ed455");
  for(let i=-20;i<W;i+=78){
    v+=use("bush",i,550,.87+(i%5)*.035)+use("flower",i+27,529,.75);
  }
  // A fenced garden makes each marked crossing part of the route in both directions.
  v+=garden(12,cross[0]-84,417);
  for(let i=1;i<=cross.length;i++){
    const top=i%2===1;
    const left=cross[i-1]+84;
    const right=cross[i]?cross[i]-84:W-12;
    const y=top?201:417;
    if(right-left>45) v+=garden(left,right,y);
  }
  function garden(left,right,y){
    const width=right-left;
    let s=box(left,y+4,width,84,"#b19676",14)+box(left,y,width,83,"#fff7cf",14)+box(left+4,y+4,width-8,74,"#9ad458",12);
    for(let x=left+14;x<right-12;x+=25)s+=use("flower",x,y+15,.65);
    for(let x=left+15;x<right-44;x+=73)s+=use("bush",x,y+73,Math.min(.79,(right-x-5)/100));
    for(let x=left+26;x<right-10;x+=38)s+=use("flower",x,y+62,.73);
    s+=use("tree",left+width*.26,y+60,.66)+use("tree",right-width*.22,y+60,.59);
    if(width>255)s+=use("bench",(left+right)/2,y+51,.86);
    return s;
  }
  for(let x=12;x<W;x+=56){
    if(!cross.some(c=>Math.abs(c-x-14)<83))v+=box(x,354,28,4,"#e1ecf3",2);
  }
  for(const c of cross){
    v+=box(c-65,292,130,12,"#f7d9aa")+box(c-65,409,130,10,"#f7d9aa");
    for(const y of [280,416])v+=box(c-56,y,112,11,"#ffcf4b",2)+box(c-56,y,112,11,"url(#ridges)");
    for(let i=0;i<9;i++)v+=box(c-50,305+i*11.85,100,7.8,"#f7f4df",1.7);
    v+=box(c-76,361,5,42,"#edefdf",1)+box(c+71,307,5,43,"#edefdf",1);
    v+=use("signal",c-67,285,.92,'class="light"')+use("signal",c+67,435,.88,'class="light"');
  }
  return v;
}

const $=id=>document.getElementById(id);
const chapters=routes(), lastChapter=chapters.length;
const gameSave="bdo.okulyolu.v1";
const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
const seconds=n=>String(Math.floor(Math.ceil(n)/60)).padStart(2,"0")+":"+String(Math.ceil(n)%60).padStart(2,"0");
const svgUse=(name,x,y,scale=1)=>'<use href="#'+name+'" transform="translate('+x+' '+y+') scale('+scale+')"/>';
let done=0,level=1,back=false,mode="prep",pack=false,coat=false,sound=true,audio;
let map,section,side,from,to,totalSeconds,time,obstacles=[],cars=[],stride,travel,redAt,planned=false;
let centre,elapsed=0,view=1120,camera=0,player={x:110,y:245},dog=null,notice=null;
let lastTime=0,paused=false,pressed=new Set(),pointers=new Map(),destination=null,action=null;
const roadSpeed=202, walkSpeed=153, yBase=[245,469], reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const byName={puddle:"Su birikintisi",bike:"Park edilmiş bisiklet",crate:"Meyve kasası",barrier:"Çalışma alanı",cone:"Trafik konisi",ball:"Top",dog:"Köpek"};
const sizes={puddle:43,bike:40,crate:25,barrier:37,cone:17,ball:15};
const keyList=[["ArrowUp","KeyW"],["ArrowRight","KeyD"],["ArrowDown","KeyS"],["ArrowLeft","KeyA"]];
function textOf(id,value){if($(id).textContent!==value)$(id).textContent=value}
function restore(){
  try{
    const saved=JSON.parse(localStorage.getItem(gameSave)||"{}");
    if(Number.isInteger(saved.done))done=clamp(saved.done,0,lastChapter);
    level=done===lastChapter?1:done+1;
    back=saved.homeward===level && done<lastChapter;
    sound=saved.sound!==false;
  }catch{}
}
let homeward=0;
function save(){
  try{localStorage.setItem(gameSave,JSON.stringify({done,homeward,sound}))}catch{}
}
function wake(){if(window.familyMuted)return;
  if(!sound)return;
  try{
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!audio && Context)audio=new Context();
    if(audio && audio.state==="suspended")audio.resume().catch(()=>{});
  }catch{}
}
function tune(notes,spacing=.12){if(window.familyMuted)return;
  if(!sound||!audio||audio.state!=="running")return;
  notes.forEach((hz,i)=>{
    const t=audio.currentTime+i*spacing,o=audio.createOscillator(),g=audio.createGain();
    o.type="sine";o.frequency.value=hz;g.gain.setValueAtTime(.001,t);
    g.gain.exponentialRampToValueAtTime(.11,t+.018);g.gain.exponentialRampToValueAtTime(.001,t+.26);
    o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.29);
  });
}
function soundIcon(){
  $("speaker").setAttribute("href",sound?"#soundOn":"#soundOff");
  $("audio").title=sound?"Sesi kapat":"Sesi aç";$("audio").setAttribute("aria-label",$("audio").title);
}
function resize(){
  const b=$("stageBox").getBoundingClientRect();
  if(!b.width||!b.height)return;
  view=Math.max(330,536*b.width/b.height);
  const visible=Math.min(map.width,view);
  $("town").setAttribute("viewBox","0 0 "+visible+" 536");
  $("town").style.width=(visible/view*100)+"%";
  $("town").style.marginInline="auto";
  $("stageBox").style.background="#c1eafe";
  paintPlayer();
}
function clearInput(){
  pressed.clear();pointers.clear();destination=null;
  for(const b of document.querySelectorAll(".dir"))b.classList.remove("held");
}
function planLeg(){
  side=section%2;
  from=map.stops[section+(back?1:0)];
  to=map.stops[section+(back?0:1)];
  centre=yBase[side];
}
function crossNext(){return back?section>0:section<map.crossings.length}
function atCross(){return crossNext() && Math.abs(to-player.x)<=58}
function say(head,detail,delay=1.45){notice={head,detail,delay}}
function syncClothes(){
  $("player").style.setProperty("--coat",coat?"inline":"none");
  $("player").style.setProperty("--pack",pack?"inline":"none");
  $("jacketButton").setAttribute("aria-pressed",coat);
  $("satchelButton").setAttribute("aria-pressed",pack);
  $("depart").disabled=!(coat&&pack);
  textOf("readyText",coat&&pack?"Hazırsın. Haydi okula!":coat?"Şimdi çantanı al.":pack?"Montunu da giy.":"Montunu giy, çantanı al.");
}
function clothing(what){
  if(mode!=="prep"||paused)return;
  wake();
  if(what==="coat")coat=!coat;else pack=!pack;
  syncClothes();tune(coat&&pack?[587,784,988]:[494,659]);
}
function createHazards(items){
  obstacles=items.map(([kind,part,f,lane],i)=>{
    const start=map.stops[part],end=map.stops[part+1],x=start+f*(end-start),base=yBase[part%2];
    const pos=back?-lane:lane, y=base+pos*23;
    return {kind,part,x,y,lane:pos,x0:x,y0:y,phase:i*1.8,calm:false,radius:kind==="dog"?(level<6?40:43):sizes[kind]};
  });
  $("objects").innerHTML=obstacles.map(o=>{
    const halo=o.kind==="dog"?'<ellipse class="halo" rx="'+o.radius+'" ry="'+o.radius+'" fill="#ffb32e" fill-opacity=".27" stroke="#bd541b" stroke-width="2.8" stroke-dasharray="6 5"/><ellipse rx="25" ry="5.5" fill="#845540" opacity=".25"/>':"";
    return '<g>'+halo+'<g class="figure">'+svgUse(o.kind,0,0)+'</g></g>';
  }).join("");
  obstacles.forEach((o,i)=>{
    o.el=$("objects").children[i];o.halo=o.el.querySelector(".halo");o.body=o.el.querySelector(".figure");
    if(o.kind==="dog")o.body.setAttribute("transform",back?"scale(1 1)":"scale(-1 1)");
    paintObject(o);
  });
}
function paintObject(o){
  o.el.setAttribute("transform","translate("+o.x.toFixed(1)+" "+o.y.toFixed(1)+")");
}


function makeCars(){
  stride=map.crossings[1]-map.crossings[0];
  travel=0;redAt=0;planned=false;
  cars=[];
  for(const dir of [-1,1]){
    for(let i=-1;i<=map.crossings.length;i++)cars.push({dir,i});
  }
  const colours=["#f15b49","#2e93ed","#fb8756","#14b9b0"];
  $("traffic").innerHTML=cars.map(({dir,i})=>{
    const bus=dir===-1 && i%3===0;
    const colour=colours[(i+(dir>0?1:2)+4)%4];
    return '<g color="'+colour+'"><g transform="scale('+dir*.8+' .8)"><use href="#'+(bus?'bus':'car')+'"/></g></g>';
  }).join("");
  cars.forEach((c,i)=>c.el=$("traffic").children[i]);
  moveCars(0);
}
function moveCars(dt){
  const remain=redAt-travel;
  if(!planned)travel+=dt*roadSpeed;
  else if(remain>0)travel=Math.min(redAt,travel+dt*Math.min(roadSpeed,30+Math.sqrt(remain)*18));
  const span=(map.crossings.length+2)*stride;
  for(const c of cars){
    const x=map.crossings[0]-stride+(((c.i+1)*stride+c.dir*(travel-142))%span+span)%span;
    c.el.setAttribute("transform","translate("+x.toFixed(1)+" "+(c.dir>0?403:347)+")");
  }
}
function lights(enabled){
  $("street").style.cssText=enabled?"--go:#2fea86;--goMark:#0c493a;--stop:#48556b;--stopMark:#687892":"";
}
let calmLeg=true, morningBonus=0;
function buildLeg(index,home,prepare){
  calmLeg=true;
  if(!home && !prepare)window.BinOyun?.start(index);
  level=index;back=home;mode=prepare?"prep":"walk";
  const [name,count,budget,items]=chapters[level-1];
  map=neighbourhood(count);
  section=back?count:0;
  planLeg();
  time=totalSeconds=budget;elapsed=0;notice=null;dog=null;clearInput();pack=coat=!prepare;
  player={x:from,y:centre};syncClothes();
  $("face").setAttribute("transform",back?"scale(-1 1)":"scale(1 1)");
  $("player").classList.remove("walk");
  $("prep").hidden=!prepare;$("drive").hidden=prepare;$("pause").disabled=prepare;
  $("town").setAttribute("aria-label",name+". "+(back?"Okuldan eve":"Evden okula")+". "+count+" yaya geçidi.");
  $("town").classList.toggle("autumn",level===5||level===9||level===11);
  $("street").innerHTML=drawStreet(map,back,level);
  $("dilanAtSchool").setAttribute("transform","translate("+(map.width-97)+" 185) scale(.78)");
  $("dilanAtSchool").setAttribute("visibility",home?"visible":"hidden");
  if(home)say("Dilan öğretmen seni okuldan uğurladı","Geçitleri kullanarak eve dön.",6);
  $("effect").innerHTML="";lights(false);makeCars();createHazards(items);
  textOf("stage","Bölüm "+level+" / "+lastChapter);textOf("district",name);
  textOf("keys",prepare?"Hazırlanmak için montu ve çantayı seç.":"Ok tuşları veya WASD ile yürü. Boşlukla yolu kontrol et ve geç.");
  resize();guide();hud();lastTime=performance.now();
}
function guide(){
  const dir=back?-1:1,sign=side?-1:1;
  const dy=side?441:272;
  let way="";
  const row=centre+4;
  if(crossNext()){
    way='<g transform="translate('+to+' '+dy+') scale(1 '+sign+')"><ellipse rx="41" ry="13" fill="#00956e" opacity=".18"/><g class="floaty">'+svgUse("gateArrow",0,-1)+svgUse("gateArrow",0,-16,.82)+'</g></g>';
  }else{
    way='<ellipse cx="'+to+'" cy="238" rx="39" ry="13" fill="#5cdea4" fill-opacity=".45" stroke="#00816e" stroke-width="3" stroke-dasharray="6 4"/><g transform="translate('+to+' 199)"><g class="floaty">'+svgUse("gateArrow",0,10)+'</g></g>';
  }
  for(let x=from+dir*78;Math.abs(x-from)<Math.abs(to-from)-45;x+=dir*70){
    if(obstacles.some(o=>o.part===section&&Math.abs(o.x0-x)<52))continue;
    way+='<g transform="translate('+x+' '+row+') rotate('+(-dir*90)+')">'+svgUse("gateArrow",0,0,.66)+'</g>';
  }
  if(mode==="prep")way+='<ellipse cx="'+(map.width-110)+'" cy="237" rx="39" ry="12" fill="#44c593" fill-opacity=".35" stroke="#17896e" stroke-width="3" stroke-dasharray="6 4"/>';
  $("guide").innerHTML=way;
}
function paintPlayer(){
  const visible=Math.min(view,map.width);
  camera=clamp(player.x-visible*(back ? .64 : .36),0,map.width-visible);
  $("world").setAttribute("transform","translate("+(-camera).toFixed(1)+" 0)");
  $("player").setAttribute("transform","translate("+player.x.toFixed(1)+" "+player.y.toFixed(1)+")");
}
function face(d){$("face").setAttribute("transform",d<0?"scale(-1 1)":"scale(1 1)")}
function begin(){
  if(mode!=="prep"||!coat||!pack||paused)return;
  wake();buildLeg(level,false,false);tune([440,554,659,880]);
}


function hud(){
  const inControl=["check","ready","pass"].includes(mode) || (mode==="walk" && atCross());
  const left=seconds(time);
  textOf("time",left);
  $("timer").classList.toggle("wait",inControl);
  $("timer").classList.toggle("low",time<=10&&!inControl);
  textOf("phase",inControl?"Süre durdu":back?"Eve dönüş":mode==="prep"?"Sabah":"Okul yolu");
  $("journey").hidden=!!dog;$("chase").hidden=!dog;
  const p=clamp((player.x-110)/(map.width-220),0,1);
  $("outward").style.width=(back?100:100*p)+"%";$("inward").style.width=(back?100*(1-p):0)+"%";
  if(mode==="prep")return;
  let heading=back?"Eve dön":"Okula git",help="",label="Geçide yaklaş";
  const direction=back?"sola":"sağa",verb=side?"yukarı":"aşağı";
  let enabled=false;
  if(dog){
    const left=Math.max(0,dog.limit-dog.age);
    $("escape").value=Math.min(100,100*dog.age/dog.limit);
    textOf("dogTime",(Math.ceil(left*10)/10).toFixed(1).replace(".",",")+" sn");
    heading="Köpek peşinde!";label="Kaldırımda kal";
    help=atCross()?"Güvenli yerdesin. Geçitte bekle.":"Kaldırımda kal, "+direction+" doğru uzaklaş.";
  }else if(mode==="check"){
    heading=elapsed<.6?"Sola bak.":elapsed<1.2?"Sağa bak.":elapsed<1.8?"Tekrar sola bak.":"Araçların durmasını bekle.";
    help="Işık kırmızı. Kaldırımda bekle, süre durdu.";label="Bekle";
  }else if(mode==="ready"){
    heading="Yeşil yandı, araçlar durdu!";
    help="Şimdi yaya geçidinden "+verb+" geç.";label="Karşıya geç";enabled=true;
  }else if(mode==="pass"){
    heading="Çizgilerin üstünde yürü.";help="Karşı kaldırıma kadar geçitte kal.";label="Geçiyorsun";
  }else if(atCross()){
    heading="Geçitte dur, yolu kontrol et.";
    help="Önce sola, sonra sağa, tekrar sola bak.";label="Yolu kontrol et";enabled=true;
  }else if(notice){
    heading=notice.head;help=notice.detail;
  }else if(crossNext()){
    const next=obstacles.filter(o=>o.part===section&&!o.calm&&(to-from)*(o.x-player.x)>-25*Math.abs(to-from)).sort((a,b)=>Math.abs(a.x-player.x)-Math.abs(b.x-player.x))[0];
    heading=(back?"Eve dönüş":"Okul yolu")+" · "+(back?map.crossings.length-section+1:section+1)+". geçit";
    help="Kaldırımda "+direction+" yürü, çizgili geçitte dur.";
    if(next && Math.abs(next.x-player.x)<185){
      const lane=next.lane===1?"üst":"alt";
      heading=next.kind==="dog"?"Köpeğe fazla yaklaşma!":next.kind==="ball"?"Topun peşinden yola çıkma!":byName[next.kind]+" var.";
      help=next.kind==="ball"?"Topun geçmesini bekle ya da etrafından dolaş.":"Kaldırımın "+lane+" tarafından geç.";
    }
  }else{
    heading=back?"Evin göründü!":"Okul göründü!";
    help=(back?"Eve":"Okula")+" varmak için kaldırımda "+direction+" yürü.";label=back?"Eve yürü":"Okula yürü";
  }
  textOf("instruction",heading);textOf("tip",help);textOf("crossText",label);
  $("cross").disabled=!enabled;
}
function crossingAction(){
  if(paused||dog)return;
  if(mode==="walk" && atCross()){
    clearInput();mode="check";elapsed=0;planned=true;notice=null;
    redAt=Math.ceil(travel/stride)*stride;
    player.startX=player.x;player.startY=player.y;
    $("guide").innerHTML="";tune([440]);hud();
  }else if(mode==="ready"){
    clearInput();mode="pass";elapsed=0;tune([740,988]);hud();
  }else if(mode==="walk"){
    say("Önce yaya geçidine yaklaş.","Kaldırımda kal ve yeşil işaretleri izle.");
  }
}
function stepCrossing(dt){
  elapsed+=dt;
  const curb=side?437:278;
  if(mode==="check"){
    const k=clamp(elapsed/.48,0,1);
    player.x=player.startX+(to-player.startX)*k;
    player.y=player.startY+(curb-player.startY)*k;
    face((elapsed>=.6 && elapsed<1.2 ? 1 : -1) * (side ? 1 : -1));
    $("player").classList.toggle("walk",k<1);
    if(elapsed>=1.8 && travel>=redAt){
      mode="ready";lights(true);tune([660,880]);
    }
  }else if(mode==="pass"){
    const k=clamp(elapsed/1.42,0,1);
    player.y=curb+(yBase[1-side]-curb)*k;
    player.x=to;
    $("player").classList.add("walk");
    if(k>=1){
      section+=back?-1:1;planLeg();mode="walk";face(back?-1:1);
      lights(false);planned=false;notice=null;clearInput();guide();tune([659,784]);
    }
  }
}
function startChase(o){
  calmLeg=false;
  dog=o;
  o.halo.style.display="none";o.body.firstElementChild.classList.add("runDog");
  o.age=0;o.limit=level<6?3.5:level<10?4:4.5;
  o.el.insertAdjacentHTML("beforeend",'<g class="alert"><circle cy="-65" r="12" fill="#f26043" stroke="white" stroke-width="2"/><path d="M0-72v8m0 4v1" stroke="white" stroke-width="3.5" stroke-linecap="round"/></g>');
  $("objects").append(o.el);tune([294,247,294],.14);
}
function endChase(caught){
  const o=dog;o.calm=true;o.x=o.x0;o.y=o.y0;
  o.el.querySelector(".alert").remove();o.body.firstElementChild.classList.remove("runDog");
  o.body.setAttribute("transform",back?"scale(-1 1)":"scale(1 1)");
  o.el.insertAdjacentHTML("beforeend",'<text x="14" y="-50" font-weight="900" font-size="18" fill="#2a496b" stroke="#fff" stroke-width="4" paint-order="stroke">Zz</text>');
  paintObject(o);dog=null;
  if(caught){
    player.x=from;player.y=centre;clearInput();
    say("Köpek sana yetişti.","Güvenli noktadasın. Köpek uyudu, devam edebilirsin.",2.2);tune([392,330]);
  }else{
    say("Köpek peşini bıraktı!","Kaldırımdan yürümeye devam et.");tune([523,659,784]);
  }
}
function updateDog(dt){
  if(!dog){
    const o=obstacles.find(o=>o.kind==="dog"&&o.part===section&&!o.calm&&Math.hypot(o.x-player.x,o.y-player.y)<=o.radius);
    if(o)startChase(o);
    return;
  }
  const d=dog;d.age+=dt;
  if(d.age>=d.limit){endChase(false);return}
  const dx=player.x-d.x,dy=player.y-d.y;
  const r=Math.hypot(dx,dy);
  d.body.setAttribute("transform",dx>0?"scale(1 1)":"scale(-1 1)");
  // The dog stays on this pavement. A child waiting at either crossing is safe.
  if(d.age<.95)return;
  const safe=Math.abs(player.x-to)<60 || Math.abs(player.x-from)<60;
  if(!safe && r<19){endChase(true);return}
  const advance=Math.min(Math.max(0,r-(safe?62:0)),dt*(80+level*2))/Math.max(r,1);
  d.x+=dx*advance;d.y+=dy*advance;paintObject(d);
}


function directions(){
  return keyList.map((codes,i)=>codes.some(k=>pressed.has(k))||Array.from(pointers.values()).includes(i));
}
function updateWalk(dt){
  const [up,right,down,left]=directions();
  const bounds=[section===0?41:map.stops[section]-56,section===map.crossings.length?map.width-41:map.stops[section+1]+56];
  let dx=Number(right)-Number(left),dy=Number(down)-Number(up);
  if(!dx&&!dy&&destination){
    dx=destination.x-player.x;dy=destination.y-player.y;
    if(Math.hypot(dx,dy)<4){destination=null;dx=dy=0}
  }
  const length=Math.hypot(dx,dy)||1;
  const step=walkSpeed*dt/length;
  let x=clamp(player.x+dx*step,bounds[0],bounds[1]),y=clamp(player.y+dy*step,centre-33,centre+33);
  if(crossNext())x=back?Math.max(to,x):Math.min(to,x);
  if(!dog && !atCross() && ((dy>0&&!side&&y>=centre+33)||(dy<0&&side&&y<=centre-33))){
    say("Kaldırımda kal.","Yolu sadece çizgili yaya geçidinden geç.");
  }
  for(const o of obstacles){
    if(o.part!==section||o.kind==="dog")continue;
    const hit=(px,py)=>Math.abs(o.x-px)<o.radius+11 && Math.abs(o.y-py)<(o.kind==="ball"?18:29);
    if(o.kind==="ball" && hit(player.x,player.y))continue;
    if(hit(x,player.y))x=player.x;
    if(hit(x,y))y=player.y;
  }
  if(Math.abs(dx)>.01)face(dx);
  const moved=Math.hypot(player.x-x,player.y-y)>.001;
  if(!moved)destination=null;
  $("player").classList.toggle("walk",moved);
  player.x=x;player.y=y;
  updateDog(dt);
  if(!crossNext() && Math.abs(player.x-to)<38 && !dog)arrive();
}
function animate(dt){
  if(mode==="walk" && !atCross()){
    time=Math.max(0,time-dt);
    if(time<=0){timeout();return}
  }
  if(notice && (notice.delay-=dt)<=0)notice=null;
  for(const o of obstacles){
    if(o.kind==="ball"){
      o.phase+=dt*1.6;o.y=yBase[o.part%2]+27*Math.sin(o.phase);
      paintObject(o);
    }
  }
  moveCars(dt);
  if(mode==="walk")updateWalk(dt);else stepCrossing(dt);
}
function frame(now){
  const elapsedMs=Math.max(0,now-lastTime);lastTime=now;
  if(!paused&&mode!=="prep"){
    let dt=Math.min(.25,elapsedMs/1000);
    while(dt>0 && !paused){
      const tick=Math.min(1/45,dt);
      animate(tick);dt-=tick;
    }
    paintPlayer();hud();
  }
  requestAnimationFrame(frame);
}
function openPanel(title,body,button,callback,canResume=false){
  clearInput();paused=true;action=callback;
  $("player").classList.remove("walk");
  textOf("chapter","Bölüm "+level+" · "+chapters[level-1][0]);
  textOf("dialogTitle",title);$("details").innerHTML=body;textOf("primary",button);
  $("exit").hidden=!canResume;
  if(!$("modal").open)$("modal").showModal();
  $("primary").focus({preventScroll:true});
}
function closePanel(){
  if($("modal").open)$("modal").close();
  action=null;paused=false;clearInput();lastTime=performance.now();
}
function timeout(){
  tune([494,392,330]);
  const home=back;
  openPanel(home?"Dönüş süresi doldu":"Zil çaldı!",home?"Okulun kapısından yeniden başla. Eve dönerken de geçitleri kullan.":"Bir kez daha deneyelim. İşaretleri takip et. Geçitte yolu kontrol ederken süre durur.",home?"Dönüşü tekrar dene":"Yolu tekrar dene",()=>buildLeg(level,home,false));
}
function arrive(){
  const badge='<svg class="ic award" aria-hidden="true"><use href="#star"/></svg>';
  if(!back){
    morningBonus=Number(calmLeg);
    try{sessionStorage.setItem("bdo.morning",String(morningBonus))}catch{}
    if(level===done+1){homeward=level;save()}
    tune([660,880,660,880],.21);
    $("dilanAtSchool").setAttribute("visibility","visible");
    const welcomeArt='<svg aria-hidden="true" width="170" height="116" viewBox="-114 -153 228 163" style="display:block;margin:auto"><use href="#school"/><use href="#dilan" transform="translate(13 8) scale(.78)"/></svg>';
    openPanel("Zilden önce yetiştin!",welcomeArt+"<p>Dilan Öğretmen seni okul girişinde karşıladı</p><p>Dersler bitti. Şimdi aynı kurallarla eve dön.</p>","Eve dön",()=>buildLeg(level,true,false));
    return;
  }
  window.BinOyun?.finish(morningBonus+Number(calmLeg));
  done=Math.max(done,level);
  if(homeward===level)homeward=0;
  save();tune([523,659,784,1047],.15);
  const finale=level===lastChapter;
  openPanel(finale?"Tebrikler, yol ustası!":"Eve güvenle döndün!",
    badge+(finale?"<p>13 bölümde de okula zamanında vardın ve eve döndün. Bütün yolları tamamladın!</p>":"<p>"+map.crossings.length*2+" kez yaya geçidini kullandın.</p><p>Sırada <strong>"+chapters[level][0]+"</strong> var.</p>"),
    finale?"Yeniden oyna":"Sonraki bölüm",()=>buildLeg(finale?1:level+1,false,true));
}
function pause(){
  if(paused||mode==="prep")return;
  openPanel("Mola zamanı","Kalan süren "+seconds(time)+". Hazır olduğunda kaldığın yerden devam edebilirsin.","Devam et",null,true);
}
function help(){
  if(paused)return;
  openPanel("Nasıl oynanır?",'<ol><li>Montunu giy, çantanı al ve yola çık.</li><li>Yön tuşları, WASD veya ekrandaki düğmelerle kaldırımda yürü. Yürümek istediğin noktaya da dokunabilirsin.</li><li>Geçitte dur. “Yolu kontrol et” ile sola, sağa, tekrar sola bak. Yeşil yanıp araçlar durunca “Karşıya geç”i seç. İkisi için de boşluk tuşunu kullanabilirsin.</li><li>Köpeğin kesik çizgili alanından uzak dur. Peşine düşerse çubuk dolana kadar kaldırımda uzaklaş. Geçidin başında güvendesin.</li><li>Okula zamanında var. Dersler bitince aynı kurallarla eve dön.</li></ol>',"Anladım",null,true);
}


function levelList(){
  if(paused)return;
  const choices=chapters.map(([name],i)=>'<button data-level="'+(i+1)+'" aria-label="'+(i+1)+'. bölüm, '+name+'" '+(level===i+1?'aria-current="step" ':'')+(i>done?'disabled':'')+'>'+(i+1)+(i<done?'<svg class="ic" aria-hidden="true"><use href="#star"/></svg>':'')+'</button>').join("");
  openPanel("13 bölüm","<p>Her gidiş dönüşte yeni bir bölüm açılır. Bir bölüm seçersen o bölümün başına dönersin.</p><div class=\"selection\">"+choices+"</div>","Oyuna dön",null,true);
}
$("details").addEventListener("click",event=>{
  const b=event.target.closest("[data-level]");
  if(!b || b.disabled)return;
  const n=Number(b.dataset.level);
  closePanel();buildLeg(n,false,true);
});
$("audio").onclick=()=>{sound=!sound;soundIcon();save();if(sound){wake();tune([659])}};
$("jacketButton").onclick=()=>clothing("coat");
$("satchelButton").onclick=()=>clothing("pack");
$("depart").onclick=begin;
$("pause").onclick=pause;
$("levels").onclick=levelList;
$("how").onclick=help;
$("cross").onclick=crossingAction;
$("primary").onclick=()=>{const callback=action;closePanel();if(callback)callback()};
$("exit").onclick=closePanel;
$("modal").addEventListener("cancel",e=>{e.preventDefault();if(!$("exit").hidden)closePanel()});
function aim(i){
  destination=null;
  if(!dog && ((side===0&&i===2)||(side===1&&i===0)) && (mode==="ready" || (atCross()&&mode==="walk"&&Math.abs(player.y-centre)>=29)))crossingAction();
}
document.addEventListener("keydown",e=>{
  if(paused||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==="Escape"||e.code==="KeyP"){if(!e.repeat)pause();return}
  if(mode==="prep"){
    if(e.repeat)return;
    if(e.code==="Digit1")clothing("coat");
    if(e.code==="Digit2")clothing("pack");
    if(e.code==="Enter" && e.target===document.body)begin();
    return;
  }
  const i=keyList.findIndex(pair=>pair.includes(e.code));
  if(i>=0){
    e.preventDefault();
    if(!e.repeat){aim(i);pressed.add(e.code)}
  }else if(e.code==="Space"||e.code==="KeyE"){
    if(e.code==="Space"&&e.target.matches("button:focus-visible:not(#cross):not(.dir)"))return;
    e.preventDefault();if(!e.repeat)crossingAction();
  }
});
document.addEventListener("keyup",e=>pressed.delete(e.code));
function syncPad(){
  const on=directions();
  document.querySelectorAll(".dir").forEach((b,i)=>b.classList.toggle("held",on[i]));
}
$("stick").addEventListener("pointerdown",e=>{
  const b=e.target.closest("button");
  if(!b||paused)return;
  e.preventDefault();wake();$("stick").setPointerCapture(e.pointerId);
  aim(+b.dataset.i);pointers.set(e.pointerId,+b.dataset.i);syncPad();
});
$("stick").addEventListener("pointermove",e=>{
  if(!pointers.has(e.pointerId))return;
  const b=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-i]");
  if(b&&+b.dataset.i!==pointers.get(e.pointerId)){aim(+b.dataset.i);pointers.set(e.pointerId,+b.dataset.i);syncPad()}
});
for(const name of ["pointerup","lostpointercapture","pointercancel"]){
  $("stick").addEventListener(name,e=>{pointers.delete(e.pointerId);syncPad()});
}
$("town").addEventListener("pointerdown",e=>{
  if(paused||mode==="prep")return;
  wake();
  const rect=$("town").getBoundingClientRect();
  const x=camera+(e.clientX-rect.left)*Math.min(view,map.width)/rect.width;
  const y=(e.clientY-rect.top)*536/rect.height;
  if(crossNext()&&Math.abs(x-to)<75 && atCross() && !dog && (mode==="ready"||mode==="walk")){
    crossingAction();return;
  }
  if(mode!=="walk")return;
  destination={x,y:clamp(y,centre-33,centre+33)};
  if(crossNext() && Math.abs(x-to)<75)destination={x:to,y:centre};
});
window.addEventListener("blur",()=>{clearInput();pause()});
document.addEventListener("visibilitychange",()=>{if(document.hidden){clearInput();pause()}});
window.addEventListener("resize",resize);
restore();soundIcon();
if(back){homeward=level;window.BinOyun?.resume(level);try{morningBonus=Number(sessionStorage.getItem("bdo.morning"))===1?1:0}catch{}}
buildLeg(level,back,!back);
if(back)openPanel("Okul çıkışı","Dilan öğretmen seni okuldan uğurladı. Dersler bitti. Geçitleri kullanarak Ömer Ali’yi eve götür.","Eve dön",null);
requestAnimationFrame(frame);
})();
</script>
</body>
</html>`;
