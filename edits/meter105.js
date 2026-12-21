function fare105(d,kind,market=null){
 if(kind==='lift')return 0;
 const taxi=kind==='taxi',plus=kind==='comfort',m=market||quickMarket105();
 const minutes=d/9+(3+d/117)*2.34,base=taxi?4.2+d*.0083+minutes*.056:3.48+d*.0062+minutes*.088;
 const gross=Math.max(taxi?7:8,base)*(taxi?1+(m.peak?.035:0)+(m.rain?.046:0):m.surge*(plus?1.44:1));
 return Math.max(5,Math.round(gross*(G.pass>G.day?.8:1)*(perk('navigator')?.85:1)))
}
// Destination search lists over a thousand addresses. Compute the supply
// snapshot once for this frame, never run the pathfinder once per listing.
let memo105=null;
function quickMarket105(){
 const q=point105(),key=[G.seed,G.day,G.h,G.weather,worldTime,q.x,q.z,G.flags.traffic].join('/');
 if(memo105?.key!==key)memo105={key,model:market105(q)};return memo105.model
}
const balance105=account=>account?G.bank:G.cash;
function pay105(account,fee,title){
 if(balance105(account)<fee){toast(account?'Not enough money in Palmera Trust.':'Not enough cash.');return false}
 return account?bankChange(-fee,title):spend(fee,title)
}
function refund105(j,value){if(j.account105)bankChange(value,'Canceled pickup');else transact(value,'Canceled pickup')}
function readMeter105(t){
 return {product105:valid(t.product105,['go','comfort','taxi','lift'],t.type==='share'?'go':t.type),account105:!!t.account105,started105:num(t.started105,0,0,1e8),from105:text(t.from105,'',68),left105:num(t.left105,1,0,1),done105:num(t.done105,0,0,1e5),missing105:num(t.missing105,0,0,1e5),quoted105:num(t.quoted105,0,0,1e5),first105:int(t.first105,0,0,5000),time105:int(t.time105,0,0,5000),stageStart105:num(t.stageStart105,0,0,5000),charge105:int(t.charge105,0,0,5000)}
}
function receipt105(t){
 return {owner:text(t.owner,'me',36),id:own(L,t.id)?t.id:'',from:text(t.from,'Pickup',68),to:text(t.to,'Drop-off',78),driver:text(t.driver,'Driver',42),plate:text(t.plate,'',15),product:valid(t.product,['go','comfort','taxi','express'],'go'),car:int(t.car,0,0,CAR.length-1),color:isColor(t.color)?t.color:'#546171',account:!!t.account,base:int(t.base,0,0,5000),paid:int(t.paid,0,0,5000),extra:int(t.extra,0,0,5000),shortcut:int(t.shortcut,0,0,5000),tip:int(t.tip,0,0,100),score:int(t.score,0,0,5),at:num(t.at,0,0,1e8),meters:int(t.meters,0,0,1e5),duration:int(t.duration,0,0,9999),early:!!t.early,skipped:!!t.skipped}
}
function fileTrip105(j,c,skipped){
 const book=bookOfTrips(),meters=j.done105??j.quoted105??0,at=now();
 const entry=receipt105({owner:p.id,id:j.early?'':j.dest.id,from:j.from105||district(j.origin.x,j.origin.z),to:j.early?'Early stop · '+district(c.x,c.z):j.dest.n,driver:j.driver,plate:plate62(c),car:c.type,color:c.col,product:j.product105||(j.type==='taxi'?'taxi':'go'),account:j.account105,base:j.base,paid:j.fare,extra:j.charge105,shortcut:j.skip105,at,meters,duration:j.started105?Math.max(0,at-j.started105)*60:cityMinutes105(j.elapsed||0),early:j.early,skipped});
 book.log105.unshift(entry);book.log105.length=Math.min(book.log105.length,20);saveTimer=38;return entry
}