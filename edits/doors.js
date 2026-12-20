// Every procedurally placed building records a real entrance, even when
// there is no landmark icon. Generated IDs follow the fixed city mesh.
const entrances=[],blocks=[];
const shopHours={bank:[9,18],post:[8,19],market:[7,22],bodega:[7,23],harbor:[6,22],pawn:[10,21],dealer:[9,20],union:[8,17],college:[7,22],shelter:[9,20],salon:[9,19],outfit:[9,21],gym:[6,23],diner:[6,23],cafe:[7,22],studio:[10,20],theater:[12,2],service:[7,21],paint:[8,20],arcade:[10,2],walt:[11,23],club:[16,2],office:[8,20],library:[8,21],depot:[5,23],export:[6,22],race:[9,23],north:[7,21],agency:[8,18],annex:[8,18]};
const streetBrand={cafe:['Coffee House','Coffee & lunch','shop'],market:['Market','Food & supplies','shop'],library:['Reading Room','Books & study space','life'],gym:['Fitness','Workouts & showers','life'],diner:['Kitchen','Diner & shifts','shop'],laundry:['Laundry','Self-service laundry','shop'],studio:['Gallery','Local art studio','life'],outfit:['Apparel','Fashion & accessories','shop'],arcade:['Games','Retro arcade','life'],salon:['Hair Co.','Cut & styling','shop'],clinic:['Urgent Care','Clinic & treatment','civic'],motel:['Suites','Overnight stays','home'],agency:['Offices','Professional services · reception','work'],annex:['Annex','Staff offices','work'],warehouse:['Storage','Restricted freight storage','work'],residence:['House','Private residence','home'],loft:['Loft','Private apartment','home']};
const addresses=['Bayview','Laguna','Palmetto','Seacrest','Mission','Orchid','Magnolia','Palm','Miramar','Driftwood'];
for(const l of places.filter(l=>l.id.startsWith('bus'))){l.x=center(l.i)+l.u*14;l.z=center(l.j)+l.v*46.8}
function recordDoor(x,z,w,d,k,side,l){
 const seq=entrances.length,entry={x,z:z+side*(d*.5+1.68)},rr=rng(2167+seq*3299);
 if(!l){
  const template=k==='R'?(rr()<.52?'residence':'loft'):k==='I'?'warehouse':k==='D'?pickSeed(rr,['agency','agency','annex','agency','studio','outfit','gym','cafe','motel']):w<17?'annex':pickSeed(rr,['cafe','diner','clinic','salon','market','laundry','library','gym','arcade','outfit','studio']);
  let [label,desc,kind]=streetBrand[template],privateLot=['loft','residence','annex','warehouse'].includes(template),id='addr'+seq;
  let name=addresses[street(z)]+' '+label+' '+(101+seq);
  l={...entry,id,n:name,i:idx(x),j:idx(z),u:1,v:side,kind,desc,template,private:privateLot,extra:true,symbol:privateLot?'·':label[0],col:privateLot?'#c2ad93':colors[kind]};
  blocks.push(l);L[id]=l;
 }
 l.entry=entry;l.seq=seq;l.bounds={x,z,w,d};l.template=l.template||l.id;l.hours=shopHours[l.template]||[0,24];entrances.push(l);return l
}
const destinations=()=>places.concat(blocks);
function distanceToLot(q,l){return Math.min(dist(l,q),l.entry?dist(l.entry,q):Infinity)}
function serviceOpen(l,h=G.h){if(!l||l.private)return false;let [a,b]=l.hours||[0,24];return a<b?h>=a&&h<b:h>=a||h<b}
function hoursLabel(l){if(!l.entry)return 'Public space';if(l.private)return 'Private · permission required';let [a,b]=l.hours;return a===0&&b===24?'Open 24 hours':(serviceOpen(l)?'Open':'Closed')+' · '+clock(a)+'–'+clock(b)}
function hasAccess(l){return serviceOpen(l)||G.access?.id===l.id&&G.access.invited&&G.access.until>now()}
function serviceLabel(){let l=L[p.lot];return !serviceOpen(l)?'Property':({college:'University',outfit:'Browse clothing',salon:'Stylist',bank:'Banking',library:'Study',bodega:'Shop',market:'Shop',harbor:'Shop',pawn:'Shop'})[l.template]||'Services'}
function useServices(){
 let l=L[p.lot],t=l.template;if(!serviceOpen(l))return show('place',{id:l.id});
 if(t==='college')return show('uni',{});if(t==='outfit'||t==='salon')return openLook(40);if(t==='library')return show('study',{id:'library'});if(t==='bank')return show('bank',{});if(shopList(t).length)return show('shop',{id:t,branch:l.id});return show('place',{id:l.id})
}
let guests=[];
function populateRoom(){
 guests=[];if(!p.lot||p.lot==='home')return;let l=L[p.lot];if(!hasAccess(l))return;
 const rr=rng(G.seed+(l.seq+1)*347+G.day*71),t=l.template;
 if(t==='college')return;
 const n=l.private?1:1+Math.floor(rr(0,t==='club'?5:t==='cafe'||t==='diner'?3:2));
 for(let i=0;i<n;i++){
  let g=rr()<.53?'woman':'man',role=l.private?'Resident':!i?'Staff':t==='gym'?'Member':'Visitor';
  let f=profile({name:pickSeed(rr,firstNames[g])+' '+pickSeed(rr,familyNames),age:Math.floor(rr(20,62)),gender:g,body:g==='woman'?1:0,hair:g==='woman'?pickSeed(rr,[2,3,6,7]):pickSeed(rr,[0,1,4,9]),shades:false,height:rr(.91,1.05),personality:Array.from({length:5},()=>Math.floor(rr(1,10))),look:role==='Staff'?16:pickSeed(rr,outfitsFor(g)),pal:{skin:pickSeed(rr,swatches.skin),shirt:role==='Staff'?l.col:pickSeed(rr,swatches.shirt),pants:pickSeed(rr,swatches.pants),hair:pickSeed(rr,swatches.hair)}});
  let q=freeIndoor(i?rr(-4.9,4.9):0,i?rr(0,2.7):-4,p.lot);
  guests.push({f,...q,role,lot:p.lot,a:PI,ph:rr(0,5),rest:rr(2,5),moving:0});
 }
}
function renderLocal(a){let d=dist(p,a);humanoid(a.f,a.x,a.z,a.a,a.ph,a.moving||0,0,1,L[p.lot].template==='club'?'dance':d<2.5?'talk':'')}
function accessTick(dt){
 if(!p.lot||p.lot==='home')return;
 let l=L[p.lot];
 if(!hasAccess(l)&&G.access?.id===l.id&&!G.access.forced){
  if(!G.access.grace){G.access.grace=now()+.35;guests=[];toast('Visiting hours ended. Please leave within 20 minutes.','var(--gold)')}
  if(now()>G.access.grace&&!G.heat){G.access.forced=true;trafficFine(80,'Trespassing at '+l.n);changeHeat(1,'Trespass')}
 }
 for(let a of guests){
  let d=dist(p,a);a.rest-=dt;
  if(d<2.9||a.pause>worldTime){a.a+=ad(a.a,angle(a,p))*Math.min(1,dt*6);a.moving=0;continue}
  if(a.rest<0){a.rest=rnd(4,9);a.target=freeIndoor(a.x+rnd(-2.5,2.5),a.z+rnd(-2,2),p.lot)}
  if(!a.target||dist(a,a.target)<.15){a.moving=0;continue}
  let ang=angle(a,a.target);a.a+=ad(a.a,ang)*Math.min(1,dt*6);
  let x=a.x,z=a.z;moveActor(a,sin(ang)*dt*.85,-cos(ang)*dt*.85);a.moving=Math.hypot(x-a.x,z-a.z)>dt*.1?.45:0;if(!a.moving)a.target=null;else a.ph+=dt*5.3;
 }
}