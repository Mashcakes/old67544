// The kitchen, the curb and the collection sheet all use the same units.
// For a full household cart one unit represents about a small grocery bag.
const streams373=[['trash','Trash',32,'#8694a3'],['blue','Recycling',24,'#4eabe7'],['food','Organics',18,'#6cc390']];
const load373=b=>b.trash+b.blue+b.food;
function read373(g,old){
 const bin=(v,n)=>({trash:int(v?.trash,n,0,99),blue:int(v?.blue,n,0,99),food:int(v?.food,n,0,99)});
 const t=(g.day-1)*24+g.h;
 const log=arr(old?.log).slice(0,8).filter(v=>Number.isFinite(v?.time)&&v.time>=0&&v.time<=t).map(v=>({...bin(v,0),time:v.time,extra:!!v.extra,miss:!!v.miss}));
 const extra=Number.isFinite(old?.extra)&&old.extra>t&&old.extra<t+34&&mod(old.extra,24)===9?old.extra:0;
 const out=bin(old?.out,0);for(const [k,,cap] of streams373)out[k]=Math.min(cap,out[k]);
 return {inside:bin(old?.inside,old?0:1),out,auto:typeof old?.auto==='boolean'?old.auto:null,extra,log,day:int(old?.day,g.day,1,g.day),served:int(old?.served,0,0,g.day),remind:!!old?.remind,compost:int(old?.compost,0,0,6),next:0}
}
const trash373=()=>G.waste373??=read373(G);
const shared373=()=>!!homeLot().apron?.room216?.shared;
const assisted373=()=>G.waste373?.auto??shared373();
const fee373=()=>1+Number(assisted373()&&!shared373());
const routeDay373=()=>mod(homeLot().i+homeLot().j*3,5);
function time373(day){
 const h=homeLot(),lane=routeDay373();
 if(office297(day))return 0;
 const due=day-mod(day-1-lane,7);if(due<1)return 0;
 for(let d=due;d<day;d++)if(!office297(d))return 0;
 const wet=day===G.day&&G.weather==='Rain';
 return (day-1)*24+7+mod(h.i*3+h.j,22)*.25+(wet?1:0)
}
function next373(){
 for(let d=G.day;d<G.day+12;d++){
  const t=time373(d);if(t>now()&&d!==G.waste373?.served)return t
 }return 0
}
function setout373(w){
 let n=0;
 for(const [key,,max] of streams373){const m=Math.min(w.inside[key],max-w.out[key]);if(m<=0)continue;w.out[key]+=m;w.inside[key]-=m;n+=m}
 if(n){G.room.clean=cl(G.room.clean+Math.min(5,n),0,100);saveTimer=39}
 return n
}
function receipt373(w,extra,at){
 const bags=load373(w.out),miss=!!load373(w.inside)&&!bags;
 if(extra&&!bags)bankChange(12,'Unused collection · refund');
 if(bags||miss||extra){
  const v={...w.out,time:at,extra,miss};w.log.unshift(v);if(w.log.length>8)w.log.pop();
  if(v.food>=3)w.compost=Math.min(6,w.compost+1);
  for(const [k] of streams373)w.out[k]=0;
  if(extra||miss||w.remind)msg('Palmera Sanitation',bags?'Collection complete · '+bags+' bags.'+(v.food>=3?' Pick up a bag of compost at Public Works.':''):extra?'No carts out. Your $12 was returned to savings.':'No bags set out. Schedule an extra pickup under Palm Current → Waste.');
  saveTimer=39;hudTimer=0
 }
}
function route373(){
 const w=trash373(),t=now(),regular=time373(G.day);
 if(w.extra&&t>=w.extra){receipt373(w,true,w.extra);w.extra=0}
 if(regular&&w.served!==G.day){
  if(t>=regular){receipt373(w,false,regular);w.served=G.day}
  else if(G.h>=6&&assisted373())setout373(w)
 }
 w.next=Math.min(w.extra||1e10,regular&&w.served!==G.day?G.h<6?(G.day-1)*24+6:regular:1e10)
}
function move373(){
 const w=trash373();if(w.extra){w.extra=0;bankChange(12,'Service move · collection refund')}
 for(const [key] of streams373){w.inside[key]=Math.min(99,w.inside[key]+w.out[key]);w.out[key]=0}
 w.auto=null;w.served=G.day;w.next=0
}
function wrapping373(k){
 const b=trash373().inside;
 const key=['fruit','berries','mango','plantain','salad','groceries','ing_fruit','ing_veg'].includes(k)?'food':['water','milkJug','sparkle','soda','juice64','oat16','juice','cereal'].includes(k)?'blue':'trash';
 b[key]=Math.min(99,b[key]+1)
}
function morning373(){
 const w=trash373();if(w.day===G.day)return;
 w.day=G.day;
 const b=w.inside,n=G.house.length+G.children.length;
 b.trash=Math.min(99,b.trash+Math.ceil(n/2)+Number(!!G.pets.length));b.blue=Math.min(99,b.blue+Number(G.day%2===0));b.food=Math.min(99,b.food+Math.ceil(n/3));
 if(load373(b)>24||b.food>10){G.room.clean=Math.max(0,G.room.clean-7);if(load373(b)<30)msg('Household','Bags are piling up. Take them out under Home → Trash & recycling.')}
 if(w.remind&&time373(G.day+1))msg('Palmera Sanitation','Collection tomorrow at '+usClock44(mod(time373(G.day+1),24))+'. Please set out carts by 6 AM.');
 w.next=0;route373()
}
function diary373(day,add){
 const t=time373(day),w=G.waste373,view=()=>open372('waste');
 if(t&&w?.served!==day)add('waste373','Trash & recycling','box',6,mod(t,24)+.25,homeLot().n+' · Set out by 6 AM',view,homeId(),'due');
 if(w?.extra&&forDay(w.extra)===day)add('extra373','Extra collection','box',8,10,homeLot().n+' · Paid',view,homeId(),'due')
}
const office373=()=>p.lot==='publicWorks'&&insideOpen(L.publicWorks)&&!G.access?.forced;
const near373=()=>residing246(p.lot)||atDoor214()||atCarts373();
function chore373(compost=false){
 const home=homeId(),a=p,w=trash373(),site=()=>home===homeId()&&a===p&&!G.access?.forced&&!G.heat&&(compost?office373()&&w.compost:near373()&&load373(w.inside));
 if(!site()||p.q.length||p.ride)return;
 guardTime(.1,()=>{
  if(!site())return;
  livedStep('packUp',compost?'Collect compost':'Sort & take out',.1,0,null,{category:'solo',outdoors:!p.lot,parts:compost?['Check voucher','Fill bag','Store compost']:['Sort packaging','Bag scraps','Fill carts'],motions:['packUp','packUp','packUp'],seconds:4},()=>{
   if(!site())return;
   if(compost){w.compost--;G.grid114.roots=Math.min(100,G.grid114.roots+18);G.grid114.green=Math.min(100,G.grid114.green+16);msg('Public Works','Compost applied to your home plantings.')}
   else{const moved=setout373(w);if(moved){skill('cleaning',.07);changeNeed({hygiene:-2})}toast(moved?moved+' bags set out.':'Carts are full.')}
   saveTimer=39;show('carts373')
  })
 })
}
function wasteLink373(office=false){
 const w=trash373();return tile('box',office?'Sanitation desk':'Trash & recycling',office?'Schedule and compost collection':near373()?load373(w.inside)+' inside · '+load373(w.out)+' set out':'Schedule · Open Palm Current',()=>office||near373()?show('carts373'):open372('waste'))
}
function card373(){
 const t=next373();return `<header class="route373"><div><small>PALMERA SANITATION · ${['A','B','C','D','E'][routeDay373()]}</small><strong>${t?days[mod(forDay(t)-1,7)]+', '+short227(forDay(t)):'Collection schedule'}</strong><span>${t?usClock44(mod(t,24))+' est. · ':''}Set out by 6 AM</span></div><svg width="74" height="66" viewBox="0 0 88 78" aria-hidden="true">${streams373.map(([,label,,color],i)=>`<g transform="translate(${1+i*27} ${8-i*3})"><path fill="${color}" d="M3 15h26l-3 43H6z"/><path fill="#0002" d="M3 15h8l2 43H6Z"/><path fill="${color}" d="M1 14V9h4l2-4h16l2 4h5v5Z"/><rect x="10" y="22" width="13" height="11" rx="2" fill="#fffc"/><circle cx="8" cy="59" r="4" fill="#1c2432"/></g>`).join('')}</svg></header>`
}
V.carts373=()=>{
 const w=trash373(),office=office373(),local=near373(),room=streams373.some(([k,,cap])=>w.inside[k]&&w.out[k]<cap);
 if(!local&&!office)return panel('Sanitation','Household services','<p>Visit your home or the Public Works Depot.</p>',btn('Back',back),'narrow','box');
 let b=card373();
 if(!office)b+='<div class="bins373">'+streams373.map(([k,title,cap,color])=>`<section><i style="background:${color}"></i><b>${title}</b><span>${w.inside[k]} inside</span><small>${w.out[k]} / ${cap} out</small></section>`).join('')+'</div>'+btn('Sort & take out · 6 min',()=>chore373(),'fill primary',!room,'box')+(load373(w.inside)&&!room?'<p>Carts are full. Wait for collection or request an extra pickup.</p>':'');
 b+='<p>Blue lids take clean packaging. Food scraps become compost. Three bags of scraps in one pickup earn a compost voucher.</p>';
 if(office)b+=timeFact('Your compost vouchers',w.compost)+btn('Redeem for home garden · 6 min',()=>chore373(true),'primary fill',!w.compost,'seed');
 else if(w.compost)b+=tile('seed','Compost voucher · '+w.compost,'Collect at Public Works',()=>openMap('publicWorks'));
 b+=tile('phone','Collection service','Palm Current · Schedule and requests',()=>open372('waste'));
 return panel(office?'Sanitation desk':'Trash & recycling',esc(homeLot().n),b,btn('Back',back,'fill'),'narrow','box')
};
function extra373(cancel){
 const w=trash373(),old=w.extra,home=homeId(),at=G.day*24+9;
 if(!online372()||cancel!==!!old)return;
 confirmBox(cancel?'Cancel collection?':'Extra collection?',cancel?'Return $12 to household savings. Your regular service stays scheduled.':homeLot().n+' · '+dayStamp(at)+'. Pay $12 from savings. Set carts out before 9 AM. Empty stops are refunded.',()=>{
  back();if(!online372()||w.extra!==old||homeId()!==home||w!==trash373()||at<now())return;
  if(!bankChange(cancel?12:-12,cancel?'Collection refund':'Extra collection'))return toast('You need $12 in savings.');
  w.extra=cancel?0:at;w.next=0;saveTimer=39;redraw(true)
 },cancel?'Refund $12':'Pay $12')
}
function wasteWeb373(){
 const w=trash373(),fee=G.flags.rent&&!shared373();
 let b=card373()+`<div class="box"><b>${esc(homeLot().n)}</b><p>Weekly collection · ${G.flags.rent?money(1)+' per day on your utility bill':'Household bills off'}. Holidays move pickup to the next service day. Heavy rain adds an hour.</p>`;
 b+=toggle('Pickup reminders',w.remind,x=>{if(online372()){w.remind=x;saveTimer=39}})+toggle('Set-out service · '+(fee?'$1/day':'included'),assisted373(),x=>{if(online372()){w.auto=x;saveTimer=39;redraw(true)}})+'<p>Building staff sort and set out bags at 6 AM on the regular route. For extra stops, put bags out yourself.</p>';
 b+=(w.extra?timeFact('Extra pickup',dayStamp(w.extra))+btn('Cancel pickup',()=>extra373(true),'fill'):timeFact('Savings',money(G.bank))+btn('Extra pickup · $12',()=>extra373(false),'primary fill',G.bank<12||!!time373(G.day+1)||!!office297(G.day+1),'calendar')+'<small>'+(time373(G.day+1)?'Already on tomorrow’s route.':office297(G.day+1)?'No service tomorrow.':'Tomorrow · 9 AM')+'</small>')+'</div>';
 return b+'<h3>Collection history</h3>'+(w.log.map(v=>timeFact(dayStamp(v.time),load373(v)?load373(v)+' bags · '+v.blue+' recycled':v.extra?'Empty · refunded':'Not set out')).join('')||'<p>No completed pickups at this address.</p>')+tile('pin','Compost vouchers · '+w.compost,'Redeem at Public Works',()=>openMap('publicWorks'))
}
// Place carts on the house side of the sidewalk. Never put one in a door or parking bay.
const pad373=new WeakMap();
function spot373(l=homeLot()){
 if(pad373.has(l))return pad373.get(l);
 const a=l.apron,e=l.entry;if(!a||!e)return null;
 const face=l.front185?.face||Math.sign(l.v),away=Math.sign(e.x-a.x)||1,j=l.j+Number(face>0);
 for(const off of [11.7,12.5,11.1,10.76])for(const d of [3,4.9,6.8,-3,-5.2,8.4]){
  const x=e.x+d*away,z=road(j)+shift94(run94(l.i,j,0),x-road(l.i))-face*off;
  if(abs(x-a.x)<(a.width216||5)*.5+1.41||dist({x,z},e)<3.4||[-.84,0,.84].some(q=>solid(x+q,z,.63))||abs(x-road(street(x)))<12.5)continue;
  const v={x,z,face};pad373.set(l,v);return v
 }pad373.set(l,null);return null
}
function atCarts373(){if(p.lot||p.ride)return false;const v=spot373();return !!v&&dist(v,p)<2.2}
function carts373(crew){
 const l=homeLot();if(!l||dist(l,p)>66)return;
 const v=spot373();if(!v||!visible(v,4))return;
 const w=G.waste373;
 tr(v.x,v.z,v.face<0?PI:0);
 for(let i=0;i<3;i++){
  const [k,,cap,lid]=streams373[i],x=(i-1)*.75,n=w?.out[k]||0,c='#394955';
  box(x,.16,0,.57,.79,.59,c);box(x,.96,0,.629,.072,.66,lid);box(x,.58,.302,.242,.21,.015,'#dde4d8');
  if(n)box(x-.02,.633,.313,.19*n/cap,.068,.01,lid);
  for(const s of [-1,1])box(x+s*.25,.03,-.16,.102,.195,.215,'#20282e')
 }tr();
 if(w?.log[0]&&now()-w.log[0].time<.18&&canStand({x:v.x+1.69,z:v.z},.5))crew(v.x+1.69,v.z,v.face>0?PI/2:-PI/2,1)
}
function debug373(o,{quick}){
 const w=trash373();return group371('Household bags',esc(homeLot().n)+' · Next collection '+dayStamp(next373())+'.',pack371(w.inside,streams373.map(([k,t])=>[k,t,99]))+action371(quick('Simulate overflow',()=>w.inside.trash=38,'box'),quick('Fill carts',()=>setout373(w),'box'),quick('Empty kitchen',()=>{for(const [k] of streams373)w.inside[k]=0},'check')))+group371('At the curb','Cart limits apply at pickup. Changes here do not settle a paid collection.',pack371(w.out,streams373.map(([k,t,n])=>[k,t,n]))+pack371(w,[['compost','Vouchers',6]]))
}
