// Depot bins count counter kits, not individual food items. A separate cold
// room receives produce by the case. Numbers are fictional game dollars.
const sources374={
 market:['BayCrate Foods','cannery','Dry goods & checkout packs'],cafe:['BayCrate Foods','cannery','Beans, milk & sleeves'],diner:['BayCrate Foods','cannery','Chilled prep trays'],
 salon:['Shear Supply','depot','Color, foil & gloves'],motel:['Tidewell Linen','depot','Sheets & bath sets'],laundry:['Tidewell Linen','depot','Detergent & bags'],outfit:['Parcelway','depot','Folded apparel'],
 gym:['Tidewell Linen','depot','Towels & wipes'],arcade:['Parcelway','depot','Card stock & prizes'],agency:['OfficeBarn','depot','Paper & folders'],studio:['OfficeBarn','depot','Print media & ink']
};
const tradeKey374=l=>own(sources374,l.template)?l.template:'market';
const dockLabel374=l=>l.id==='cannery'?'BayCrate Foods':'Parcelway · OfficeBarn · Tidewell Linen · Shear Supply';
const dockSite374=l=>!!l&&['cannery','depot'].includes(l.id)&&p.lot===l.id&&insideOpen(l)&&!G.access?.forced;
const lane374=new WeakMap();
function haul374(l){
 if(lane374.has(l))return lane374.get(l);
 const a=L[sources374[tradeKey374(l)][1]].entry,b=l.entry;
 const route=[a,...roadRoute(a,b),b],m=Math.round(routeLen(a,b,route));
 const data={m};lane374.set(l,data);return data
}
function prices374(){
 const tags={rotisserie:9,rolls:4,cereal:5,juice:3,salad:5,granola:2,riceBox:6,familyLoaf:5,milkJug:3,eggs:3,breadTin:4,chili:6,berries:5,yogurt:2,plantain:5,tortillas:4,mango:4,flan:4,dumplings:9,seaweed:3,tofu:6,noodles:6,burrito:7,turkeySub:9,juice64:5,grainBox:5,bagel4:5,appleBag:5,fruit:2,snack:3};
 for(const [k,n] of Object.entries(tags))ITEMS[k][1]=n
}
const stockTarget374=k=>Math.max(48,industries352[k][4]*5);
const fields374=new Set(['fruit','berries','appleBag','salad','mango','ing_veg','ing_fruit','plantain']);
function read374(g,raw){
 const t=(g.day-1)*24+g.h,inv={},pending={},cases={},log=[];
 for(const k of Object.keys(sources374))inv[k]=int(raw?.inv?.[k],stockTarget374(k),0,300);
 let next=1e10;
 for(const l of sites366()){const k=raw?.cases?.[l.id];if(Number.isInteger(k))cases[l.id]=cl(k,0,6)}
 for(const id of Object.keys(g.ops352?.units||{})){
  const s=raw?.pending?.[id];if(!s||!Number.isFinite(s.leave)||!Number.isFinite(s.at)||!Number.isFinite(s.since)||s.since>t||s.since<t-48||s.leave<s.since||s.at<s.leave||s.at<t-.02||s.at>t+48||!Number.isInteger(s.units)||s.units<1||s.units>limit352)continue;
  pending[id]={since:s.since,leave:s.leave,at:s.at,units:s.units,auto:!!s.auto,delayed:!!s.delayed};next=Math.min(next,s.leave>t?s.leave:s.at)
 }
 for(const a of arr(raw?.log).slice(0,24))if(a&&own(L,a.id)&&L[a.id].parcel&&Number.isFinite(a.at)&&a.at>=0&&a.at<=t+.00001)log.push({id:a.id,at:a.at,units:int(a.units,0,0,120),back:int(a.back,0,0,120),auto:!!a.auto});
 return {inv,pending,cases,log,next,cold:int(raw?.cold,58,0,220),day:int(raw?.day,g.day,1,g.day),loaded:int(raw?.loaded,0,0,g.day),intake:int(raw?.intake,0,0,220)}
}
const dock374=()=>G.freight374??=read374(G);
const order374=l=>G.freight374?.pending[l.id];
const available374=l=>G.freight374?.inv[tradeKey374(l)]??stockTarget374(tradeKey374(l));
function dawn374(){
 if(G.freight374?.day===G.day)return;
 const d=dock374();d.day=G.day;d.cases={};
 const wet=G.weather==='Rain',yieldFactor=cl(1/supply91('ing_veg'),.6,1.12);
 d.intake=Math.round((92+mix69(G.seed,G.day,374)%22)*yieldFactor*(wet?.84:1));
 // Unsold perishables do not carry forever. Sealed service kits do.
 d.cold=Math.min(220,Math.round(d.cold*.45)+d.intake);
 for(const k of Object.keys(d.inv)){
  const target=stockTarget374(k),net=Math.round(target*(.67+mix69(G.seed,G.day,k.length*91)%31*.01));
  d.inv[k]=Math.min(target*2,Math.max(0,d.inv[k]+net-Math.round(target*(wet?.73:.62))))
 }
}
function receiveFood374(l){
 const d=dock374();if(own(d.cases,l.id))return 0;
 const e=hold372(l)||hold372(L.cannery);
 if(e&&G.h<23.5)return Math.min(23.5,Math.ceil((e.end-(G.day-1)*24+.16)*60)/60);
 const want=demandCases374(l),n=Math.min(want,d.cold);d.cases[l.id]=n;d.cold-=n;
 return 0
}
const demandCases374=l=>[3,5,3,4,3,3,1,2][l.retail357.key];
function produce374(id,k,waiting){
 const count=G.freight374?.cases[id];if(waiting||count==null||!fields374.has(k))return 0;
 return count===0?-6:count<demandCases374(L[id])?-3:2
}
function cost374(id,k){
 if(!fields374.has(k))return 1;
 const n=G.freight374?.cases[id];return n==null?1:n===0?1.15:n<demandCases374(L[id])?1.07:.93
}
function shelfNotice374(l){
 const n=G.freight374?.cases[l.id];if(n==null)return '';
 return `<small class="recent357">BayCrate · ${n===0?'No fresh delivery · limited produce':n<demandCases374(l)?'Partial load · limited produce':'Local produce delivered'}</small>`
}
function window374(l,units){
 const depot=L[sources374[tradeKey374(l)][1]],m=haul374(l).m;
 const begin=now(),packed=Math.max(begin,hold372(depot)?.end||0)+(10+Math.ceil(units/3))/60;
 // Receiving crews use the back door before the public store opens.
 const tod=mod(packed,24),start=packed-tod,leave=tod<5?start+5:tod>21?start+29:packed;
 const mins=9+Math.ceil(m/93)+(G.weather==='Rain'?12:0)+(busyHour()?8:0);
 return {since:begin,leave,at:leave+mins/60,units}
}
function issue374(l,v){
 if(v!==operation352(l))return 'No active account.';
 if(order374(l))return 'One shipment at a time.';
 if(v.lease&&(G.day>v.end||window374(l,12).at>=24*v.end))return 'Delivery would arrive after the lease ends.';
 if(v.stock+12>limit352)return 'Make room for 12 units.';
 if(v.till<sector352(l)[3]*12)return 'Not enough in the till.';
 if(available374(l)<12)return 'Supplier short. New freight arrives at midnight.';
 return ''
}
function send374(l,v,units,auto=false){
 const d=dock374(),k=tradeKey374(l);
 if(!auto&&(issue374(l,v)||units!==12))return;
 if(!auto)v.till-=units*sector352(l)[3];
 const s=d.pending[l.id]={...window374(l,units),auto};d.inv[k]-=units;
 d.next=Math.min(d.next,s.leave);saveTimer=39;hudTimer=0
}
function recall374(l){
 const s=order374(l);if(!s)return;
 const d=dock374(),k=tradeKey374(l);d.inv[k]=Math.min(300,d.inv[k]+s.units);delete d.pending[l.id]
}
function receive374(){
 const d=dock374(),n=now();d.next=1e10;
 for(const [id,s] of Object.entries(d.pending)){
  const l=L[id],v=operation352(l),k=tradeKey374(l),depot=L[sources374[k][1]];
  if(!v){recall374(l);continue}
  const before=s.leave>n+1e-6;
  if(!before){
   const origin=hold372(depot,s.leave),destination=hold372(l,s.at);
   const wait=origin?origin.end-s.leave+.1:destination?destination.end-s.at+.1:0;
   if(wait>0){if(origin)s.leave+=wait;s.at+=wait;s.delayed=true;msg('Business desk',l.n+' · Utility delay. New receiving time '+stamp232(s.at)+'. No additional charge.')}
  }
  if(s.at>n+1e-6){d.next=Math.min(d.next,s.leave>n+1e-6?s.leave:s.at);continue}
  const units=Math.min(s.units,limit352-v.stock),back=s.units-units;
  v.stock+=units;v.till+=back*sector352(l)[3];d.inv[k]=Math.min(300,d.inv[k]+back);
  d.log.unshift({id,units,back,at:s.at,auto:s.auto});d.log.length=Math.min(24,d.log.length);delete d.pending[id];
  if(!s.auto||s.delayed||back)msg('Business desk',l.n+' · Received '+units+' '+sector352(l)[1]+'.'+(back?' Unused units refunded to the till.':''));
  saveTimer=39;hudTimer=0
 }
}
