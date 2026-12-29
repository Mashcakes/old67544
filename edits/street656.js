// 656 · Lamps you can press, instruments by make, drivers with habits, and
// what each automotive place on the map is for.
const skins656={};
for(const [k,l] of Object.entries({ember:[10,30],blue:[16,14,2],ruby:[44,13,19],moss:[4,5,7,29,31],ice:[8,33,34],gold:[35,45,48],teal:[0,9,41],violet:[1,42]}))for(const i of l)skins656[i]=k;
const arrow656='<path d="M10 5l-7 7 7 7v-4h10V9H10z"/>';
function tellRow656(c){
 if(footPowered(c))return '';
 const turn=blinking(c),lamps=rig(c).lamps||'auto',lit=beams(c)&&!driving.off,b=(k,name,art,on,cls='')=>`<span role="button" tabindex="0" class="tell656 ${cls}${on?' on656':''}" data-tell656="${k}" aria-pressed="${!!on}" aria-label="${name}" title="${name}"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg></span>`;
 return `<span class="row656">${b('left','Left indicator',arrow656,!c.hazards&&turn===-1||c.hazards,'turn656')}${b('lamps','Headlights: '+({auto:'automatic',on:'on',off:'off'})[lamps],signs650.low[0],lit,'low656')}${b('high','High beams',signs650.high[0],high650(c),'high656')}${b('hazard','Hazard lights','<path d="M12 4L3 20h18zM12 10l-4 7h8z"/>',c.hazards,'haz656')}${b('right','Right indicator',`<g transform="matrix(-1 0 0 1 24 0)">${arrow656}</g>`,!c.hazards&&turn===1||c.hazards,'turn656')}</span>`
}
function tell656(k){
 const c=car();if(!c||!atWheel())return;
 if(k==='left'||k==='right'){const s=k==='left'?-1:1;c.hazards=false;manual533(c,blinking(c)===s?0:s)}
 else if(k==='lamps'){const r=rig(c),n={auto:'on',on:'off',off:'auto'}[r.lamps||'auto'];r.lamps=n;if(n==='off')c.high650=false;toast('Headlights '+({auto:'automatic',on:'on',off:'off'})[n])}
 else driveKey(k==='high'?'/':';');
 Sound.play('action');hudTimer=0
}
for(const t of ['pointerdown','pointerup','click','keydown'])$('speed').addEventListener(t,e=>{
 const b=e.target.closest?.('[data-tell656]');if(!b||t==='keydown'&&!['Enter',' '].includes(e.key))return;
 e.preventDefault();e.stopImmediatePropagation();if(t==='pointerdown'||t==='keydown')tell656(b.dataset.tell656)
},true);
// Most drivers signal and light up. A few never signal, a few notice the dark
// late, and a few have a headlight out. The same car always has the same habit.
function quirk656(c){
 if(!c.ai||c.patrol||c.pursuit||c.response||[8,11,18].includes(c.type))return 0;
 const n=(Math.imul(c.id|0,2654435761)>>>8)%100;return n<6?1:n<9?2:n<14?3:0
}
const autos656={dealers656:['Dealerships','#ffb04d','D'],custom656:['Custom & paint','#e58bff','C'],repair656:['Repair','#6fd0ff','R'],wash656:['Car wash','#7df0c8','W'],fuel656:['Fuel & charging','#ff7d6b','F']};
function auto656(l){
 if(!l)return '';
 if(l.id==='dealer'||l.storefront?.stock)return 'dealers656';
 if(l.id==='paint')return 'custom656';
 if(l.id==='service')return 'repair656';
 if(l.wash)return 'wash656';
 return l.forecourt?'fuel656':''
}
const autoName656=l=>({dealers656:'Dealership · buy a car',custom656:'Custom shop · paint & parts',repair656:'Repair shop · service & parts',wash656:'Car wash',fuel656:'Fuel & charging'})[auto656(l)]||'';
const isAuto656=()=>mapGroup==='motors'||own(autos656,mapGroup);
const autoRow656=()=>isAuto656()?`<div class="autos656">${[['motors',['All vehicles']],...Object.entries(autos656).filter(([k])=>k!=='fuel656')].map(([k,[n,c,s]])=>btn((s?`<i style="--c656:${c}">${s}</i>`:'')+n,()=>switchMap(k),'small '+(mapGroup===k?'selected':''))).join('')}${btn(`<i style="--c656:${autos656.fuel656[1]}">F</i>Fuel`,openFuelMap,'small')}</div>`:'';
// 657 · What the police have is worth showing when it is about the car you
// are in or the clothes you have on. The full list you have read stays in
// Fines & reports.
function relevant657(b){
 if(b.by==='name')return true;
 const n=G.local.bolos.find(v=>v.id===b.id);
 if(b.by==='clothes')return !n||matchesClothing(p.f,n.outfit);
 const c=car();return !!c&&(b.car?b.car===c.id:!!n&&carLook510(n,c))
}
// A plate leads to the registered owner, after somebody has run it. From then
// on officers who see you at that address connect the two; anywhere else a
// plate alone does not put you in the seat. A stolen car leads to its owner.
const ran657=b=>!!b.carId&&!b.person&&b.cleared!==p.id&&now()>b.at+.5+(b.id%10)*.1&&G.cars.some(c=>c.id===b.carId&&c.own&&!c.stolen);
const atAddress657=()=>p.lot?residing246(p.lot):dist(outside(),homeLot())<32;
let next657=0;
function tick657(){
 if(watching||worldTime<next657&&worldTime>next657-9)return;next657=worldTime+2;
 const m=mind637(),b=G.local.bolos.find(b=>ran657(b)&&b.until>now()&&now()>b.at+6&&b.id!==m.letter?.id);if(!b)return;
 const c=G.cars.find(c=>c.id===b.carId);m.letter={id:b.id,plate:plate62(c),at:now()};
 line421(p.id,'Palmera Police','A vehicle registered to you, plate '+plate62(c)+', was reported in connection with an incident. Please contact the records desk.');saveTimer=38
}
