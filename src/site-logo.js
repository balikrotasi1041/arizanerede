// User-approved Ömer Ali portrait, shared across Bin Dolu Oyun pages.
export const siteBrand = '<a id="bdo-site-brand" href="/" aria-label="Bin Dolu Oyun ana sayfa"><img src="/logo-omer-ali-v1.png" width="54" height="88" alt="Takım elbiseli, kollarını birleştirmiş Ömer Ali" decoding="async"><span><strong>Bin Dolu Oyun</strong><small>Made By Ömer Ali</small></span></a>';
const brandStyle = `<style>
#bdo-site-brand{box-sizing:border-box;display:inline-flex;position:static;align-items:center;justify-content:flex-start;gap:12px;width:auto;max-width:100%;min-width:0;margin:4px 0;padding:0;border:0;border-radius:0;background:transparent;color:inherit;text-decoration:none;box-shadow:none;text-align:left;white-space:normal;flex-shrink:0;font-family:ui-rounded,"Avenir Next",Avenir,"Segoe UI",sans-serif;line-height:1.2;letter-spacing:normal}
#bdo-site-brand img{display:block;position:static;flex:0 0 54px;width:54px;height:88px;max-width:none;object-fit:contain;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}
#bdo-site-brand>span{display:block;min-width:0;margin:0;padding:0}
#bdo-site-brand strong{display:block;margin:0;padding:0;color:inherit;font:850 24px/1.15 ui-rounded,"Avenir Next",Avenir,"Segoe UI",sans-serif;letter-spacing:-.6px;white-space:nowrap}
#bdo-site-brand small{display:block;margin:5px 0 0;padding:0;color:inherit;opacity:.75;font:550 11px/1.25 system-ui,sans-serif;letter-spacing:.04em;white-space:nowrap}
#bdo-site-brand:focus-visible{outline:3px solid #327c92;outline-offset:5px;border-radius:8px}
.bdo-footer-logo{display:block;width:34px;height:56px;object-fit:contain;flex:none;margin:0;background:transparent}
.bdo-brandbar{box-sizing:border-box;width:min(1120px,100%);margin:0 auto 14px;text-align:left}
@media(max-width:600px){.bdo-logo-header{flex-wrap:wrap;gap:8px}.bdo-logo-header>#bdo-site-brand{flex-basis:100%}.bdo-logo-header>h1{flex:1}.bdo-logo-header>.tools{margin-left:auto}#bdo-site-brand{gap:9px}#bdo-site-brand img{flex-basis:44px;width:44px;height:72px}#bdo-site-brand strong{font-size:21px}#bdo-site-brand small{font-size:10px}}
</style>`;

export function withSiteLogo(html){
 if(html.includes('id="bdo-site-brand"'))return html;
 let replaced=false;
 let output=html.replace(/<a\b([^>]+)>([\s\S]*?)<\/a>/gi,(whole,attrs,content)=>{
   const homeLink=/href=["'](?:\/|\/#oyunlar|#baslangic)["']/.test(attrs);
   const brandLink=/Bin Dolu Oyun|Oyunlara dön/.test(content);
   if(!replaced && homeLink && brandLink){replaced=true;return siteBrand;}
   return whole;
 });
 if(!replaced){
   const panel='<div class="bdo-brandbar">'+siteBrand+'</div>';
   if(/<main\b/i.test(output))output=output.replace(/<main\b[^>]*>/i,tag=>tag+panel);
   else output=output.replace(/<body\b[^>]*>/i,tag=>tag+panel);
 }
 output=output.replace(/<header>([\s\S]*?id="bdo-site-brand")/, '<header class="bdo-logo-header">$1');
 output=output.replace(/<span class="brand-mark" aria-hidden="true">(?:<span><\/span>){4}<\/span>/g,'<img class="bdo-footer-logo" src="/logo-omer-ali-v1.png" width="34" height="56" alt="" decoding="async">');
 const head=brandStyle+'<link rel="icon" type="image/png" href="/simge-192-v2.png">';
 return output.includes('</head>')?output.replace('</head>',()=>head+'</head>'):output.replace('</style>',()=>'</style>'+head);
}
