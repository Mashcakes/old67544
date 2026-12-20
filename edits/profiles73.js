Object.assign(areas,{
 'Millhaven':[1.42,.86,'addr1028','Night freight, faded signs and small homes behind the rail sheds. Day crews hire at the market loading dock and print works.'],
 'Redwood Cut':[1.59,.89,'addr522','Canals separate the warehouses from the last row of mill cottages. Laundry crews pack linen for hotels. Cargo reports rise after sundown.'],
 'Arroyo Heights':[.22,1.2,'addr990','The old orchard road climbs past courtyard homes and private pool estates. Weekend get-togethers bring visitors to the gated lanes.']
});
// Game tuning for the local land, labor and rental markets. Crime here is
// the district's existing incident model, not a trait assigned to residents.
const rates73={
 'Millhaven':[.81,1.09,1.12], 'Redwood Cut':[.76,1.06,1.13], 'Arroyo Heights':[1.55,1.22,.86],
 'Harbor Row':[.83,1.11,1.1], 'West Yards':[.84,1.05,1.06], 'Cannery Point':[.79,1.08,1.14],
 'Meridian Heights':[1.28,1.19,.92], 'Vista Heights':[1.22,1.14,.93], 'Cypress Ridge':[1.38,1.19,.91],
 'Salt Creek':[.94,.96,1.06], 'Old Quarter':[.9,.94,1.09], 'Monarch Hills':[1.11,1.08,1],
 'Westgate Campus':[1,.96,1.12], 'Little Sol':[.94,.93,1.12], 'Downtown':[1.19,1.14,1.08]
};
function localRates73(area){
 const rate=areas[area]?.[1]||1,[land,pay,rent]=rates73[area]||[1,Math.round(100*cl(1+.76*(rate-1),.9,1.13))*.01,1];
 return {land,pay,rent}
}
function wageArea73(id){const l=L[id];return l?localRates73(district(l.x,l.z)).pay:1}
let wagesReady73=false;
function applyRates73(){
 if(wagesReady73)return;wagesReady73=true;
 for(const [id,v] of Object.entries(careers))v[4]=Math.round(v[4]*wageArea73(id))
}
const worksites73=name=>Object.keys(works73).map(k=>L[k]).filter(l=>l&&district(l.x,l.z)===name);
function addressInfo73(l){
 const n=l.parcel.area;
 return `<button class="district73 between" ${action(()=>show('district',{name:n}))}>${ic('map',16)}<span>${esc(n)}${l.style73?' · '+esc(l.style73):''}</span>${ic('arrow',14)}</button>`
}
function districtInfo73(n){
 const r=localRates73(n),list=parcels.filter(l=>l.parcel.area===n),homes=list.filter(l=>l.parcel.type==='house').sort((a,b)=>a.parcel.price-b.parcel.price),typ=homes[Math.floor(homes.length/2)];
 const diff=Math.round((r.pay-1)*100);
 const cell=(s,v)=>`<div><small>${s}</small><strong>${v}</strong></div>`;
 return `<div class="rates73">${cell('Local pay',diff?(diff>0?'+':'')+diff+'%':'City rate')}${cell('Deeded lots',list.length)}${typ?cell('Median home',money(typ.parcel.price))+cell('Lease / day',money(rentalReturn(typ,'let'))):''}</div>`+
 (typ?tile('home',esc(typ.n),'Representative home · '+listingStatus(typ),()=>show('deed',{id:typ.id})): '')
}
const works73={
 addr1028:['Freight receiving','Dock 8','The crate count and the invoice disagree.','Recount the pallets','Sign for the load',0,'Two crates were left in the trailer.','The afternoon team has to file a correction.','logic'],
 addr1030:['Print & bind','Millhaven Press','The overnight proofs look blue in the shop light.','Change the ink','Check under a daylight lamp',1,'The color shifts when the lights change.','Good call. The ink was fine.','art'],
 addr522:['Hotel linen run','Cut Linen','An inn calls early. Can they move up the route?','Ask about their check-ins','Promise the entire load',0,'A small rush order gets the first rooms ready.','The late truck misses the usual stops.','social']
};
function jobTile73(l,inside){
 const v=works73[l.id],day='dock73_'+p.id,paid=G.cool[day]===G.day,open=serviceOpen(l)&&G.h>=8&&G.h+2<=Math.min(l.hours[1],20),wage=Math.round(wageArea73(l.id)*69);
 const why=paid?'Already worked a floor shift today':!inside?'Visit the floor on foot':!open?'Start between '+usClock44(Math.max(8,l.hours[0]))+' and '+usClock44(Math.min(20,l.hours[1])-2):'2 hours · '+money(wage)+' + $12 quality bonus';
 return tile('job',v[1]+' · '+v[0],why,()=>{
  if(inside&&p.lot===l.id&&canTravel()&&open&&!paid&&!p.q.length&&!G.access?.forced){
   const f=closestFixture(['counter','desk','table','shelf']),live={category:'practicum',title:v[0],parts:['Check the manifest','Sort the order','Sign off'],motions:['notes','carry','notes'],speaker:'Floor lead',detail:v[2],choice:v.slice(3,5),replies:v.slice(6,8),seconds:16};
   guardTime(2,()=>livedStep('notes',v[0],2,0,f,live,()=>{
    if(G.cool[day]===G.day)return;G.cool[day]=G.day;
    const earned=pay(wage+(live.answer===v[5]?12:0),v[1]+' · short shift');
    changeNeed({energy:-13,food:-7,hygiene:-8});skill(v[8],.42);G.stat.shifts++;banner('Shift complete',v[1]+' · +'+money(earned));saveTimer=38
   }))
  }
 },'',!inside||!open||paid||!canTravel()||!!p.q.length||!!G.access?.forced)
}