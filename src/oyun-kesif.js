import {renderGamePortal} from './game-portal.js';
import {appHead,sharePanel,installPanel,legalLink} from './oyun-uygulama.js';

const origin="https://bindoluoyun.com";
const games={
 space:{"name":"Uzay Kolonisi","age":7,"path":"/oyunlar/uzay-kolonisi/"},
 "snake": {
  "path": "/oyunlar/yilan/",
  "name": "Yılan Oyunu",
  "age": 6
 },
 "flight": {
  "path": "/oyunlar/ucak-oyunu/",
  "name": "Uçak Oyunu",
  "age": 6
 },
 "rings": {
  "path": "/oyunlar/ucak-simulatoru/",
  "name": "Uçak Simülatörü",
  "age": 7
 },
 "chase": {
  "path": "/oyunlar/hirsiz-kovalamaca/",
  "name": "Şehirde Hırsız Kovalamaca",
  "age": 8
 },
 "mail": {
  "path": "/oyunlar/postaci-oyunu/",
  "name": "Postacı Oyunu",
  "age": 7
 },
 "school": {
  "path": "/oyunlar/omer-ali-okul-yolunda/",
  "name": "Ömer Ali Okul Yolunda",
  "age": 7
 },
 "memory": {
  "path": "/oyunlar/hafiza-bahcesi/",
  "name": "Ömer Ali’nin Hafıza Bahçesi",
  "age": 6
 },
 "penalty": {
  "path": "/oyunlar/penalti-atma/",
  "name": "Penaltı Düellosu",
  "age": 6
 },
 "basket": {
  "path": "/oyunlar/basket-atma/",
  "name": "Potada İki Kişi",
  "age": 6
 },
 "paint": {
  "path": "/oyunlar/minik-ressam/",
  "name": "Minik Ressam",
  "age": 3
 },
 "fire": {
  "path": "/oyunlar/minik-itfaiyeci/",
  "name": "Minik İtfaiyeci",
  "age": 3
 },
 "robot": {
  "path": "/oyunlar/robot-atolyesi/",
  "name": "Robot Atölyesi",
  "age": 3
 },
 "shops": {
  "path": "/oyunlar/minik-isletmeler/",
  "name": "Minik İşletmeler",
  "age": 6
 }
};
const pages={
 space:['Uzay Kolonisi – Gezegen Kurma Oyunu','Ömer Ali ile uzay kolonisi kur. 13 bölümde maden topla, buzları erit, oksijen üret ve bir gezegeni yaşanabilir hâle getir. Ücretsiz ve reklamsız oyna.','İlk yıldızı hangi geliştirmeye verelim?','Buz hemen üssün önünde. Kristal ise vadinin öbür ucunda. Uzun bir yola çıkmadan önce hazneyi büyütürsen üç kristali birden taşıyabilirsin. Peki, aracın sık sık şarj bekliyorsa hangi parçayı geliştirmek istersin?'],
 flight:['Ücretsiz Uçak Oyunu – Bulutlardan Kaç','Uçağı yukarı ve aşağı yönlendir, bulutlar arasındaki açıklıklardan geç. Tek kişilik uçak oyununu telefonda ve bilgisayarda indirmeden oyna.','İlk bulut kümesini nasıl geçersin?','Uçağın burnu yerine ilerideki boşluğun ortasına bak. Kısa hareketlerle o yüksekliğe gel. İlk açıklıktan geçerken gözün bir sonrakini arasın.'],
 rings:['Uçak Simülatörü – Halkalardan Geç','Dört yönde uç, halkaları ortala ve her geçişte 5 saniye kazan. Çocuklar için süreli uçak simülatörünü ücretsiz ve reklamsız oyna.','Bir halkayı kaçırınca ne olur?','Bir sonraki halkanın yüksekliğini bul. Önce yukarı ya da aşağı hareket et, sonra sağa veya sola kayarak uçağı ortala. Sürene beş saniye eklemek için halkadan geçmen yeterli.'],
 penalty:['2 Kişilik Penaltı Oyunu – Penaltı Düellosu','Aynı cihazda sırayla şut çek ve kaleci ol. İkiniz de hedefinizi gizlice seçin, ardından kurtarışı veya golü izleyin. 10’ar penaltıda en çok golü atan kazanır.','Kaleci rakibinin seçimini görebilir mi?','Önce şutu atacak oyuncu bir köşe seçsin. Seçim gizlendiğinde cihazı kaleciye verin. İkiniz de karar verince topun gittiği yeri birlikte izleyin. Sonra kaleci topun başına geçsin.'],
 basket:['2 Kişilik Basket Atma Oyunu – Potada İki Kişi','Önce sağa sola, sonra ileri geri giden halkayı potada durdur. Aynı cihazda arkadaşınla sırayla 10’ar atış yap. En çok basketi kim atacak?'],
 chase:['Hırsız Yakalama Oyunu – Polis Arabasıyla Takip','Polis arabasıyla sarı hedefi yakala, sonra yeşil karakol işaretine dön. 13 bölümlük hırsız yakalama oyununu telefonda veya bilgisayarda ücretsiz oyna.','Hırsız polis oyunlarında dönüşü kaçırırsan ne yapabilirsin?','Haritada önce mavi okun ucunu bul. Hırsızı yakaladığında aracı bir an yavaşlat. Yeni hedefin yeşil karakol işareti. En yakın kavşakta sağa mı, sola mı döneceğini seçip tekrar hızlan. Sireni kullanmadan da görevi tamamlayabilirsin.'],
 fire:['İtfaiye Oyunu Oyna – Minik İtfaiyeci','İtfaiye aracını sür, su deposunu doldur ve hortumu yönlendir. Kıyı Mahallesi’nde 8 çağrı seni bekliyor. Çocuklar için ücretsiz, reklamsız itfaiye oyunu.','Kurtarma aracı oyunlarında önce hangi yolu seçersin?','İlk dört çağrıda kırmızı itfaiye aracını alev işaretine götür. Beşinci çağrıdan itibaren yola çıkmadan önce mavi damlayı bul. Depoyu doldurmak için hangi sokaktan geçmelisin? Hedefe ulaştığında hortumu sen yönlendireceksin.'],
 mail:['Postacı Oyunu – Köpeklerden Kaç, Mektupları Dağıt','Üç mektupla yola çık, doğru adresi bul ve köpeklerden uzak dur. Her bölümde bir mektup daha taşıyacağın Postacı Oyunu’nu indirmeden oyna.','Postacı oyunlarında ilk teslimatı nasıl seçersin?','Hemen yanındaki posta kutusu boş olsa bile önce ekrandaki adrese bak. Üç mektupla başladın ve birini bıraktın. Çantanda kaç tane kaldı? Bir köpek peşine takılırsa sıradaki adresi biraz beklet. Üstteki göstergeyi takip et ve yolunu açık tut.'],
 robot:['Robot Atölyesi – Kendi Robotunu Yap ve Renklendir','Robot nasıl yapılır? Ömer Ali ile 20 atölye fikrinden birini seç, parçaları birleştir, renklerini değiştir ve robotunun el sallamasını izle. Ücretsiz oyna.','Robot Atölyesi’nde robot nasıl yapılır?','Önce robotuna bir iş ver. Mesela mutfakta çorba karıştıran bir aşçı robot yapalım. Geniş bir gövde seç ve üstüne bir kafa koy. Bir kolu büyütüp aşağı doğru döndür. Diğerini başının üstüne takarsan selamı nasıl olur? Renkleri seçip “Bitti”ye bas. Sonra aynı parçalarla bambaşka bir yardımcı tasarlamayı dene.'],
 shops:['Minik İşletmeler – Dükkân İşletme Oyunu Oyna','Hamburgerci aç, siparişleri takip et, masaları temizle ve kazancını topla. Ömer Ali ile üç haritada dokuz işletmeyi yönet. Ücretsiz ve indirmeden oyna.','Mutfak oyunlarını sevenler için ilk görev','Hamburgercide patates isteyen masayı bulup isteğin simgesine dokun. Aşçı yemekleri hazırlarken sen servise yardım et. Kasadaki yeşil banknotları topla. Daha hızlı servis için çalışanını geliştirebilir ya da yeni masa için para biriktirebilirsin. Pizzacıya geçtiğinde bu kez peynir isteğine dikkat et.'],
 school:['Ömer Ali Okul Yolunda – İlkokul Trafik Oyunu','Çantanı al, montunu giy, kaldırımdan yürü ve yaya geçidini kullan. Ömer Ali ile 13 bölümde okula gidip eve dön. Çocuklar için ücretsiz trafik oyunu.'],
 memory:['Hafıza Bahçesi – Çocuklar İçin Eşleştirme Oyunu','Kedi ve tavşan kartlarının yerini hatırla, aynı resimleri eşleştir. Ömer Ali’nin 13 bölümlük hafıza oyununu indirmeden, reklamsız oyna.']
};
const collections={
 'ucak-oyunlari':{title:'Uçak oyunları',head:'İlk uçuşunu seç',desc:'Bulutların arasından geç veya halkaları yakalayıp süre kazan. İki ücretsiz uçak oyununu karşılaştır, sana uygun parkuru seç ve indirmeden oyna.',intro:'Yalnızca yükseklikle ilgilenmek istiyorsan bulutlardan kaçmayı dene. Sağa ve sola da manevra yapmak için simülatöre geç. İki oyunda da tek başına pilot oluyorsun.',items:[
 ['flight','Yukarı ve aşağı','Önündeki iki bulutun arasına bak. Aralıktan geçmek için uçağını biraz yükselt ya da alçalt. İlk uçuşta üç boşluktan art arda geçebilir misin?'],
 ['rings','Dört yön ve süre','Halkadan geçmek için kanatlarını ortaya getir. Her isabet sana beş saniye kazandırır. İki başarılı geçişte kaç saniye eklenir?']
 ],note:'Birlikte bir rota çizin',body:'Oyunu açmadan önce parmağınızla havada bir yol çizin. Biriniz pilot, diğeriniz yardımcı pilot olsun. Yardımcı pilot bir sonraki boşluğun yönünü söylesin. Bir tur sonra yer değiştirin.'},
 'meslek-oyunlari':{title:'Meslek oyunları',head:'Bugün hangi işi denemek istersin?',desc:'İtfaiye aracıyla göreve çık, mektup dağıt, polis arabasını sür veya ilk dükkânını aç. Çocuklar için meslek oyunlarını ücretsiz ve indirmeden oyna.',intro:'Bir mektubun doğru kapıya ulaşması da bir mahalleye yardım götürmek de iyi bir yol seçmekle başlıyor. Önce ne yapmak istediğini seç. Her kartta ilk görevin ve önerilen yaş var.',items:[
 ['space','Astronotluk','Keşif aracına ilk seferini ver. Güneş panellerini hizala, buzları erit ve on üç bölümde yeni bir yerleşim kur.'],
 ['fire','İtfaiye oyunları','Kurtarma araçları ilgini çekiyorsa Kıyı Mahallesi’ne gel. İtfaiye kamyonunu parka götür, sonra hortumdan çıkan suyu alevin üzerine yönlendir.'],
 ['mail','Postacı oyunları','İlk üç mektubun hangi evlere gideceğini takip et. Postayı bırakınca bir köpek peşine takılabilir. Gösterge dolana kadar ondan uzak dur.'],
 ['chase','Polis oyunları','Şehirdeki devriye aracına geç. Hırsızı yakalayınca görevin değişir. Şimdi süre bitmeden karakola dönecek bir yol bul.'],
 ['shops','İşletme oyunları','Hamburgercide iki masayla başla. Önce hangi müşterinin isteğini yerine getireceksin? Kazancınla dükkânını büyüt ve pizzacının kilidini aç.'],
 ['robot','Robot oyunları','Robot tasarımcısı ol. Aşçı robotun bir kolunu diğerinden daha büyük yap. Bir elde tencere tutup ötekiyle çorba karıştırsa nasıl görünürdü?'],
 ['rings','Pilotluk','Halkaların içinden uçarak parkuru takip et. İlk halkayı kaçırırsan bir sonrakinin yüksekliğine odaklan. Her başarılı geçiş sana beş saniye kazandırır.']
 ],note:'Aşçı oyunları mı arıyorsun?',body:'Mutfakta sipariş yetiştirmeyi seviyorsan Minik İşletmeler’de patates servisini dene. Yeni bir mutfak yardımcısı hayal ediyorsan Robot Atölyesi’nde minik aşçıya şekil ver. Bu iki oyunda malzemeleri karıştırıp tarif hazırlama aşaması yok.'},
 'ilkokul-oyunlari':{title:'İlkokul oyunları',head:'Bugün neyi keşfedelim?',desc:'Resim eşleştir, yaya geçidini bul, küçük bir dükkânda hesap yap. İlkokul çocukları için hafıza, trafik ve tasarım oyunlarını reklamsız oyna.',intro:'Kısa bir oyun seç, sonra kendi kuralını ekle. Bir kartın yerini tarif edebilir, dükkânında iki farklı karar deneyebilir ya da bir arkadaşına robotunun ne işe yaradığını anlatabilirsin.',items:[
 ['space','Deney ve gözlem','Vadiye ilk yağmur yağınca hangi renkler değişti? Koloni günlüğünde ilk günü aç ve gölün yerini bul.'],
 ['memory','Dikkat ve hafıza','İlk kediyi bulunca yerini sesli söyle. “Sol üstte” mi, “sağ altta” mı? İkinci kediyi gördüğünde ilk kartı yeniden bulmayı dene.'],
 ['school','Trafik ve yönler','Ömer Ali’ye sabah hazırlanırken yardım et. Okuldan dönerken aynı yaya geçidini bu kez karşı taraftan bul. Hangi dönüş değişti?'],
 ['shops','Zihinden hesap','Kasada yazan tutarla elindeki parayı topla. Banknotları almadan önce yeni toplamı tahmin et, sonra üstteki sayıyla karşılaştır.'],
 ['robot','Tasarım ve anlatım','Uzaya gidecek bir robot tasarla. Bir arkadaşına hangi parçayı neden seçtiğini anlat. Robotun bir kolu daha olsaydı ne işe yarardı?'],
 ['paint','Renk ve simetri','Kelebeğin bir kanadını boyayıp diğer kanatta aynı renkleri aynı yerlere koymayı dene. İstersen iki kanat için farklı bir desen de düşünebilirsin.'],
 ['penalty','İki kişilik tahmin','Biriniz kaleci, diğeriniz şut çeken oyuncu olsun. Seçiminizi birbirinize göstermeyin. Her atıştan sonra rolleri değiştirin ve kalan şutları sayın.']
 ],note:'Birlikte oynarken',body:'Okumaya yeni başlayan çocuklar için resimli eşleştirme veya boyamayla başlayabilirsiniz. Süreli bir tur heyecan veriyorsa okul yolunu deneyin. Daha sakin bir etkinlik için tasarladığınız robotun bir gününü birlikte anlatın. Kartlardaki yaşlar öneridir.'}
};
const json=data=>'<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>';
const crumb=(title,url)=>({"@type":"BreadcrumbList",itemListElement:[
 {"@type":"ListItem",position:1,name:"Bin Dolu Oyun",item:origin+"/"},
 {"@type":"ListItem",position:2,name:title,item:url}
]});
export function discoveryHead(html,id){
 const g=games[id];
 if(!g)return html;
 const url=origin+g.path, info=pages[id];
 if(info){
  const [name,description]=info, title=name+' | Bin Dolu Oyun';
  html=html.replace(/<title>[^<]*<\/title>/i,()=>'<title>'+title+'</title>')
   .replace(/<meta (?:name="description"|property="og:(?:description|title)")[^>]*>/gi,'')
   .replace('</head>',()=>'<meta name="description" content="'+description+'"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'"></head>');
 }
 const graph=[crumb(g.name,url)];
 if(!html.includes('application/ld+json')){
  graph.push({"@type":"VideoGame",name:g.name,url,inLanguage:'tr',isAccessibleForFree:true,gamePlatform:'Web browser',
   description:info?.[1]||html.match(/<meta name="description" content="([^"]+)"/i)?.[1]});
 }
 return html.replace('</head>',()=>json({'@context':'https://schema.org','@graph':graph})+'</head>');
}

const neighbours={
 space:['shops','robot','rings'],shops:['space','mail','fire'],robot:['space','paint','shops'],
 flight:['rings','space','snake'],rings:['flight','space','chase'],chase:['mail','fire','school'],mail:['school','chase','fire'],
 school:['mail','memory','chase'],penalty:['basket','flight','memory'],basket:['penalty','rings','snake'],
 memory:['paint','robot','school'],paint:['robot','fire','memory'],snake:['memory','flight','basket'],fire:['robot','paint','chase']
};
export function explore(id){
 const info=pages[id];
 const task=info?.[2]?'<aside style="padding:16px 20px;background:#edf7ff;border-radius:14px;margin:18px 0"><strong>'+info[2]+'</strong><p style="margin:6px 0 0">'+info[3]+'</p></aside>':'';
 const links=Object.entries(collections).filter(([,c])=>c.items.some(([key])=>key===id))
  .map(([slug,c])=>'<a href="/'+slug+'/">'+c.title+'</a>');
 links.push('<a href="/#oyunlar">Tüm çocuk oyunları</a>');
 const nearby=(neighbours[id]||[]).map(k=>games[k]).map(g=>'<a data-min-age="'+g.age+'" href="'+g.path+'" style="background:#f0f5ff;border-radius:12px;padding:12px 14px">'+g.name+'</a>').join('');
 const more='<nav class="benzer" aria-label="Benzer oyunlar" style="margin:18px 0"><strong style="display:block;margin:14px 0 8px">Başka ne oynayabilirim?</strong><div style="display:flex;flex-wrap:wrap;gap:8px">'+nearby+'</div></nav>';
 return task+more+'<p style="display:flex;flex-wrap:wrap;gap:8px 20px;font-weight:700">'+links.join('')+'</p>';
}

// Ekran görüntüleri ve yaş notları ana sayfayla aynı kaynaktan gelir.
const portal=renderGamePortal();
const cards=new Map();
for(const [article] of portal.matchAll(/<article class="game-card"[\s\S]*?<\/article>/g)){
 const href=article.match(/href="([^"]+)"/)?.[1];
 if(href)cards.set(href,article);
}
const css=`*{box-sizing:border-box}body{margin:0;background:#f6f8fc;color:#192947;font:16px/1.55 ui-rounded,system-ui,sans-serif}
main,header,footer{width:min(1050px,92%);margin:auto}header,nav{display:flex;align-items:center;gap:12px 22px;flex-wrap:wrap}header{justify-content:space-between;padding:14px 0}
a{color:#185188;font-weight:750;text-underline-offset:4px}a:focus-visible{outline:4px solid #ef843d;outline-offset:4px}
.intro{padding:clamp(20px,4vw,42px);border-radius:26px;background:#183553;color:white;margin:8px 0 26px}
.intro p{max-width:68ch;margin:0}.intro b{color:#ffdb74}h1{font-size:clamp(30px,5vw,50px);line-height:1.15;margin:8px 0 14px;letter-spacing:-.035em}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:20px}
.pick{background:white;border:1px solid #dbe4ed;border-radius:22px;overflow:hidden;box-shadow:0 5px 0 #e1e9f3}
.pick a{display:flex;flex-direction:column;height:100%;color:inherit;text-decoration:none;font-weight:450}
.pick img{display:block;width:100%;aspect-ratio:1.68;height:auto;object-fit:cover;background:#ebf1f8}
.pick div{display:flex;flex-direction:column;padding:19px;flex:1}.pick b{color:#136253;font-size:14px}
.pick h2{margin:4px 0;font-size:21px;line-height:1.26}.pick p{margin:5px 0 16px}.pick small{margin-top:auto;color:#455e75}
.pick strong{color:#174784;margin-top:12px}.pick:hover strong{text-decoration:underline}.pick:focus-within{outline:4px solid #ef843d}
aside.note{padding:22px 26px;margin:30px 0;background:#fff2c8;border-radius:20px}aside.note h2{font-size:21px;margin:0 0 8px}aside.note p{margin:0}
@media(max-width:580px){header nav{font-size:14px;gap:12px}.grid{gap:18px}}`;
export function collectionPage(slug){
 if(!Object.hasOwn(collections,slug))return null;
 const c=collections[slug],url=origin+'/'+slug+'/';
 const other=Object.keys(collections).filter(key=>key!==slug).map(key=>'<a href="/'+key+'/">'+collections[key].title+'</a>').join('');
 const list=[],body=c.items.map(([id,topic,task],i)=>{
  const g=games[id],card=cards.get(g.path)||'';
  const image=card.match(/<img [^>]*>/)?.[0]||'';
  const age=card.match(/<p class="age-note">([\s\S]*?)<\/p>/)?.[1]||g.age+'+ yaş';
  list.push({"@type":"ListItem",position:i+1,name:g.name,url:origin+g.path});
  return `<article class="pick" data-age="${g.age}"><a href="${g.path}">${image}<div><b>${topic}</b><h2>${g.name}</h2><p>${task}</p><small>${age} · ${id==='penalty'?'İki kişilik':'Tek kişilik'}</small><strong>Oyunu aç →</strong></div></a></article>`;
 }).join('');
 const title=c.title+' – Ücretsiz ve Reklamsız Oyna | Bin Dolu Oyun';
 const schema=json({'@context':'https://schema.org','@graph':[crumb(c.title,url),{'@type':'CollectionPage',url,name:c.title,inLanguage:'tr',description:c.desc,mainEntity:{'@type':'ItemList',itemListElement:list}}]});
 return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title}</title><meta name="description" content="${c.desc}"><link rel="canonical" href="${url}">
 <meta property="og:title" content="${title}"><meta property="og:description" content="${c.desc}"><meta property="og:url" content="${url}">
 <style>${css}</style>${appHead}${schema}</head><body>
 <header><a href="/">Bin Dolu Oyun</a><nav aria-label="Oyun seçimi"><a href="/#oyunlar">Tüm oyunlar</a>${other}<a href="/#aile">Aile ayarları</a></nav></header>
 <main><div class="intro"><b>${c.head}</b><h1>${c.title}</h1><p>${c.intro}</p></div>
 <div class="grid">${body}</div><p id="filtered" hidden>Burada aile ayarlarına uygun oyunlar gösteriliyor. <a href="/#oyunlar">Diğer oyunlara bak</a></p>
 <aside class="note"><h2>${c.note}</h2><p>${c.body}</p></aside>
 <p>Tüm oyunları tarayıcında ücretsiz ve reklamsız oynayabilirsin. <a href="/ebeveyn-guveni/">Ebeveynler için oyun ilkelerimiz</a></p>
 </main>${sharePanel}${installPanel}${legalLink}
 <script>try{const age=+JSON.parse(localStorage.getItem('bdo.family')||'{}').age;
 if(age)for(const card of document.querySelectorAll('.pick'))if(+card.dataset.age>age){card.hidden=true;document.getElementById('filtered').hidden=false}}catch{}</script>
 </body></html>`;
}
