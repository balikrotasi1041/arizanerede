// node scripts/verify-uzay.mjs
// Tarayıcıya test denetimi eklemeden, asıl oyunun 13 bölümünü üç farklı stratejiyle tamamla.
import {spaceHtml} from "../src/uzay-kolonisi.js";
const test=js=>{
const assert=(v,m)=>{if(!v)throw Error(m)}, engine=new Function('document','window','localStorage','matchMedia','requestAnimationFrame','addEventListener','Image',js.replace("(()=>{","return (()=>{").replace('save();ui();requestAnimationFrame(frame);','return {s,send,advance,ready,finished,queueNext,upgrade,save,stats,commission,resetTask,puzzleSpec,solved,turnPipe,next,plan,stars,need,flow,clear(){celebration=0;modal.open=false},get arrival(){return celebration},get orders(){return orders}};'));
let rec='',saved={getItem:()=>rec,setItem:(_,val)=>rec=val};
const el=()=>({style:{},dataset:{},children:[],getContext:()=>({}),addEventListener(){},setAttribute(){},append(b){this.children.push(b)},focus(){},close(){this.open=false},showModal(){this.open=true},querySelector(){return {style:{}}}});
function run(){const ids={}, doc={createElement:el,addEventListener(){},getElementById:id=>ids[id]??=el()};return engine(doc,{},saved,()=>({matches:false}),()=>{},()=>{},class{})}
let results=[];
for(let mode of [0,1,2]){
 rec='';let g=run();let waits=[];
 for(let i=0;i<13;i++){
  assert(!g.ready()&&g.s.level===i,'level '+i);
  let k=0;
  if(mode===2)g.queueNext();
  if(mode===1){g.send(g.next());g.advance(.1);g.save();g=run();assert(g.orders.length===1,'queue reload')}
  while(!g.ready()&&k<8000){
   if(k%10===0&&g.next()!==undefined){if(mode===0)g.send(g.next());else if(mode===1||i<3)g.queueNext()}
   g.advance(.05);k++
  }
  waits.push(Math.round(k*.05));
  assert(g.ready(),'not enough '+i);g.commission();assert(g.s.level===i,'early');
  g.resetTask();assert(!g.solved(),'auto '+i);
  let p=g.puzzleSpec(),a=g.s.task.values;for(let j=0;j<a.length;j++){
   if(p.kind==='pipe'){for(let z=0;z<4&&a[j]!==p.target[j];z++)a[j]=g.turnPipe(a[j])}
   else if(p.kind==='aim'){while(a[j]!==p.target[j])a[j]=(a[j]+1)%4}
   else{while(a[j]!==p.target[j])a[j]+=Math.sign(p.target[j]-a[j])}
  }
  assert(g.solved(),'puzzle '+i);g.save();g=run();assert(g.solved()&&g.ready(),'restore '+i);
  g.commission();assert(g.s.level===i+1&&g.arrival>0,'build '+i);g.clear();
  if(mode!==0&&i<12){g.upgrade([1,2,0,3][i%4]);g.clear();assert(!g.stars(),'upgrade '+i)}
  g=run()
 }
 assert(g.finished()&&g.stats().every(x=>x===100)&&g.plan().result==='gezegeniniz diğer insanların da yaşamasına uygun hale getirildi.','end');
 results.push([mode,waits,g.s.up,g.s.delivery])
}
return results
};
const result=test(spaceHtml.split("<script>")[1].split("</script>")[0]);
console.log("Uzay Kolonisi 13/13",result);
