import {discoveryHead,explore} from "./oyun-kesif.js";
import {withCharacter} from "./omer-ali-karakterleri.js";
import {gameGuide} from "./oyun-rehberleri.js";
import {appHead,sharePanel,installPanel,legalLink} from "./oyun-uygulama.js";
const shared = String.raw`(function(){
"use strict";
const mount=document.getElementById("oyun-kulubu");
const root=mount.attachShadow({mode:"open"});
const $=s=>root.querySelector(s);
const els=s=>Array.from(root.querySelectorAll(s));
const safe=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function api(op,data={}){
 let res;
 try{res=await fetch("/api/oyun/"+op,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)})}catch{throw Error("İnternet bağlantını kontrol et.")}
 const answer=await res.json();
 if(!res.ok)throw Error(answer.error||"Tekrar dene.");
 return answer;
}
const style='<style>'+":host{display:block;box-sizing:border-box;color:#182a4e;font:16px/1.45 system-ui,sans-serif;text-align:left;width:100%;margin:0 auto;user-select:text}\n*{box-sizing:border-box}h2,h3,p{margin:0}h2{font-size:clamp(23px,3.6vw,30px);line-height:1.17;letter-spacing:-1px;font-weight:900}h3{font-size:18px}\np,small{color:#526482}p{font-size:15px;margin:6px 0 12px}small{font-size:13px;display:block}\nsection{background:#fff;border:1px solid #d7e1f0;border-radius:24px;box-shadow:0 7px 0 #1b416218;padding:clamp(15px,3vw,26px)}\nbutton,input,select,textarea{font:inherit;border:1px solid #bccce3;border-radius:13px;color:inherit;background:white;padding:10px 12px;min-width:0}\nbutton{border:0;background:#eaf0fc;color:#233f81;cursor:pointer;font-weight:800;font-size:14px;min-height:43px;touch-action:manipulation}\nbutton:hover{filter:brightness(.95)}button:disabled{opacity:.6;cursor:wait}\nbutton[aria-pressed=true],.go{background:#253f83;color:white}.yellow{background:#ffca41;color:#202c55;box-shadow:0 3px #da902c}\n:focus-visible{outline:3px solid #3985d8;outline-offset:3px}\n.line{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}\n.tabs{display:flex;gap:5px;background:#edf2fd;border-radius:16px;padding:4px;flex:1;min-width:min(240px,100%)}\n.tabs button{flex:1;background:transparent;color:#32466a;padding:8px 4px}.tabs button[aria-pressed=true]{background:#fff;color:#1844a3;box-shadow:0 2px 4px #2b4b7b25}\nlabel{display:grid;gap:5px;font-size:15px;font-weight:750;margin:12px 0}input,textarea,select{width:100%;font-weight:500;font-size:16px}textarea{resize:vertical;min-height:80px}\n.notice{background:#fff6dd;border-radius:12px;padding:12px;color:#6d4510}\n.grid{display:grid;gap:18px;grid-template-columns:1fr 1fr;align-items:start}\n.pill{display:inline-block;padding:5px 10px;background:#deeee9;color:#06655b;border-radius:13px;font-size:13px;font-weight:800}\na{color:#264db3;font-weight:800}summary{cursor:pointer;font-weight:800;padding:12px 0}details{border-top:1px solid #dfe6f4;margin-top:14px}\n.row{display:flex;align-items:center;gap:10px;padding:12px 4px;border-bottom:1px solid #e3ebf7;font-size:15px;overflow-wrap:anywhere}.row strong{margin-left:auto;text-align:right}.row b{min-width:28px;text-align:center}\n.mine{background:#e6f8ef}.box{border-radius:15px;background:#f2f6ff;padding:14px;margin-top:12px;overflow-wrap:anywhere}\n.choices{display:flex;gap:7px;flex-wrap:wrap}.choices button{font-size:24px;min-width:46px;padding:6px}\n.badges{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}.locked{background:#edf0f5;color:#536382}\n[hidden]{display:none!important}\n@media(max-width:670px){.grid{grid-template-columns:1fr}.row{gap:4px;font-size:13px}.row strong{max-width:42%}.line>*{min-width:0}.tabs button{font-size:13px}}"+'</style>';
`;

const scoreUi = String.raw`const game=mount.dataset.game;
const nicknames=["Mavi Şimşek","Cesur Panda","Uçan Balık","Mini Kâşif","Gülen Güneş","Hızlı Kirpi","Neşeli Kedi","Zıp Zıp","Kaptan Bulut","Yıldız Tozu","Küçük Mucit","Süper Pati"];
const icons=["🐼","🦊","🐯","🐨","🐙","🐢","🐬","🦉"];
const rules={
 snake:["Her elma 10 puan. Her zorluğun listesi ayrı.",[10,"İlk Elma",100,"Elma Ustası"]],
 flight:["Havada en uzun süre kalan pilot öne geçer.",[100,"Bulut Gezgini",600,"Usta Pilot"]],
 rings:["Geçtiğin her halka bir puan kazandırır.",[1,"İlk Halka",20,"Gökyüzü Ustası"]],
 chase:["En ileri bölümü bitiren önde. Eşitlikte o bölümü kısa sürede bitiren kazanır.",[1000000,"Çaylak Polis",13000000,"Şehrin Kahramanı"]],
 mail:["Teslim ettiğin postalar her tur sonunda toplamına eklenir.",[3,"Mahalle Postacısı",100,"Süper Postacı"]],
 basket:["Tam maçta Oyuncu 1’in basketleri cihazın sıralama sonucudur. Oyuncu 2 misafir olarak oynar.",[3,"İlk Üçlük",8,"Pota Ustası"]],
 penalty:["Tamamlanan maçta Oyuncu 1’in attığı goller sıralamaya sayılır. İkinci oyuncu bu cihazda misafirdir.",[3,"Golcü",8,"Usta Golcü"]],
 memory:["Her tamamlanan bölüm 100 puan değerindedir. Sıralamada en ileri tamamladığın bölüm görünür. Hız veya deneme sayısı puanı değiştirmez.",[100,"İlk Eşleşme",1300,"Bahçe Gezgini"]],
 school:["Her tamamlanan bölüm 100 puan. Son bölümün gidişinde ve dönüşünde köpeklere fazla yaklaşmadan yürürsen her yol için 10 puan daha alırsın. Hız puan getirmez.",[100,"Güvenli Adımlar",1300,"Trafik Kahramanı"]]
};
const [info,badges]=rules[game], snake=game==="snake";
const metric=p=>game==="basket"&&p?p+" basket":game==="penalty"&&p?p+" gol":!p?"—":game==="flight"?(p/10).toFixed(1).replace(".",",")+" sn":game==="rings"?p+" halka":game==="mail"?p+" posta":game==="chase"?Math.floor(p/1000000)+". bölüm · "+((200000-p%1000000)/1000).toFixed(2).replace(".",",")+" sn":p+" puan";
const displayNick=n=>typeof n==="string"?n:(nicknames[n]||"");
const label=p=>icons[p.avatar]+" "+displayNick(p.nick)+" · "+p.code.toUpperCase();
root.innerHTML=style+'<section><div class="line"><h2>🏆 İlk 10 oyuncu</h2><button id="top">↑ Oyuna dön</button></div><p>'+info+'</p><div class="line"><div class="tabs"><button id="week">Bu hafta</button><button id="ever">Tüm zamanlar</button></div>'+(snake?'<select aria-label="Liste zorluğu" style="width:auto" id="mode"><option value="150">Kolay</option><option value="100" selected>Orta</option><option value="70">Zor</option></select>':'')+'</div><div id="rows" aria-live="polite"></div><small id="period"></small><div class="box"><div class="line"><b id="self">Kendi sonucum</b><button id="edit" class="yellow">Sıralamaya katıl</button></div><p id="best"></p><small>Gerçek adını ve iletişim bilgilerini istemiyoruz. Puan kaydı açıkken tur bilgileri tarayıcı koduyla tutulur. <a href="/bilgilendirme/#veriler">Hangi bilgiler işleniyor?</a></small><div id="profile" hidden><label>Oyuncu rumuzun<input id="nick" type="text" minlength="2" maxlength="24" placeholder="Örneğin AyGezgini" autocomplete="off" spellcheck="false" aria-describedby="nickWarning"></label><p id="nickWarning" class="notice"><strong>Rumuzun incelendikten sonra listede görünür. O zamana kadar listede “Oyuncu” yazar.</strong> Gerçek adını, soyadını, okulunu, adresini, telefon numaranı veya e-postanı yazma.</p><div class="choices">'+icons.map((v,i)=>'<button data-avatar="'+i+'" aria-label="'+["Panda","Tilki","Kaplan","Koala","Ahtapot","Kaplumbağa","Yunus","Baykuş"][i]+'">'+v+'</button>').join("")+'</div><p>Seçtiğin ad, avatar, kısa oyuncu kodu ve sonuçların tüm oyunlarda görünür. İstediğin zaman listelerden ayrılabilirsin.</p><div class="line"><button id="save" class="go">Katıl</button><button id="hide">Listelerden ayrıl</button></div></div><small id="note" role="status"></small></div><h3 style="margin-top:18px">Rozetlerim</h3><div id="badges" class="badges"></div><p id="target"></p><small>Üyelik yok. Oyuncu kodun bu tarayıcıda saklanır. Tarayıcı verilerini silersen yeni bir oyuncu olarak başlarsın.</small><button id="refresh" style="margin-top:12px">Listeyi yenile</button></section>';
let week=true,me=null,avatar=0,seq=0;
const key=()=>snake?"snake"+$("#mode").value:game;
const note=t=>$("#note").textContent=t;
function choose(a){avatar=a;els("[data-avatar]").forEach(btn=>btn.setAttribute("aria-pressed",Number(btn.dataset.avatar)===a))}
async function refresh(){
 const id=++seq;
 $("#week").setAttribute("aria-pressed",week);$("#ever").setAttribute("aria-pressed",!week);
 $("#period").textContent=week?"Her pazartesi Türkiye saatiyle gece yarısında yeni hafta başlar.":"Her oyuncu listede bir kez yer alır.";
 $("#rows").innerHTML="<p>Liste yükleniyor…</p>";
 try{
  const d=await api("board",{game:key(),week});
  if(id!==seq)return;
  me=d.me;
  $("#rows").innerHTML=d.rows.map((p,i)=>'<div class="row '+(p.mine?"mine":"")+'"><b>'+(['🥇','🥈','🥉'][i]||i+1)+'</b><span>'+safe(label(p))+(p.mine?' (Sen)':'')+'</span><strong>'+metric(p.points)+'</strong></div>').join("")||'<p class="box">Henüz sıralamaya giren yok.</p>';
  $("#self").textContent=me?.joined?label(me):"Sadece bana özel";
  $("#best").textContent=(week?"Bu hafta · ":"Tüm zamanlar · ")+metric(d.personal);
  $("#edit").textContent=me?.joined?"Profilim":"Sıralamaya katıl";
  $("#badges").innerHTML=[0,2].map(i=>'<span class="pill '+(d.best>=badges[i]?'':'locked')+'">'+(d.best>=badges[i]?'🏅 ':'🔒 ')+badges[i+1]+'</span>').join("");
  const next=d.best<badges[0]?0:d.best<badges[2]?2:-1;
  $("#target").textContent=next===-1?"İki rozeti de kazandın!":badges[next+1]+" için hedefin "+(game==="chase"?badges[next]/1e6+". bölümü bitirmek":game==="school"?badges[next]/100+". bölümü bitirmek":metric(badges[next]))+".";
 }catch(e){if(id===seq)$("#rows").innerHTML='<p class="notice">Liste yüklenemedi. Listeyi yenile düğmesiyle tekrar dene.</p>'}
}
$("#week").onclick=()=>{week=true;refresh()};$("#ever").onclick=()=>{week=false;refresh()};
$("#edit").onclick=()=>{
 const panel=$("#profile");panel.hidden=!panel.hidden;
 if(!panel.hidden){$("#nick").value=me?.nick==null?"":displayNick(me.nick);choose(me?.avatar??0);$("#hide").hidden=!me?.joined;$("#save").textContent=me?.joined?"Kaydet":"Katıl";panel.scrollIntoView({block:"nearest"})}
};
els("[data-avatar]").forEach(btn=>btn.onclick=()=>choose(+btn.dataset.avatar));
async function save(join){
 if(join && $("#nick").value.trim().length<2){note("En az iki karakterlik bir rumuz yaz.");$("#nick").focus();return}
 try{await pending;await api("profile",{game:key(),nick:$("#nick").value.trim(),avatar,join});$("#profile").hidden=true;note(join?"Profilin hazır. Turun bitince sonuç güncellenir.":"Sonuçların artık sadece sana görünüyor.");await refresh()}catch(e){note(e.message)}
}
$("#save").onclick=()=>save(true);$("#hide").onclick=()=>save(false);
$("#refresh").onclick=refresh;
$("#top").onclick=()=>{window.scrollTo(0,0);document.activeElement?.blur()};
if(snake){
 $("#mode").onchange=refresh;
 document.getElementById("difficulty").addEventListener("change",e=>{$("#mode").value=e.target.value;refresh()});
}
root.addEventListener("keydown",e=>e.stopPropagation());
let pending=Promise.resolve(),run=null;
const message=e=>{note(e.message);jump.textContent="🏆 Puan bilgisi ↓"};
window.BinOyun={
 start(level=1,speed=100){
  const active=snake?"snake"+speed:game;
  if(snake&&$("#mode").value!==String(speed)){$("#mode").value=speed;refresh()}
  note("");jump.textContent="🏆 İlk 10 ↓";
  const record=run={active};
  pending=pending.then(async()=>{
   const r=await api("start",{game:active,level});
   record.ticket=r.ticket;
   if(game==="school")try{sessionStorage.setItem("bdo.run",JSON.stringify({...record,level}))}catch{}
  }).catch(message);
 },
 resume(level){
   try{const saved=JSON.parse(sessionStorage.getItem("bdo.run"));if(saved?.level===level)run=saved}catch{}
 },
 finish(value){
  const record=run;run=null;
  if(!value)return;if(!record){note("Puan kaydı için bölüme evden başla.");return}
  pending=pending.then(async()=>{
   if(!record.ticket)return;
   await api("finish",{game:record.active,ticket:record.ticket,value});
   note("Sonucun kaydedildi.");jump.textContent="🏆 Sonucum ↓";await refresh();
  }).catch(message);
 }
};
const jump=document.createElement("button");
jump.type="button";jump.textContent="🏆 İlk 10 ↓";
jump.style.cssText="display:inline-flex;align-items:center;justify-content:center;background:#ffdc72;color:#233257;border:1px solid #d7a331;box-shadow:0 2px 0 #b67b19;font:800 14px system-ui;padding:6px 11px;border-radius:12px;cursor:pointer;min-height:36px;white-space:nowrap;width:auto;margin:5px auto";
jump.onclick=()=>{mount.scrollIntoView({block:"start"});refresh()};
const spot=document.querySelector(game==="school"?".notes":snake?".info":".top");
if(game==="school"){spot.prepend(jump);jump.style.margin="0";jump.style.minHeight="29px";jump.style.padding="2px 8px";jump.style.fontSize="13px";}else if(snake)spot.before(jump);else {spot.style.flexWrap="wrap";spot.append(jump)}
refresh();
})();`;

const ideaUi = String.raw`root.innerHTML=style+'<div class="grid"><section><span class="pill">Oyun atölyesi</span><h2 style="margin-top:10px">Hayalimdeki oyunu yap</h2><p>Bir oyun hayal et ve Ömer Ali’ye anlat. Belki sıradaki oyun senin fikrinden doğar!</p><form><label>Oyunun adı ne olsun?<input name="title" required minlength="2" maxlength="50" placeholder="Örneğin Bulut Postanesi"></label><label>Oyunda neler yapalım?<textarea name="story" required minlength="8" maxlength="340" placeholder="Uçan bisikletle bulutlara mektup götürelim."></textarea></label><label>Hangi eğlenceli engeller olsun?<textarea name="obstacles" required maxlength="190" placeholder="Rüzgâr bizi yavaşlatsın."></textarea></label><p class="notice">Sadece oyunu anlat. Adını, okulunu, adresini veya telefonunu yazma. <a href="/bilgilendirme/#veriler">Gönderince ne kaydedilir?</a></p><button class="yellow">💡 Fikrimi gönder</button><p id="answer" role="status"></p><small>Mesajını yalnızca site yöneticisi görür. Seçilirse oyuna verilen başlık ve aşama yayımlanır.</small></form></section><section><h2>Ömer Ali’nin seçtikleri</h2><p>Seçilen fikirleri buradan takip edebilirsin.</p><div id="cards" aria-live="polite">Yükleniyor…</div><div class="box"><h3>Bir fikir nasıl oyuna dönüşür?</h3><p>💡 Fikir seçildi</p><p>🛠️ Oyun hazırlanıyor</p><p>🎮 Oyun yayında</p></div></section></div>';
const form=$("form"),ans=$("#answer");
form.onsubmit=async e=>{
 e.preventDefault();const btn=$("form button");btn.disabled=true;ans.textContent="Gönderiliyor…";
 try{await api("idea",Object.fromEntries(new FormData(form)));form.reset();ans.textContent="Fikrin ulaştı! Seçilirse Ömer Ali’nin seçtiklerinde görebilirsin."}
 catch(e){ans.textContent=e.message}finally{btn.disabled=false}
};
api("selected").then(d=>$("#cards").innerHTML=d.items.map(item=>'<div class="box"><h3>'+safe(item.title)+'</h3><p>'+["","💡 Fikir seçildi","🛠️ Oyun hazırlanıyor","🎮 Oyun yayında"][item.status]+'</p>'+(item.status===3&&/^\/oyunlar\/[a-z0-9-]+\/$/.test(item.link)?'<a href="'+safe(item.link)+'">Oyunu aç →</a>':'')+'</div>').join("")||'<p class="notice">İlk seçimi bekliyoruz. Senin nasıl bir oyun fikrin var?</p>').catch(()=>$("#cards").textContent="Seçilen fikirler şu an yüklenemedi.");
})();`;

const manager = String.raw`root.innerHTML=style+'<section><h2>Fikir kutusu</h2><p>Bin Dolu Oyun · Yalnızca site yöneticisi</p><form><label>Yönetim anahtarı<input required type="password" autocomplete="off" minlength="48" maxlength="48"></label><button class="go">Fikirleri getir</button></form><p role="status"></p><div id="names"></div><div id="list"></div></section>';
const status=$("[role=status]");
async function update(fields={}){
 status.textContent="Yükleniyor…";
 try{
  const {items,names=[]}=await api("review",{...fields,key:$("input").value.trim()});
  status.textContent=items.length?"Özel metinleri yayımlama. Yalnızca kontrol ettiğin oyun başlığını yaz.":"Bekleyen veya seçilen fikir yok.";
  const pending=$("#names");pending.replaceChildren();
  if(names.length){const h=document.createElement("h3");h.textContent="İncelenecek rumuzlar";pending.append(h)}
  for(const nick of names){
   const row=document.createElement("p");row.textContent=nick+" ";
   for(const approve of [true,false]){const btn=document.createElement("button");btn.textContent=approve?"Onayla":"Gizli tut";btn.onclick=()=>update({reviewNick:nick,approve});row.append(btn)}
   pending.append(row);
  }
  $("#list").innerHTML=items.map(row=>'<article class="box" data-id="'+row.id+'"><small>'+new Date(row.created).toLocaleDateString("tr-TR")+'</small><h3>'+safe(row.title)+'</h3><p>'+safe(row.story)+'</p><p>Engeller · '+safe(row.obstacles)+'</p><label>Yayımlanacak oyun adı<input maxlength="50" value="'+safe(row.public_title)+'"></label><label>Aşama<select>'+["Özel · Beklemede","Fikir seçildi","Oyun hazırlanıyor","Oyun yayında"].map((s,i)=>'<option value="'+i+'" '+(i===row.status?"selected":"")+'>'+s+'</option>').join("")+'</select></label><label>Yayımdaki oyunun adresi<input placeholder="/oyunlar/yilan/" value="'+safe(row.link)+'"></label><div class="line"><button class="go">Kaydet</button><button class="del">Fikri sil</button></div><small role="alert"></small></article>').join("");
 }catch(e){status.textContent=e.message;$("#list").textContent="";$("#names").textContent=""}
}
$("form").onsubmit=e=>{e.preventDefault();update()};
$("#list").onclick=e=>{
 const card=e.target.closest("article");if(!card||e.target.tagName!=="BUTTON")return;
 const del=e.target.classList.contains("del");
 if(del&&!confirm("Fikir kalıcı olarak silinsin mi?"))return;
 const [title,link]=card.querySelectorAll("input");
 const stage=+card.querySelector("select").value;
 if(!del&&stage>0&&!title.value.trim()){card.querySelector("small[role]").textContent="Önce yayımlanacak başlığı yaz.";return}
 update({id:+card.dataset.id,label:title.value.trim(),status:del?-1:stage,link:link.value.trim()});
};
})();`;

const familyClient="function family(game){\n const settingsKey=\"bdo.family\",timeKey=\"bdo.day\";\n function read(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}\n let prefs=read(settingsKey);\n window.familyMuted=!!prefs.quiet;\n window.familyPrivate=!!prefs.privatePlay;\n const age={snake:6,flight:6,rings:7,chase:8,mail:7,school:7,memory:6,penalty:6,basket:6,paint:3,fire:3,robot:3,shops:6,space:7};\n function home(reason){location.replace(\"/?\"+reason+\"=1#aile\")}\n if(game){\n  if(+prefs.age&&age[game]>+prefs.age){home(\"yas\");return}\n  if(+prefs.age)document.addEventListener(\"DOMContentLoaded\",()=>{\n   for(const link of document.querySelectorAll(\"[data-min-age]\"))if(+link.dataset.minAge>+prefs.age)link.hidden=true;\n   for(const nav of document.querySelectorAll(\".benzer\"))if(!nav.querySelector(\"a:not([hidden])\"))nav.hidden=true;\n  });\n  if(+prefs.minutes){\n   let last=Date.now(),active=!document.hidden&&document.hasFocus();\n   function tick(){\n    const now=Date.now(),today=new Date().toDateString(),record=read(timeKey);\n    let ms=record.date===today?Number(record.ms)||0:0;\n    if(active){ms+=Math.min(5000,Math.max(0,now-last));try{localStorage.setItem(timeKey,JSON.stringify({date:today,ms}))}catch{}}\n    last=now;active=!document.hidden&&document.hasFocus();\n    if(ms>=prefs.minutes*60000)home(\"mola\");\n   }\n   tick();setInterval(tick,1000);for(const event of [\"focus\",\"blur\",\"pagehide\"])addEventListener(event,tick);document.addEventListener(\"visibilitychange\",tick);\n  }\n }else{\n  document.addEventListener(\"DOMContentLoaded\",()=>{\n   const form=document.querySelector(\"#familyForm\"),status=document.querySelector(\"#familyStatus\");\n   const cards=[...document.querySelectorAll(\"article.game-card\")];\n   const list=document.querySelector(\"#category-list\");\n   const search=document.querySelector(\"#ara\"),spot=document.querySelector(\".feature\");\n   document.querySelector(\".find\").hidden=false;\n   const plain=s=>s.toLocaleLowerCase(\"tr-TR\").normalize(\"NFD\").replace(/[\\u0300-\\u036f]/g,\"\").replace(/ı/g,\"i\").replace(/[^a-z0-9]+/g,\" \").trim();\n   const terms=cards.map(c=>plain([c.dataset.terms,c.dataset.category,c.innerText,c.querySelector(\"h3\").textContent,c.querySelector(\".player-badge\").textContent].join(\" \")));\n   const kinds=[\"İki kişilik\",...new Set(cards.map(card=>card.dataset.category))];\n   const selected=()=>{const value=new URLSearchParams(location.search).get(\"tur\");return kinds.includes(value)?value:\"\"};\n   function filter(){\n    const kind=selected(),words=plain(search.value).split(\" \").filter(w=>w&&![\"oyun\",\"oyunlari\",\"oyunu\",\"oyna\",\"ucretsiz\",\"reklamsiz\"].includes(w));\n    spot.hidden=!!+prefs.age&&+prefs.age<7;\n    cards.forEach((card,i)=>{card.hidden=(!!+prefs.age&&+card.dataset.age>+prefs.age)||(!!kind&&(kind===\"İki kişilik\"?card.dataset.two!==\"1\":card.dataset.category!==kind))||words.some(word=>!terms[i].includes(word))});\n    const count=cards.filter(card=>!card.hidden).length;\n    document.querySelector(\".count-badge\").textContent=count+\" oyun\";\n    document.querySelector(\"#category-empty\").hidden=count!==0;\n    for(const button of list.children)button.setAttribute(\"aria-pressed\",String(button.value===kind));\n   }\n   for(const kind of [\"\",...kinds]){\n    const button=document.createElement(\"button\");button.type=\"button\";button.value=kind;button.textContent=kind||\"Tümü\";\n    button.onclick=()=>{if(kind===selected())return;const url=new URL(location.href);if(kind)url.searchParams.set(\"tur\",kind);else url.searchParams.delete(\"tur\");history.pushState(null,\"\",url);filter()};\n    list.append(button);\n   }\n   search.addEventListener(\"input\",filter);\n   document.querySelector(\"#clear-filter\").onclick=()=>{search.value=\"\";list.firstElementChild.click();filter();search.focus()};\n   try{\n     const saved=JSON.parse(localStorage.getItem(\"bdo.uzay-kolonisi.v1\")||\"null\");\n     if(saved&&Number.isInteger(saved.level)&&saved.level>0&&saved.level<=13){\n      document.querySelector(\"#spot-link\").textContent=saved.level===13?\"Kolonimi gör →\":\"Devam et · \"+(saved.level+1)+\". bölüm\";\n     }\n   }catch{}\n   list.hidden=false;addEventListener(\"popstate\",filter);\n   function show(){\n    for(const name of [\"age\",\"minutes\"])form.elements[name].value=prefs[name]||0;\n    for(const name of [\"quiet\",\"privatePlay\"])form.elements[name].checked=!!prefs[name];\n    filter();\n   }\n   show();const params=new URLSearchParams(location.search);\n   if(params.has(\"mola\"))status.textContent=\"Bugünkü oyun süren doldu. Şimdi mola zamanı.\";\n   if(params.has(\"yas\"))status.textContent=\"Bu oyun seçilen yaş aralığının üzerinde.\";\n   form.onsubmit=e=>{\n    e.preventDefault();const f=form.elements;\n    const next={age:+f.age.value,minutes:+f.minutes.value,quiet:f.quiet.checked,privatePlay:f.privatePlay.checked};\n    try{localStorage.setItem(settingsKey,JSON.stringify(next));prefs=next;show();status.textContent=\"Aile ayarları kaydedildi.\"}catch{status.textContent=\"Tarayıcı ayarları kaydedemedi.\"}\n   };\n  });\n }\n addEventListener(\"storage\",e=>{if(e.key===settingsKey||e.key===null)location.reload()});\n addEventListener(\"pageshow\",e=>{if(e.persisted)location.reload()});\n}";
function familyScript(game){return "<script>("+familyClient+")("+JSON.stringify(game)+")</script>"}
function widget(script,game=""){
  return '<div id="oyun-kulubu" data-game="'+game+'" style="display:block;width:min('+(game?"820px,95%":"100%,1120px")+');margin:24px auto 44px;scroll-margin-top:16px"></div><script>'+(game?'if(!window.familyPrivate){'+shared+script+'}else{document.getElementById("oyun-kulubu").remove()}':shared+script)+'</script>';
}
export function withScores(html,game){
  html=discoveryHead(withCharacter(html,game),game);
  const widgetHtml=sharePanel+'<a href="/#aile" style="display:block;text-align:center;margin:12px;color:inherit">Aile ayarları</a>'+((game==="paint"||game==="fire"||game==="robot"||game==="shops"||game==="space")?"":widget(scoreUi,game))+installPanel+gameGuide(game).replace('</article>',()=>explore(game)+'</article>')+legalLink;
  // Mount after the controls, before any game initialization or checkpoint restore.
  return html.replace("<script>",()=>widgetHtml+"<script>").replace("</head>",()=>appHead+'<style>#oyun-rehberi{box-sizing:border-box;display:block;width:min(94%,820px);margin:28px auto;padding:clamp(16px,4vw,36px);border:1px solid #d8e2e9;border-radius:18px;background:#fff;color:#20354d;text-align:left;line-height:1.65;font-family:system-ui,sans-serif}#oyun-rehberi h2,#oyun-rehberi h3{color:#173454;margin:1em 0 .45em;line-height:1.25}#oyun-rehberi p{color:#20354d;margin:0 0 1em;font:16px/1.65 system-ui,sans-serif}#oyun-rehberi [hidden]{display:none!important}#oyun-rehberi a{color:#16558b;text-decoration:underline}</style>'+familyScript(game)+"</head>");
}
export function withIdeas(html){
  return html.replace("</head>",()=>appHead+familyScript("")+"</head>").replace('<a href="#nasil-yapiliyor">Nasıl yapıyoruz?</a>','<a href="#oyun-kulubu">Fikrini gönder</a>')
    .replace('<section id="aile"',()=>installPanel+'<section id="aile"')
    .replace('<form id="familyForm">',()=>'<p><a href="/ebeveyn-guveni/">Neden bu siteye güvenmeliyim?</a></p><form id="familyForm">')
    .replace('<footer>',()=>sharePanel+legalLink+'<footer>')
    .replace('<section class="process-section"',()=>widget(ideaUi)+'<section class="process-section"');
}
export const reviewPage='<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Fikir kutusu | Bin Dolu Oyun</title></head><body style="margin:auto;max-width:720px;padding:12px;background:#eef4ff">'+widget(manager)+'</body></html>';
