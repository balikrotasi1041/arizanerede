import {memoryPairs} from "./hafiza-bahcesi.js";
// Only the games host routes here. Public responses never include raw ideas or session identifiers.
const schema = [
  "CREATE TABLE IF NOT EXISTS nick_reviews (nick TEXT PRIMARY KEY, status INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS profiles (id TEXT PRIMARY KEY, nick INTEGER, avatar INTEGER, joined INTEGER DEFAULT 0, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS runs (player TEXT, game TEXT, ticket TEXT, level INTEGER, started INTEGER, PRIMARY KEY(player,game))",
  "CREATE TABLE IF NOT EXISTS best (game TEXT, period INTEGER, player TEXT, points INTEGER, stamp INTEGER, PRIMARY KEY(game,period,player))",
  "CREATE INDEX IF NOT EXISTS winners ON best(game,period,points DESC,stamp)",
  "CREATE INDEX IF NOT EXISTS mine ON best(player,game,period)",
  "CREATE TABLE IF NOT EXISTS ideas (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, story TEXT, obstacles TEXT, status INTEGER DEFAULT 0, public_title TEXT DEFAULT '', link TEXT DEFAULT '', created INTEGER)",
  "CREATE TABLE IF NOT EXISTS private_settings (id INTEGER PRIMARY KEY, review_key TEXT, salt TEXT)",
  "INSERT OR IGNORE INTO private_settings VALUES(1,lower(hex(randomblob(24))),lower(hex(randomblob(16))))",
  "CREATE TABLE IF NOT EXISTS limits (bucket TEXT PRIMARY KEY, used INTEGER, expires INTEGER)"
];
let ready;
const ranks = ['snake70','snake100','snake150','flight','rings','chase','mail','school','memory','penalty','basket'];
const clean = (s,max) => typeof s==="string" && s.trim().length<=max ? s.trim().replace(/\s+/g,' ') : '';
const hasContact = s => /@|(?:\D*\d){7}|https?:|www\.|\.(?:com|net|org|tr)\b|(?:telefonum|adresim|soyadım|okulum|whatsapp|instagram|discord|tiktok)\b/iu.test(s);
const okInt = (v,min,max) => Number.isSafeInteger(v)&&v>=min&&v<=max;
async function digest(s) {
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,"0")).join("");
}
const reply=(obj,status=200,cookie="")=>{
  const headers={"Cache-Control":"no-store","Content-Type":"application/json; charset=utf-8","X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex"};
  if(cookie)headers["Set-Cookie"]="__Host-bdo="+cookie+"; Max-Age=31536000; Path=/; HttpOnly; Secure; SameSite=Strict";
  return new Response(JSON.stringify(obj),{status,headers});
};
const error=(m="İşlem tamamlanamadı.",code=400)=>reply({error:m},code);
function calculate(game,level,value,ms){
  if(!okInt(value,0,1000000)||ms<0||ms>86400000)return null;
  const elapsed=ms+1100; // Allow for the start request reaching the server after the first frame.
  if(game.startsWith("snake")){
    const tick=Number(game.slice(5));
    return value%10===0 && value<=3990 && value/10*tick<=elapsed ? value : null;
  }
  if(game==="flight")return value*100<=elapsed ? value : null;
  if(game==="rings")return value*1350<=elapsed && (60+value*5)*1000<=elapsed ? value : null;
  if(game==="mail")return value<=level+2 && elapsed>=value*720 ? value : null;
  if(game==="chase"){
    if(value<3000||value>(122-level*2)*1000||value>elapsed)return null;
    return level*1000000+200000-value;
  }
  if(game==="penalty"||game==="basket")return value<=10 && elapsed>=15000 ? value : null;
  if(game==="memory")return value===memoryPairs[level-1]?level*100:null;
  if(game==="school"){
    // Both legs must be completed. Time never adds points.
    const gates=level<=5?2:level<=10?4:6;
    if((level<3 && value!==2) || value>2 || elapsed<gates*6000+8000)return null;
    return level*100+value*10;
  }
  return null;
}
export async function gamesApi(request,env){
  const db=env.BDO;
  if(!db)return error("Oyun servisi hazır değil.",503);
  const q=(sql,...v)=>v.length?db.prepare(sql).bind(...v):db.prepare(sql);
  const operation=new URL(request.url).pathname.slice('/api/oyun/'.length);
  if(request.method!=="POST"||request.headers.get('Origin')!=="https://bindoluoyun.com"||
    request.headers.get('Content-Type')?.split(';')[0]!=="application/json")return error("İstek geçersiz.",403);
  if(Number(request.headers.get("Content-Length")||0)>5000)return error();
  let b;
  try{const body=await request.text();if(body.length>2600)return error();b=JSON.parse(body)}catch{return error()}
  if(!b||typeof b!=="object")return error();
  const now=Date.now(), day=86400000;
  const week=Math.floor((now+10800000+3*day)/(7*day));
  try {
    if(!ready)ready=db.batch(schema.map(s=>q(s))).catch(e=>{ready=null;throw e});
    await ready;
    const limit=async(kind,max,window)=>{
      const {salt}=await q("SELECT salt FROM private_settings WHERE id=1").first();
      const bucket=await digest([salt,kind,Math.floor(now/window),request.headers.get("cf-connecting-ip")].join("|"));
      const row=await q("INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET used=used+1 WHERE used<? RETURNING used",bucket,now+window,max).first();
      return !!row;
    };
    if(operation==="selected"){
      const items=await q("SELECT public_title AS title,status,link FROM ideas WHERE status IN (1,2,3) AND public_title<>'' ORDER BY id DESC LIMIT 12").all();
      return reply({items:items.results});
    }
    if(operation==="idea"){
      const t=clean(b.title,50),s=clean(b.story,340),o=clean(b.obstacles,190);
      if(t.length<2||s.length<8||!o||hasContact(t+" "+s+" "+o))return error("Fikrini kişisel bilgi, bağlantı ve telefon numarası olmadan anlat.");
      if(!await limit("idea",6,3600000))return error("Bugün çok fikir geldi. Biraz sonra tekrar dene.",429);
      await db.batch([q("DELETE FROM ideas WHERE status=0 AND created<?",now-30*day),
        q("INSERT INTO ideas(title,story,obstacles,created) VALUES(?,?,?,?)",t,s,o,now)]);
      return reply({ok:true});
    }
    if(operation==="review"){
      if(typeof b.key!=="string"||!/^[0-9a-f]{48}$/.test(b.key)||!await q("SELECT 1 FROM private_settings WHERE id=1 AND review_key=?",b.key).first())return error("Yönetim anahtarı geçersiz.",403);
      if(b.reviewNick!==undefined){
        if(typeof b.reviewNick!=="string"||b.reviewNick.length>64||typeof b.approve!=="boolean")return error();
        await q("INSERT INTO nick_reviews(nick,status) VALUES(?,?) ON CONFLICT(nick) DO UPDATE SET status=excluded.status",b.reviewNick,b.approve?1:0).run();
      }
      if(b.id!==undefined){
        const label=clean(b.label,50),link=clean(b.link,100);
        if(!okInt(b.id,1,1e10)||!okInt(b.status,-1,3))return error();
        if(b.status>0&&(!label||hasContact(label)))return error("Yalnızca oyunun güvenli başlığını yaz.");
        if(b.status===3&&!/^\/oyunlar\/[a-z0-9-]+\/$/.test(link))return error("Oyunun sitedeki yolunu gir.");
        if(b.status===-1)await q("DELETE FROM ideas WHERE id=?",b.id).run();
        else await q("UPDATE ideas SET public_title=?,status=?,link=? WHERE id=?",label,b.status,b.status===3?link:"",b.id).run();
      }
      const names=(await q("SELECT DISTINCT p.nick FROM profiles p WHERE p.joined=1 AND typeof(p.nick)='text' AND NOT EXISTS(SELECT 1 FROM nick_reviews n WHERE n.nick=p.nick) ORDER BY p.nick LIMIT 100").all()).results.map(row=>row.nick);
      return reply({names,items:(await q("SELECT * FROM ideas WHERE status<>0 OR created>=? ORDER BY id DESC LIMIT 100",now-30*day).all()).results});
    }
    const game=b.game;
    if(!ranks.includes(game))return error();
    const token=request.headers.get("Cookie")?.match(/(?:^|;\s*)__Host-bdo=([\da-f-]{36})(?:;|$)/)?.[1];
    const sid=token||crypto.randomUUID(),id=await digest(sid);
    if(operation==="board"){
      const period=b.week?week:0;
      const [board,me,records]=await db.batch([
        q("SELECT CASE WHEN typeof(p.nick)='integer' OR EXISTS(SELECT 1 FROM nick_reviews n WHERE n.nick=p.nick AND n.status=1) THEN p.nick ELSE 'Oyuncu' END AS nick,p.avatar,substr(p.id,1,5) AS code,s.points,p.id=? AS mine FROM best s JOIN profiles p ON p.id=s.player WHERE s.game=? AND s.period=? AND p.joined=1 ORDER BY s.points DESC,s.stamp,p.id LIMIT 10",id,game,period),
        q("SELECT nick,avatar,joined,substr(id,1,5) AS code FROM profiles WHERE id=?",id),
        q("SELECT period,points FROM best WHERE player=? AND game=? AND period IN (0,?)",id,game,week)
      ]);
      return reply({rows:board.results,me:me.results[0],best:records.results.find(r=>!r.period)?.points||0,personal:records.results.find(r=>r.period===period)?.points||0});
    }
    if(!['profile','start','finish'].includes(operation))return error();
    if(operation!=='finish'){
      if(!await limit("play",180,60000))return error("Biraz sonra yeniden dene.",429);
      if(!token && crypto.getRandomValues(new Uint8Array(1))[0]<8){
        await db.batch([q("DELETE FROM limits WHERE expires<?",now),q("DELETE FROM ideas WHERE status=0 AND created<?",now-30*day),
          q("DELETE FROM runs WHERE started<?",now-day),
          q("DELETE FROM best WHERE period>0 AND period<?",week-1),
          q("DELETE FROM profiles WHERE joined=0 AND created<? AND NOT EXISTS (SELECT 1 FROM best WHERE player=profiles.id)",now-30*day)]);
      }
    }
    if(operation==="profile"){
      if(!okInt(b.avatar,0,7)||typeof b.join!=="boolean")return error();
      if(!b.join){
        await q("UPDATE profiles SET joined=0 WHERE id=?",id).run();
        return reply({ok:true},200,sid);
      }
      const nick=typeof b.nick==="string"?b.nick.normalize("NFC").trim().replace(/ +/g," "):b.nick;
      // Existing clients can still submit their original preset index.
      if(!okInt(nick,0,11) && !(typeof nick==="string" && nick.length>=2 && nick.length<=24 &&
        /^[\p{L}\p{N} _-]+$/u.test(nick) && /\p{L}/u.test(nick) && !hasContact(nick) && !/\d{5}/.test(nick)))
        return error("2–24 karakterlik bir rumuz yaz. Harf, rakam, boşluk, kısa çizgi veya alt çizgi kullan. Kişisel bilgi ekleme.");
      await q("INSERT INTO profiles VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET nick=excluded.nick,avatar=excluded.avatar,joined=excluded.joined",id,nick,b.avatar,+b.join,now).run();
      return reply({ok:true},200,sid);
    }
    if(operation==="start"){
      const level=b.level;
      if(!okInt(level,1,game==="mail"?10:game==="chase"||game==="school"||game==="memory"?13:1))return error();
      if(level>1){
        const prev=await q("SELECT points FROM best WHERE player=? AND game=? AND period=0",id,game).first();
        const min=game==="mail"?(level-1)*(level+4)/2:(level-1)*(game==="school"||game==="memory"?100:1000000);
        if((prev?.points||0)<min)return error("Sıralama için önceki bölümleri bu tarayıcıda tamamla.");
      }
      const ticket=crypto.randomUUID();
      await db.batch([q("INSERT OR IGNORE INTO profiles(id,created) VALUES(?,?)",id,now),
        q("INSERT OR REPLACE INTO runs VALUES(?,?,?,?,?)",id,game,ticket,level,now)]);
      return reply({ticket},200,sid);
    }
    if(!token||typeof b.ticket!=="string")return error();
    const r=await q("SELECT level,started FROM runs WHERE player=? AND game=? AND ticket=?",id,game,b.ticket).first();
    const points=r&&calculate(game,r.level,b.value,now-r.started);
    if(!r||points==null)return error("Bu turun puanı doğrulanamadı.");
    // Only the first submission for a ticket can update either leaderboard.
    const consume="DELETE FROM runs WHERE player=? AND game=? AND ticket=?";
    const write=period=>q(`INSERT INTO best(game,period,player,points,stamp)
        SELECT game,?,player,?,? FROM runs WHERE player=? AND game=? AND ticket=?
        ON CONFLICT(game,period,player) DO UPDATE SET
          points=${game==="mail"?"best.points+excluded.points":"excluded.points"},stamp=excluded.stamp
        WHERE excluded.game='mail' OR excluded.points>best.points`,period,points,now,id,game,b.ticket);
    const result=await db.batch([write(0),write(week),q(consume,id,game,b.ticket)]);
    return result[2].meta.changes?reply({ok:true}):error();
  }catch{return error("Bağlantı kurulamadı. Biraz sonra yeniden dene.",503)}
}
