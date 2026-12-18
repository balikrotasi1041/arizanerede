export const characters = {
  "snake": [
    "Yılan Oyunu",
    "Elmaların peşine birlikte düşelim! Yılanını dikkatle yönlendir, her lokmada biraz daha büyüt.",
    "Elma ve sevimli oyuncak yılan tutan Ömer Ali"
  ],
  "flight": [
    "Uçak Oyunu",
    "Uçuşa hazır mısın? Uçağını yukarı ve aşağı yönlendirerek gökyüzündeki yolculuğumuza katıl.",
    "Oyuncak uçağıyla pilot kıyafetli Ömer Ali"
  ],
  "rings": [
    "Uçak Simülatörü",
    "Hedefimiz halkalar! Uçağını sakin hareketlerle yönlendir, halkaların içinden birlikte geçelim.",
    "Pilot kulaklığı ve uçak modeliyle Ömer Ali"
  ],
  "chase": [
    "Şehirde Hırsız Kovalamaca",
    "Şehir devriyesine katılmaya ne dersin? Aracını dikkatle sür, görevini tamamlayıp karakola dön.",
    "Trafik polisi kıyafetiyle selam veren Ömer Ali"
  ],
  "mail": [
    "Postacı Oyunu",
    "Çantamızdaki postaları komşulara ulaştıralım! Yolumuzu seçerken köpeklere de biraz alan bırakalım.",
    "Posta çantası ve renkli zarflarıyla Ömer Ali"
  ],
  "school": [
    "Ömer Ali Okul Yolunda",
    "Çantamı alıp montumu giydim. Kaldırımdan yürüyerek ve yaya geçitlerini kullanarak birlikte okula gidelim!",
    "Sarı montu, sırt çantası ve kitabıyla Ömer Ali"
  ],
  "memory": [
    "Hafıza Bahçesi",
    "Bu iki çiçek birbirinin aynısı! Kartların yerini hatırlayıp bahçedeki diğer eşleri de bulalım.",
    "Aynı çiçek simgesini taşıyan iki kartla Ömer Ali"
  ],
  "penalty": [
    "Penaltı Düellosu",
    "Bir arkadaşını çağır, sırayla şut çekip kaleyi koruyun. Birbirinizin seçimini görmeden oynamayı unutmayın!",
    "Futbol forması ve topuyla Ömer Ali"
  ],
  "basket": [
    "Potada İki Kişi",
    "Potaya birlikte nişan alalım! Arkadaşınla sırayla oyna, iki yöndeki hizalamayı da yakalamaya çalış.",
    "Basketbol forması ve topuyla Ömer Ali"
  ],
  "paint": [
    "Minik Ressam",
    "Bugün hangi renkleri kullanalım? En sevdiğin renkleri seç, resimleri hayal ettiğin gibi boya!",
    "Paleti ve fırçasıyla ressam önlüklü Ömer Ali"
  ],
  "fire": [
    "Minik İtfaiyeci",
    "Mahallenin yardım ekibine katıl! İtfaiye aracımızla görev yerine ulaşalım, suyumuzu dikkatle kullanalım.",
    "Kaskı ve su hortumuyla itfaiyeci kıyafetli Ömer Ali"
  ]
};

const style = `<style>
#omer-ali-arkadas{box-sizing:border-box;display:flex;align-items:center;gap:18px;width:min(100%,820px);margin:14px auto 18px;padding:12px 20px 12px 12px;border:1px solid #e7decc;border-radius:22px;background:#fffaf0;color:#263e43;text-align:left;font:15px/1.5 system-ui,sans-serif;isolation:isolate}
#omer-ali-arkadas *{box-sizing:border-box}
#omer-ali-arkadas img{display:block;flex:0 0 104px;width:104px;height:104px;object-fit:contain;border-radius:16px;margin:0;max-width:none;box-shadow:none}
#omer-ali-arkadas .oa-copy{min-width:0}
#omer-ali-arkadas .oa-label{display:block;color:#526c66;font:700 11px/1.3 system-ui,sans-serif;letter-spacing:.09em;text-transform:uppercase;margin:0 0 5px}
#omer-ali-arkadas strong{display:block;color:#294c46;font:800 19px/1.2 system-ui,sans-serif;margin:0 0 6px}
#omer-ali-arkadas p{color:#475b5b;font:15px/1.5 system-ui,sans-serif;margin:0;padding:0}
@media(max-width:520px){#omer-ali-arkadas{gap:12px;padding:10px 12px 10px 8px;margin:10px auto 14px;border-radius:17px}#omer-ali-arkadas img{flex-basis:78px;width:78px;height:78px;border-radius:12px}#omer-ali-arkadas strong{font-size:17px}#omer-ali-arkadas p{font-size:13px;line-height:1.4}#omer-ali-arkadas .oa-label{font-size:10px;letter-spacing:.04em}}
</style>`;

export function withCharacter(html, game){
 const data=characters[game];
 if(!data || html.includes('id="omer-ali-arkadas"')) return html;
 const panel=`<aside id="omer-ali-arkadas" aria-label="Ömer Ali ile ${data[0]}"><img src="/karakterler/omer-ali-${game}-v1.jpg" width="104" height="104" decoding="async" alt="${data[2]}"><div class="oa-copy"><span class="oa-label">Ömer Ali ile ${data[0]}</span><strong>Birlikte oynayalım!</strong><p>${data[1]}</p></div></aside>`;
 let output=html.replace('</head>',()=>style+'</head>');
 // Keep the portrait outside overlays and gameplay headers.
 if(game==='mail'||game==='school')return output.replace('<div class="hud"',()=>panel+'<div class="hud"');
 if(game==='fire')return output.replace('</header>',()=>'</header>'+panel);
 return output.replace('</h1>',()=>'</h1>'+panel);
}
